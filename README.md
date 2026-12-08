# DeepShieldIDS — Hybrid AI-Based Network Intrusion Detection System

**Core Model:** `HybridIDSNet` (`1D-CNN + BiLSTM + Bahdanau Additive Attention + Dense MLP`)  
**Frozen Weights:** `models/hybridids_best.pt` (`106,885` Trainable Parameters — Strictly Preserved)  
**Primary Dataset (Trained & Evaluated):** CIC-IDS2017 (`78` Numerical Flow Features, `5` Classes)  
**Secondary Dataset (Cross-Dataset Scaffold):** UNSW-NB15 (`45` Columns in `data/UNSW_NB15/`; cross-dataset evaluation incomplete)

---

## 1. Project Introduction & Problem Statement

### Introduction
**DeepShieldIDS** is a full-stack, explainable deep-learning Network Intrusion Detection System (NIDS) designed as a final-year engineering project. It combines a PyTorch neural inference engine (`HybridIDSNet`), a high-throughput **FastAPI** backend REST service (`src/api.py`), and a modern light-theme **React + Vite** Security Operations Center (SOC) dashboard (`frontend/`).

### Problem Statement
- **Signature Fragility:** Traditional rule-based intrusion detection systems (e.g., Snort, Suricata) depend on known byte signatures and struggle against zero-day exploits or polymorphic traffic flows.
- **Spatial & Temporal Flow Complexity:** Network traffic packets exhibit both inter-feature statistical correlations (flag counts, packet lengths, flow rates) and sequential dependencies across flow windows.
- **Opacity of Deep Models:** Standard neural classifiers act as opaque black boxes, offering security analysts little insight into why a flow was flagged as malicious.

### Objectives
1. Design and deploy **HybridIDSNet**, integrating **1D Convolutional Neural Networks (1D-CNN)** for spatial feature extraction, **Bidirectional LSTM (BiLSTM)** for bidirectional temporal context modeling, and **Bahdanau Additive Attention** for sequence-window weighting.
2. Preprocess and classify CIC-IDS2017 network flows across **5 normalized traffic classes** (`BENIGN`, `BruteForce`, `DoS`, `Probe`, `WebAttack`) using leak-free `StandardScaler` normalization (`models/cic_scaler.pkl`).
3. Provide real-time single-flow JSON inference (`/predict`), multi-flow tensor batching (`/predict/batch`), multipart CSV flow capture inspection (`/predict/csv`), and authentic verified CIC-IDS2017 PCAP presets (`/demo/presets`).
4. Deliver an intuitive, responsive 7-page web dashboard enabling flow inspection, search/filtering/pagination, 19-segment attention visualization, evaluation plot inspection, and live health monitoring.

---

## 2. System Architecture & Technologies Used

### End-to-End Architecture
```text
Network Flow Vector / CSV Capture (78 Raw CIC-IDS2017 Features)
       │
       ▼
Column Normalization & NaN/Inf Cleaning (src/api.py)
       │
       ▼
StandardScaler Transformation (models/cic_scaler.pkl — Scaled Exactly Once)
       │
       ▼
HybridIDSNet Inference (models/hybridids_best.pt — eval() mode, 106,885 params)
  ├── Conv1d(1 -> 32, k=3, pad=1) + BatchNorm1d + ReLU + MaxPool1d(2) + Dropout(0.3)   [78 -> 39]
  ├── Conv1d(32 -> 64, k=3, pad=1) + BatchNorm1d + ReLU + MaxPool1d(2) + Dropout(0.3)  [39 -> 19]
  ├── BiLSTM(input=64, hidden=64, bidirectional=True)                                  [19 x 128]
  ├── AdditiveAttention(128 -> 128 -> 1, Softmax)                                      [19 weights]
  └── Dense Classifier: Linear(128 -> 128) -> ReLU -> Dropout(0.3) -> Linear(128 -> 5) -> Softmax
       │
       ▼
FastAPI JSON Response (Prediction, Confidence, Class Probabilities, 19 Attention Weights)
       │
       ▼
React 19 + Vite 8 Light-Theme SOC Dashboard (http://127.0.0.1:5173)
```

### Technologies Verified in Environment
| Layer | Stack & Versions |
|---|---|
| **Deep Learning & ML** | PyTorch `2.10.0+cpu`, Scikit-Learn `1.7.2`, Imbalanced-Learn (`>=0.10.0`), Joblib (`>=1.2.0`) |
| **Data & Visualization** | Pandas `2.3.3`, NumPy (`>=1.23.0`), Matplotlib (`>=3.6.0`), Seaborn (`>=0.12.0`) |
| **Backend API** | FastAPI `0.141.1`, Uvicorn (`>=0.20.0`), Python-Multipart (`>=0.0.6`), HTTPX (`>=0.24.0`) |
| **Frontend Dashboard** | React `19.2.8`, React-DOM `19.2.8`, Vite `8.2.2`, Oxlint `1.75.0`, Node.js / npm `10.9.2` |

---

## 3. Model Architecture (`HybridIDSNet`)

Defined in `src/model.py`, `HybridIDSNet` consumes input tensors of shape `(batch_size, 78, 1)`:
1. **`cnn1` (`CNNBlock`):** `Conv1d(1, 32, kernel_size=3, padding=1)`, `BatchNorm1d(32)`, `ReLU`, `MaxPool1d(2)`, `Dropout(0.3)` — reduces sequence length `78 -> 39`.
2. **`cnn2` (`CNNBlock`):** `Conv1d(32, 64, kernel_size=3, padding=1)`, `BatchNorm1d(64)`, `ReLU`, `MaxPool1d(2)`, `Dropout(0.3)` — reduces sequence length `39 -> 19`.
3. **`lstm` (`nn.LSTM`):** Bidirectional LSTM with `input_size=64`, `hidden_size=64`, `num_layers=1`, producing `(batch, 19, 128)`.
4. **`attention` (`AdditiveAttention`):** `Linear(128, 128)` + `Tanh` + `Linear(128, 1, bias=False)` + `Softmax` across the `19` sequence windows, yielding `19` normalized attention weights (summing to `1.0`).
5. **`classifier` (`nn.Sequential`):** `Linear(128, 128)` -> `ReLU` -> `Dropout(0.3)` -> `Linear(128, 5)`.
- **Total Trainable Parameters:** **106,885** (frozen in `models/hybridids_best.pt`).

---

## 4. Dataset Audit & Usage Documentation (CIC-IDS2017 & UNSW-NB15)

Direct inspection of all preprocessing, training, evaluation, and serving code confirms **single-dataset training on CIC-IDS2017**, while **UNSW-NB15** is stored in the repository for an incomplete cross-dataset generalization protocol:

| Aspect | **CIC-IDS2017 (Primary Active Dataset)** | **UNSW-NB15 (Secondary Dataset)** |
|---|---|---|
| **Location** | `data/CIC_IDS2017/` (8 PCAP CSVs, ~844 MB binary CSVs; listed as ~883 MB decimal) | `data/UNSW_NB15/unsw_train.csv` (`175,341` rows, `32.3` MB) & `unsw_test.csv` (`82,332` rows, `15.4` MB) |
| **Schema / Features** | **78 numerical CICFlowMeter features** (`data/processed/cic_test_feature_cols.pkl`) + `Label` | **45 columns** (`41` numeric including `id` & binary `label`, `3` categorical strings `proto`/`service`/`state`, `1` multi-class string `attack_cat`) |
| **Role in Trained Model** | **Exclusively used** to train `models/hybridids_best.pt`, fit `models/cic_scaler.pkl`, fit `models/cic_label_encoder.pkl`, generate `verified_demo_presets.json`, and run production inference | **NOT used** to train `models/hybridids_best.pt`; cannot be passed directly to `/predict` or `/predict/csv` |
| **Scripts Referencing It** | `src/preprocess.py`, `src/train.py`, `src/evaluate.py`, `src/evaluate_heldout.py`, `src/evaluate_test.py`, `src/api.py`, `src/predict.py` | Header docstrings & CLI help in `src/preprocess.py`, `src/train.py`, `src/cross_dataset_eval.py`, `main.py` (`--stage cross_dataset`) |
| **Feature & Label Mapping** | Exact 78 CIC column order normalized in `api.py` (`normalize_cic_columns`) and mapped to 5 classes via `normalize_label()` | **Zero (`0`) exact column-name intersection** with CIC-IDS2017 (`[]`). Only **partial label normalization** exists in `src/preprocess.py` (`attack_cat`, `"normal"`, `"fuzz"`, `"recon"`, `"shellcode"`, `"backdoor"`, `"worm"`); **no feature-mapping dictionary** is implemented |
| **Saved Experimental Outputs** | `outputs/cic_metrics.json` (`97.43%` acc), `outputs/heldout/heldout_metrics.txt` (`97.26%` acc on `100,000` flows), confusion matrices & ROC plots | **None saved** (`src/cross_dataset_eval.py` imports `prepare_cross_dataset`, which is unimplemented in `src/preprocess.py`) |

### Five Supported Traffic Classes (CIC-IDS2017)
1. **`BENIGN`** — Authorized baseline traffic (`Monday-WorkingHours.pcap_ISCX.csv`).
2. **`BruteForce`** — FTP-Patator and SSH-Patator credential attacks (`Tuesday-WorkingHours.pcap_ISCX.csv`).
3. **`DoS`** — Denial of Service & DDoS attacks including Hulk, GoldenEye, Slowloris, Slowhttptest, DDoS (`Wednesday` / `Friday-DDos`).
4. **`Probe`** — Network PortScan and Infiltration probing (`Friday-WorkingHours-Afternoon-PortScan.pcap_ISCX.csv`).
5. **`WebAttack`** — Brute Force, SQL Injection, and XSS web attacks (`Thursday-WorkingHours-Morning-WebAttacks.pcap_ISCX.csv`).

---

## 5. Installation & Startup Instructions

### Prerequisites
- Windows 10/11 (or Linux/macOS)
- Python 3.9+ (verified on Python with PyTorch `2.10.0+cpu`, FastAPI `0.141.1`)
- Node.js v18+ with npm (`10.9.2` verified; dependencies preinstalled in `frontend/node_modules`)

### Install Dependencies
```powershell
# Python backend dependencies
pip install -r requirements.txt

# React frontend dependencies
cd frontend
npm install
cd ..
```

### Startup Methods (Windows)
1. **One-Click Unified Launcher (Recommended):**
   Double-click **`start_all.bat`** (opens two separate windows for FastAPI on port `8000` and Vite on port `5173`).
2. **Independent Scripts:**
   - Backend: Run `start_backend.bat`
   - Frontend: Run `start_frontend.bat`
3. **Direct CLI Commands:**
   ```powershell
   # Terminal 1 — FastAPI Backend (http://127.0.0.1:8000)
   python -m uvicorn src.api:app --host 127.0.0.1 --port 8000

   # Terminal 2 — React + Vite Dev Server (http://localhost:5173)
   npm --prefix frontend run dev

   # Optional — Production Vite Preview (after npm --prefix frontend run build)
   frontend\node_modules\.bin\vite.cmd preview frontend --host 127.0.0.1 --port 5173
   ```

---

## 6. Dashboard Usage & API Endpoints

Open **`http://localhost:5173/`** (or `http://127.0.0.1:5173/`) to access all **7 views**:
1. **Dashboard:** Executive hero card, live API ping latency badge, 4 KPI scorecards, interactive CIC-IDS2017 vs 100k Held-Out benchmark chart, session activity feed, and pipeline diagram.
2. **Traffic Analysis:** 5 authentic CIC-IDS2017 preset flow launchers, drag-and-drop CSV capture upload, and 78-feature manual vector editor with live count/numeric validation (`78 / 78 FEATURES READY`).
3. **Batch Traffic Inspection:** Summary KPIs (`Total Flows`, `Benign Flows`, `Flagged Intrusions`, `Intrusion Ratio`), attack class distribution bars, searchable/filterable table (up to `1,000` returned rows), pagination (`15`, `25`, `50`, `100`), and row-level `Explain →` drilldown. *(Ready-to-upload 50-flow sample capture provided at `demo_data/cic_ids2017_demo_capture.csv`.)*
4. **Threat Detection & Explainability:** Predicted label badge, SVG confidence gauge, verified preset ground-truth match banner, 19-segment attention bar chart with `PEAK` highlighting, and class probability distribution bars.
5. **Model Performance:** Dual benchmark scorecards, 100k held-out class-wise metrics table, and tabbed gallery showing all 4 authentic PNG evaluation plots.
6. **Settings:** Configurable backend API URL, interactive `TEST CONNECTION` ping button, loaded runtime model specs (`106,885 Parameters`), and UI toggle switches.
7. **Documentation:** Methodology summary, REST endpoint contracts, dataset usage & cross-dataset status card, and 7-stage pipeline visualization.

### Backend REST Endpoints (`http://127.0.0.1:8000`)
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/` | Service metadata (`model`, `classes`, `feature_count: 78`, `scaler_used`) |
| `GET` | `/health` | Health status (`status`, `device`, `model_loaded`, `scaler_loaded`) |
| `POST` | `/predict` | Single 78-feature JSON flow classification + probabilities + `19` attention weights |
| `POST` | `/predict/batch` | Multi-flow JSON batch classification (up to `1,000` vectors per call) |
| `POST` | `/predict/csv` | Multipart `.csv` flow ingestion returning distribution metrics & up to `1,000` row results |
| `GET` | `/demo/presets` | Lists all 5 verified CIC-IDS2017 flow preset classes |
| `GET` | `/demo/presets/{class_name}` | Fetches verified raw 78-feature vector + source PCAP metadata for a class |

---

## 7. Actual Saved Evaluation Results (CIC-IDS2017)

All reported metrics come directly from `outputs/cic_metrics.json` and `outputs/heldout/heldout_metrics.txt`:

| Benchmark | Accuracy | Precision (Weighted) | Recall (Weighted) | F1-Score (Weighted) | ROC-AUC (OvR) |
|---|---|---|---|---|---|
| **CIC-IDS2017 Primary Test Set** (`outputs/cic_metrics.json`) | **97.43%** (`0.9743`) | **98.19%** (`0.9819`) | **97.43%** (`0.9743`) | **97.69%** (`0.9769`) | **99.86%** (`0.9986`) |
| **100,000 Unseen Held-Out Flows** (`outputs/heldout/heldout_metrics.txt`) | **97.26%** (`0.9726`) | **97.94%** (`0.9794`) | **97.26%** (`0.9726`) | **97.50%** (`0.9750`) | **99.69%** (`0.9969`) |

### Class-Wise Held-Out Report (100,000 CIC-IDS2017 Flows)
| Class | Precision | Recall | F1-Score | Support |
|---|---|---|---|---|
| **BENIGN** | `1.00` | `0.97` | `0.98` | `80,334` |
| **BruteForce** | `0.74` | `0.72` | `0.73` | `539` |
| **DoS** | `0.94` | `1.00` | `0.97` | `13,469` |
| **Probe** | `0.81` | `1.00` | `0.89` | `5,632` |
| **WebAttack** | `0.06` | `1.00` | `0.11` | `26` |
| **Weighted Avg** | **`0.98`** | **`0.97`** | **`0.98`** | **`100,000`** |

*(Note: `outputs/demo_metrics.json` reflects an exploratory `demo`-tagged synthetic pipeline run at `96.17%` accuracy.)*

---

## 8. Limitations & Honest Engineering Notes

1. **Cross-Dataset Evaluation Incomplete:** While `data/UNSW_NB15/` CSV files exist in the repository and `normalize_label()` handles UNSW attack category strings, `src/preprocess.py` does not implement `prepare_cross_dataset()`, no automated 45-to-78 feature mapper exists, and `src/cross_dataset_eval.py` cannot run without adding dataset harmonization logic. All production inference requires CIC-IDS2017 78-feature inputs.
2. **Legacy CLI Helpers (`generate_synthetic_dataset`):** `src/cross_dataset_eval.py` and `src/compare_baselines.py` import `generate_synthetic_dataset`, which is absent from the current `src/preprocess.py`.
3. **WebAttack Class Precision (`0.06`):** Due to extreme rarity in the 100k held-out sample (`26` true WebAttack rows vs `80,334` BENIGN), all `26` were detected (`1.00` recall), while `299` BENIGN and `104` BruteForce samples were false-flagged as WebAttack.
4. **Attention Interpretability Scope:** The 19 attention weights indicate relative focus over pooled CNN-BiLSTM sequence segments (`~4` features/segment), not individual named feature importances. Batch rows drilled down via `Explain →` show a uniform `5.26%` baseline (`Batch Row Baseline`) because `/predict/csv` omits per-row attention matrices.
5. **CSV Table Cap:** `/predict/csv` computes totals across the full uploaded file, while JSON row details for table rendering are capped at the first `1,000` flows.
