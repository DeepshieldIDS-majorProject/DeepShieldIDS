# DeepShieldIDS — Final Project Demonstration Guide

**Project Title:** DeepShieldIDS – Hybrid AI-Based Network Intrusion Detection System  
**Core Model:** `HybridIDSNet` (`1D-CNN + BiLSTM + Bahdanau Additive Attention + Dense MLP`)  
**Frozen Weights:** `models/hybridids_best.pt` (`106,885` trainable parameters)  
**Primary Benchmark:** CIC-IDS2017 (`97.43%` Accuracy, `97.69%` F1-Score, `99.86%` ROC-AUC)

---

## Pre-Demonstration Readiness Checklist

Before starting the live presentation, verify the following items once (no code edits required):

1. **Dependencies Installed:**
   - Python packages from `requirements.txt` (`torch`, `fastapi`, `uvicorn`, `scikit-learn`, `pandas`, `numpy`, `joblib`, `python-multipart`, `httpx`).
   - Frontend packages inside `frontend/node_modules/` (already installed).
2. **Artifacts Verified:**
   - Model weights: `models/hybridids_best.pt`
   - Primary scaler & encoder: `models/cic_scaler.pkl`, `models/cic_label_encoder.pkl`
   - Verified presets: `data/processed/verified_demo_presets.json`
   - Ready-to-upload batch demo CSV: `demo_data/cic_ids2017_demo_capture.csv` (`50` authentic CIC-IDS2017 flows across all 5 classes)
   - Evaluation plots: `frontend/public/eval/*.png`
3. **Ports Free:** Ensure ports `8000` (FastAPI) and `5173` (React/Vite) are not occupied by stale processes.

---

## Step-by-Step Live Demonstration Sequence

### Step 1: Start the Complete Application
- **Recommended One-Click Method (Windows):**
  Double-click `start_all.bat` in `D:\DeepShieldIDS\` (or run `.\start_all.bat` from PowerShell/CMD).
  This opens two dedicated terminal windows:
  1. **Backend Window (`Port 8000`):** Runs `python -m uvicorn src.api:app --host 127.0.0.1 --port 8000`. Wait until `[INFO] HybridIDSNet loaded successfully` and `Uvicorn running on http://127.0.0.1:8000` appear.
  2. **Frontend Window (`Port 5173`):** Runs `npm run dev` inside `frontend/`.
- **Alternative Production Preview Method:**
  ```powershell
  python -m uvicorn src.api:app --host 127.0.0.1 --port 8000
  frontend\node_modules\.bin\vite.cmd preview frontend --host 127.0.0.1 --port 5173
  ```
- Open Google Chrome / Microsoft Edge to **[http://localhost:5173/](http://localhost:5173/)** (or `http://127.0.0.1:5173/`).

---

### Step 2: Show the SOC Dashboard & Live API Connectivity
1. Highlight the **Executive Welcome Card**, full-width layout, enlarged enterprise typography, and **4 KPI cards** (`TOTAL FLOWS ANALYZED`, `VERIFIED NORMAL (BENIGN)`, `MALICIOUS INTRUSIONS`, `ATTACK DENSITY RATIO`).
2. Point out the green **`API Online (XXms)`** badge in the top bar, Welcome posture chip (`API CONNECTED`), and bottom-left sidebar status card (`FastAPI Online`).
3. Hover over bars in the **HybridIDSNet Benchmark Profile** chart to showcase the interactive comparison tooltips (`CIC-IDS2017` vs `100k Held-Out` metrics).
4. Scroll briefly to show **Recent Network Activity**, **HybridIDSNet Core Runtime Architecture** (`106,885 Parameters`), Quick Action cards, and the **End-to-End Processing Pipeline**.

---

### Step 3: Demonstrate Normal `BENIGN` Traffic Detection
1. Click **Traffic Analysis** in the left sidebar.
2. Under **Real CIC-IDS2017 PCAP Attack Presets**, click **Load BENIGN Flow** (`Monday-WorkingHours`).
3. Observe automatic classification and transition to **Threat Detection & Explainability**:
   - **Prediction:** `BENIGN` (`NORMAL NON-MALICIOUS NETWORK TRAFFIC`)
   - **Confidence:** `100.00%` (with green SVG `ConfidenceRing` gauge)
   - **Verified Match Banner:** `Source PCAP: Monday-WorkingHours.pcap_ISCX.csv | Ground Truth: BENIGN`
   - Show the softmax probability distribution (`BENIGN: 100.00%`).

---

### Step 4: Demonstrate `DoS` Attack Detection
1. Return to **Traffic Analysis** via the sidebar.
2. Click **Load DoS Flow** (`Friday-WorkingHours-Afternoon-DDos`).
3. Observe on **Threat Detection & Explainability**:
   - **Prediction:** `DoS` (`MALICIOUS INTRUSION SIGNATURE CONFIRMED`)
   - **Confidence:** `100.00%` (red threat icon and ring gauge)
   - Point out the highlighted amber **`PEAK`** attention bar at **Segment `S13` (`23.99%`)**, demonstrating where the model concentrated most strongly.

---

### Step 5: Demonstrate `BruteForce`, `Probe`, and `WebAttack` Detection
Repeat the same one-click verification flow from **Traffic Analysis** for the remaining 3 attack classes:
1. Click **Load BruteForce Flow** (`Tuesday-WorkingHours.pcap_ISCX.csv`): classifies as `BruteForce` (`65.25%` confidence).
2. Click **Load Probe Flow** (`Friday-WorkingHours-Afternoon-PortScan.pcap_ISCX.csv`): classifies as `Probe` (`71.08%` confidence).
3. Click **Load WebAttack Flow** (`Thursday-WorkingHours-Morning-WebAttacks.pcap_ISCX.csv`): classifies as `WebAttack` (`87.50%` confidence).
4. Explain honestly that these presets are verified authentic captures from CIC-IDS2017 rather than synthetic overrides.

---

### Step 6: Demonstrate Manual Traffic Analysis
1. Go to **Traffic Analysis** and scroll to **Manual Flow Vector — Enter 78 Numerical Features**.
2. Notice the live counter badge (`78 / 78 FEATURES READY` or `X / 78 FEATURES`) and real-time validation banner:
   - Try typing an invalid text word (e.g., `abc`) or fewer than 78 values to show the validation guard (`DETECT ATTACK →` disables automatically).
   - Click **◈ LOAD ZERO VECTOR** (or paste 78 comma-separated numbers from clipboard via **📋 PASTE VECTOR**).
3. Click **DETECT ATTACK →** to send a raw 78-float JSON payload to `POST /predict` (where `cic_scaler.pkl` scales the raw vector exactly once) and display the live model prediction.

---

### Step 7: Upload an Authentic CSV Capture & Show Batch Analysis
1. Click **Batch Traffic Inspection** in the sidebar (or use the upload card on **Traffic Analysis**).
2. Drag and drop (or click **SELECT CSV FILE** and browse to) **`D:\DeepShieldIDS\demo_data\cic_ids2017_demo_capture.csv`**.
3. Verify the file badge (`cic_ids2017_demo_capture.csv`), then click **UPLOAD AND ANALYZE CSV →**.
4. Point out the analyzed dashboard results:
   - **File Info Banner:** Shows filename, size, `50 flows classified`, and analysis timestamp.
   - **4 Summary KPI Cards:** `50` Total Flows, `20` Benign Flows, `30` Flagged Intrusions, `60%` Intrusion Ratio.
   - **Dominant Threat Banner:** Flags dominant ingress attack signature (`DoS`).
   - **Attack Class Distribution & Severity Chart:** Displays horizontal bars for all 5 classes (`BENIGN` Safe, `BruteForce` Medium, `DoS` Critical, `Probe` Medium, `WebAttack` Critical) with interactive tooltips on hover.

---

### Step 8: Demonstrate Search, Filtering, Pagination & Individual Flow Explanations
1. On **Batch Traffic Inspection**, scroll to **Flow Classification Telemetry**:
   - Click filter pills such as **`DoS (10)`**, **`Probe (8)`**, or **`WebAttack (6)`**, then click **`ALL (50)`** to reset.
   - Type **`WebAttack`** or a row number like **`25`** into the search box (`Search by Flow # or class...`), then click **`✕`** to clear.
   - Change **Page Size** from `25 flows` to `15 flows` and navigate pages using **Next →** / **Last »**.
2. Click **Explain →** on any table row (e.g., a `DoS` or `WebAttack` row) to drill down into **Threat Detection & Explainability** for that specific flow.

---

### Step 9: Explain the 19-Segment Attention Visualization
When presenting the attention chart on **Threat Detection & Explainability**, cover these key architectural facts:
1. Each incoming network flow has **78 numerical features** (`[batch, 78, 1]`).
2. Two sequential `1D-CNN` + `MaxPool1d(kernel_size=2)` layers compress the sequence length: **$78 \rightarrow 39 \rightarrow 19$** temporal segments.
3. The Bidirectional LSTM (`hidden_size=64` per direction $\rightarrow$ `128` features) encodes contextual dependencies across all **19 sequence windows**.
4. **Bahdanau Additive Attention** assigns 19 normalized weights (summing to `1.0` / `100%`) across those pooled windows (`S01` through `S19`). Hover over the **`PEAK`** segment (e.g., `S13` on `DoS`) to show its exact weight and approximate receptive feature window (`~4 pooled features per segment`).
5. **Important Note on Batch Drilldown:** Single-flow inference (`POST /predict`) computes live per-flow attention weights, whereas CSV batch scoring (`POST /predict/csv`) executes fast batched classification without storing per-row matrices — therefore drilling down from a CSV row displays a uniform baseline (`5.26%` per segment, clearly labeled `Batch Row Baseline (Uniform 5.26%)`).

---

### Step 10: Show Model Performance & Evaluation Plots
1. Click **Model Performance** in the sidebar.
2. Present the two side-by-side authentic benchmark rows:
   - **CIC-IDS2017 Primary Test Set:** `97.43%` Accuracy, `98.19%` Precision, `97.43%` Recall, `97.69%` F1-Score, `99.86%` ROC-AUC (source: `outputs/cic_metrics.json`).
   - **100,000 Unseen Held-Out Flows:** `97.26%` Accuracy, `97.94%` Precision, `97.26%` Recall, `97.50%` F1-Score, `99.69%` ROC-AUC (source: `outputs/heldout/heldout_metrics.txt`).
3. Review the **Class-Wise Held-Out Performance** table (honestly explaining that `WebAttack` has `1.00` recall and `0.06` precision due to extreme rarity — only `26` samples out of `100,000`).
4. Click through all 4 evaluation plot tabs:
   - **Held-Out Confusion Matrix** (`/eval/heldout_confusion_matrix.png`)
   - **Convergence & Loss Curves** (`/eval/cic_training_curves.png`)
   - **Multi-Class ROC-AUC** (`/eval/roc_auc_summary.png`)
   - **CIC-IDS2017 Test Matrix** (`/eval/cic_confusion_matrix.png`)
5. Briefly visit **Settings** (click **TEST CONNECTION** to demonstrate live health ping) and **Documentation** (showing the 7-stage pipeline diagram and REST endpoint contracts) to wrap up.
