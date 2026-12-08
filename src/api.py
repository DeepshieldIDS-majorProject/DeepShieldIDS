"""
api.py

FastAPI backend for DeepShieldIDS.
Loads the trained HybridIDSNet model and predicts
BENIGN / BruteForce / DoS / Probe / WebAttack.
"""

import asyncio
import io
import json
import os
import sys
import warnings

import joblib
import numpy as np
import pandas as pd
import torch
import torch.nn.functional as F

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Allow imports from src/
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from model import build_model


# ============================================================
# CONFIGURATION
# ============================================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "hybridids_best.pt"
)

# Primary training scaler (fitted on full CIC training distribution)
PRIMARY_SCALER_PATH = os.path.join(
    BASE_DIR,
    "models",
    "cic_scaler.pkl"
)

# Fallback scaler if primary is missing
FALLBACK_SCALER_PATH = os.path.join(
    BASE_DIR,
    "models",
    "cic_test_scaler.pkl"
)

# Primary label encoder
PRIMARY_ENCODER_PATH = os.path.join(
    BASE_DIR,
    "models",
    "cic_label_encoder.pkl"
)

# Fallback label encoder
FALLBACK_ENCODER_PATH = os.path.join(
    BASE_DIR,
    "models",
    "cic_test_label_encoder.pkl"
)

# 78 Canonical CIC feature columns
FEATURE_PATH = os.path.join(
    BASE_DIR,
    "data",
    "processed",
    "cic_test_feature_cols.pkl"
)

# Verified authentic demo presets
PRESETS_PATH = os.path.join(
    BASE_DIR,
    "data",
    "processed",
    "verified_demo_presets.json"
)


# ============================================================
# DEVICE
# ============================================================

DEVICE = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)

print(f"[INFO] Using device: {DEVICE}")


# ============================================================
# LOAD SCALER, LABEL ENCODER & FEATURE COLUMNS
# ============================================================

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(
        f"Model checkpoint not found: {MODEL_PATH}"
    )

# Select primary scaler
if os.path.exists(PRIMARY_SCALER_PATH):
    SCALER_PATH = PRIMARY_SCALER_PATH
    print(f"[INFO] Loading primary training scaler: {SCALER_PATH}")
elif os.path.exists(FALLBACK_SCALER_PATH):
    SCALER_PATH = FALLBACK_SCALER_PATH
    warnings.warn(f"[WARN] Primary scaler not found; falling back to: {SCALER_PATH}")
else:
    raise FileNotFoundError("Neither primary nor fallback scaler found.")

# Select primary encoder
if os.path.exists(PRIMARY_ENCODER_PATH):
    ENCODER_PATH = PRIMARY_ENCODER_PATH
    print(f"[INFO] Loading primary label encoder: {ENCODER_PATH}")
elif os.path.exists(FALLBACK_ENCODER_PATH):
    ENCODER_PATH = FALLBACK_ENCODER_PATH
    warnings.warn(f"[WARN] Primary encoder not found; falling back to: {ENCODER_PATH}")
else:
    raise FileNotFoundError("Neither primary nor fallback encoder found.")

scaler = joblib.load(SCALER_PATH)
label_encoder = joblib.load(ENCODER_PATH)

CLASS_NAMES = list(label_encoder.classes_)
print(f"[INFO] Classes ({len(CLASS_NAMES)}): {CLASS_NAMES}")

# Load canonical feature columns
if os.path.exists(FEATURE_PATH):
    FEATURE_COLS = joblib.load(FEATURE_PATH)
    print(f"[INFO] Canonical features loaded: {len(FEATURE_COLS)} columns")
else:
    FEATURE_COLS = None
    warnings.warn(f"[WARN] Canonical feature list not found: {FEATURE_PATH}")

# Load verified demo presets if available
DEMO_PRESETS = {}
if os.path.exists(PRESETS_PATH):
    try:
        with open(PRESETS_PATH, "r") as f:
            DEMO_PRESETS = json.load(f)
        print(f"[INFO] Verified demo presets loaded for: {list(DEMO_PRESETS.keys())}")
    except Exception as e:
        warnings.warn(f"[WARN] Failed to load presets: {e}")


# ============================================================
# MODEL INITIALIZATION
# ============================================================

SEQ_LEN = len(FEATURE_COLS) if FEATURE_COLS else 78
N_CLASSES = len(CLASS_NAMES)

model = build_model(
    seq_len=SEQ_LEN,
    n_classes=N_CLASSES,
    device=DEVICE
)

checkpoint = torch.load(MODEL_PATH, map_location=DEVICE)
if isinstance(checkpoint, dict) and "model_state_dict" in checkpoint:
    model.load_state_dict(checkpoint["model_state_dict"])
else:
    model.load_state_dict(checkpoint)

model.eval()
print("[INFO] HybridIDSNet loaded successfully")


# ============================================================
# FASTAPI APPLICATION SETUP
# ============================================================

app = FastAPI(
    title="DeepShieldIDS API",
    description="Network Intrusion Detection API leveraging HybridIDSNet (CNN + BiLSTM + Attention)",
    version="1.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# REQUEST SCHEMAS
# ============================================================

class PredictionRequest(BaseModel):
    features: list[float]


# ============================================================
# HELPER FUNCTIONS
# ============================================================

def normalize_cic_columns(df: pd.DataFrame) -> pd.DataFrame:
    """Normalize CIC-IDS2017 column names, stripping whitespace and fixing inconsistencies."""
    df.columns = df.columns.astype(str).str.strip()
    rename_map = {
        "Bwd PacketLength Std": "Bwd Packet Length Std"
    }
    return df.rename(columns=rename_map)


# ============================================================
# ROOT & HEALTH ENDPOINTS
# ============================================================

@app.get("/")
def root():
    return {
        "message": "DeepShieldIDS API Running",
        "model": "HybridIDSNet (CNN + BiLSTM + Attention)",
        "classes": CLASS_NAMES,
        "feature_count": SEQ_LEN,
        "scaler_used": os.path.basename(SCALER_PATH),
        "version": "1.1.0"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "device": str(DEVICE),
        "model_loaded": True,
        "scaler_loaded": True,
        "feature_count": SEQ_LEN,
        "classes": CLASS_NAMES
    }


# ============================================================
# PREDICTION ENDPOINT (SINGLE FLOW)
# ============================================================

@app.post("/predict")
def predict(request: PredictionRequest):
    try:
        features = request.features

        if len(features) != SEQ_LEN:
            raise HTTPException(
                status_code=400,
                detail=f"Expected {SEQ_LEN} features, but received {len(features)}."
            )

        X = np.array(features, dtype=np.float32).reshape(1, -1)
        if FEATURE_COLS:
            X = pd.DataFrame(X, columns=FEATURE_COLS)

        # Scale raw features exactly once
        X_scaled = scaler.transform(X)

        # Reshape for HybridIDSNet: (batch=1, seq_len=78, channels=1)
        X_expanded = np.expand_dims(X_scaled, axis=2)
        X_tensor = torch.tensor(X_expanded, dtype=torch.float32).to(DEVICE)

        with torch.no_grad():
            logits, attn_weights = model(X_tensor, return_attention=True)
            probabilities = torch.softmax(logits, dim=1)
            predicted_index = torch.argmax(probabilities, dim=1).item()

        predicted_label = label_encoder.inverse_transform([predicted_index])[0]
        confidence = float(probabilities[0, predicted_index].item())

        probability_dict = {
            class_name: round(float(probabilities[0, i].item()), 4)
            for i, class_name in enumerate(CLASS_NAMES)
        }

        # Attention weights across the 19 pooled CNN-BiLSTM feature windows
        attn_list = [
            round(float(w), 4)
            for w in attn_weights[0].cpu().numpy().tolist()
        ]

        return {
            "prediction": predicted_label,
            "confidence": round(confidence, 4),
            "probabilities": probability_dict,
            "attention": {
                "weights": attn_list,
                "segments": len(attn_list),
                "explanation": (
                    "Attention weights represent the dynamic focus distribution over the "
                    "19 pooled feature windows produced by the CNN and processed by the BiLSTM. "
                    "Higher weights indicate the temporal segments of the flow features that "
                    "contributed most heavily to the classification decision."
                )
            }
        }

    except HTTPException:
        raise
    except Exception as e:
        print(f"[ERROR] Prediction failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================
# BATCH PREDICTION ENDPOINT (JSON LIST)
# ============================================================

@app.post("/predict/batch")
def predict_batch(requests: list[PredictionRequest]):
    try:
        if len(requests) == 0:
            raise HTTPException(
                status_code=400,
                detail="No prediction data received."
            )

        if len(requests) > 1000:
            raise HTTPException(
                status_code=400,
                detail="Maximum 1,000 records allowed per request."
            )

        all_features = []
        for i, req in enumerate(requests):
            if len(req.features) != SEQ_LEN:
                raise HTTPException(
                    status_code=400,
                    detail=f"Record {i} must contain exactly {SEQ_LEN} features (found {len(req.features)})."
                )
            all_features.append(req.features)

        X = np.array(all_features, dtype=np.float32)
        if FEATURE_COLS:
            X = pd.DataFrame(X, columns=FEATURE_COLS)

        # Scale raw features exactly once
        X_scaled = scaler.transform(X)

        # Reshape to (batch, seq_len=78, 1)
        X_expanded = np.expand_dims(X_scaled, axis=2)
        X_tensor = torch.tensor(X_expanded, dtype=torch.float32).to(DEVICE)

        with torch.no_grad():
            logits = model(X_tensor)
            probabilities = torch.softmax(logits, dim=1)
            predictions = torch.argmax(probabilities, dim=1)

        results = []
        for i in range(len(predictions)):
            predicted_index = int(predictions[i].item())
            predicted_label = label_encoder.inverse_transform([predicted_index])[0]
            confidence = float(probabilities[i, predicted_index].item())

            results.append({
                "prediction": predicted_label,
                "confidence": round(confidence, 4)
            })

        return {
            "count": len(results),
            "results": results
        }

    except HTTPException:
        raise
    except Exception as e:
        print(f"[ERROR] Batch prediction failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================
# CSV FILE PREDICTION ENDPOINT (MULTIPART FILE UPLOAD)
# ============================================================

@app.post("/predict/csv")
def predict_csv(file: UploadFile = File(...)):
    """
    Accepts a multipart CSV network traffic capture file, validates column names,
    cleans missing/infinite values, scales features once, and executes batch inference
    with HybridIDSNet.
    """
    try:
        if not file.filename.lower().endswith(".csv"):
            raise HTTPException(
                status_code=400,
                detail="Invalid file type. Please upload a standard CSV file."
            )

        if hasattr(file, "file") and hasattr(file.file, "read"):
            contents = file.file.read()
        elif hasattr(file, "read"):
            contents = file.read()
        else:
            contents = file

        if not contents or len(contents) == 0:
            raise HTTPException(
                status_code=400,
                detail="The uploaded CSV file is empty."
            )

        try:
            df = pd.read_csv(io.BytesIO(contents), low_memory=False)
        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Failed to parse CSV file: {e}"
            )

        if len(df) == 0:
            raise HTTPException(
                status_code=400,
                detail="CSV file contains 0 data rows."
            )

        # Normalize column names (strip whitespace and common discrepancies)
        df = normalize_cic_columns(df)

        # Safely exclude label columns if present
        label_candidates = ["Label", "label", "attack_cat", "Attack category", "Attack Category", "_normalized_label"]
        found_label_col = None
        for col in label_candidates:
            if col in df.columns:
                found_label_col = col
                df = df.drop(columns=[col])

        # Validate feature columns against canonical 78 features
        if FEATURE_COLS:
            missing_cols = [c for c in FEATURE_COLS if c not in df.columns]
            if missing_cols:
                raise HTTPException(
                    status_code=400,
                    detail=(
                        f"CSV is missing {len(missing_cols)} required features. "
                        f"Missing sample: {missing_cols[:5]}. "
                        f"Ensure the CSV matches CIC-IDS2017 feature format."
                    )
                )
            # Select canonical 78 features in exact training order
            X_df = df[FEATURE_COLS].copy()
        else:
            # Fallback to numeric columns
            numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
            if len(numeric_cols) < SEQ_LEN:
                raise HTTPException(
                    status_code=400,
                    detail=f"Expected at least {SEQ_LEN} numeric features, found {len(numeric_cols)}."
                )
            X_df = df[numeric_cols[:SEQ_LEN]].copy()

        # Clean NaN and infinite values
        X_df = X_df.replace([np.inf, -np.inf], np.nan).fillna(0).astype(np.float32)

        # Scale raw features exactly once
        X_scaled = scaler.transform(X_df)

        total_samples = len(X_scaled)
        batch_size = 512
        all_pred_indices = []
        all_confidences = []
        all_prob_arrays = []

        # Batch inference loop
        model.eval()
        for start_idx in range(0, total_samples, batch_size):
            end_idx = min(start_idx + batch_size, total_samples)
            batch_data = X_scaled[start_idx:end_idx]

            # Reshape to (batch, seq_len=78, 1)
            batch_expanded = np.expand_dims(batch_data, axis=2)
            batch_tensor = torch.tensor(batch_expanded, dtype=torch.float32).to(DEVICE)

            with torch.no_grad():
                logits = model(batch_tensor)
                probs = F.softmax(logits, dim=1)
                preds = torch.argmax(probs, dim=1)

            all_pred_indices.extend(preds.cpu().numpy().tolist())
            all_confidences.extend(probs.gather(1, preds.unsqueeze(1)).squeeze(1).cpu().numpy().tolist())
            all_prob_arrays.extend(probs.cpu().numpy().tolist())

        # Map predictions to labels
        predicted_labels = label_encoder.inverse_transform(all_pred_indices)

        # Tally metrics and distributions
        class_distribution = {name: 0 for name in CLASS_NAMES}
        for lbl in predicted_labels:
            class_distribution[lbl] = class_distribution.get(lbl, 0) + 1

        benign_count = class_distribution.get("BENIGN", 0)
        attack_count = total_samples - benign_count
        attack_percentage = round((attack_count / total_samples) * 100, 2) if total_samples > 0 else 0.0

        # Construct row-wise prediction records (cap detailed items at 1,000 for response size)
        MAX_DETAILED_ROWS = 1000
        detailed_records = []
        for i in range(min(total_samples, MAX_DETAILED_ROWS)):
            p_dict = {
                CLASS_NAMES[j]: round(float(all_prob_arrays[i][j]), 4)
                for j in range(len(CLASS_NAMES))
            }
            detailed_records.append({
                "row_index": i + 1,
                "prediction": predicted_labels[i],
                "confidence": round(float(all_confidences[i]), 4),
                "probabilities": p_dict
            })

        return {
            "filename": file.filename,
            "total_flows": total_samples,
            "benign_count": benign_count,
            "attack_count": attack_count,
            "attack_percentage": attack_percentage,
            "class_distribution": class_distribution,
            "truncated": total_samples > MAX_DETAILED_ROWS,
            "returned_rows": len(detailed_records),
            "predictions": detailed_records
        }

    except HTTPException:
        raise
    except Exception as e:
        print(f"[ERROR] CSV prediction failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================
# DEMO PRESET ENDPOINTS
# ============================================================

@app.get("/demo/presets")
def get_all_demo_presets():
    """Returns authentic, verified CIC-IDS2017 samples for each attack category."""
    if not DEMO_PRESETS:
        raise HTTPException(
            status_code=404,
            detail="Verified demo presets are not loaded."
        )
    return {
        "status": "success",
        "description": "Authentic CIC-IDS2017 flow samples verified against HybridIDSNet",
        "classes": list(DEMO_PRESETS.keys()),
        "presets": DEMO_PRESETS
    }


@app.get("/demo/presets/{class_name}")
def get_demo_preset(class_name: str):
    """Returns an authentic verified sample for a specific class (e.g., DoS, Probe, WebAttack)."""
    normalized_name = class_name.strip()
    match_key = None
    for k in DEMO_PRESETS.keys():
        if k.lower() == normalized_name.lower():
            match_key = k
            break

    if not match_key or not DEMO_PRESETS.get(match_key):
        raise HTTPException(
            status_code=404,
            detail=f"Preset for '{class_name}' not found. Available: {list(DEMO_PRESETS.keys())}"
        )

    # Return the first verified sample for this class
    sample = DEMO_PRESETS[match_key][0]
    return {
        "class_name": match_key,
        "source_file": sample.get("source_file"),
        "original_label": sample.get("original_label"),
        "expected_prediction": sample.get("expected_prediction"),
        "verified_confidence": sample.get("verified_confidence"),
        "features": sample.get("features")
    }


# ============================================================
# RUN SERVER DIRECTLY
# ============================================================

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "api:app",
        host="127.0.0.1",
        port=8000,
        reload=False
    )
