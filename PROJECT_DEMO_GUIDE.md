# DeepShieldIDS — Project Demonstration Guide (Viva & Faculty Presentation)

**Project Title:** DeepShieldIDS – Hybrid AI-Based Network Intrusion Detection System  
**Architecture:** `HybridIDSNet` (`1D-CNN + BiLSTM + Bahdanau Additive Attention + Dense MLP`)  
**Frozen Checkpoint:** `models/hybridids_best.pt` (`106,885` trainable parameters, unmodified)  
**Primary Benchmark:** CIC-IDS2017 (`97.43%` test accuracy, `97.26%` 100k held-out accuracy, `99.86%` ROC-AUC)

---

## 1. Starting the Application

### Option A: Windows One-Click Unified Launcher (Recommended for Live Demo)
Double-click **`start_all.bat`** in `D:\DeepShieldIDS\` (or run `.\start_all.bat` in PowerShell).  
Two dedicated command windows open automatically:
1. **FastAPI Backend (`Port 8000`):** Wait until `[INFO] HybridIDSNet loaded successfully` and `Uvicorn running on http://127.0.0.1:8000` appear.
2. **React + Vite Dashboard (`Port 5173`):** Launches `npm run dev` inside `frontend/`.

### Option B: Launch Backend and Frontend Separately
- **Backend Only:**
  ```powershell
  python -m uvicorn src.api:app --host 127.0.0.1 --port 8000
  ```
- **Frontend Dev Server:**
  ```powershell
  npm --prefix frontend run dev
  ```
- **Frontend Production Preview (if serving `frontend/dist/`):**
  ```powershell
  frontend\node_modules\.bin\vite.cmd preview frontend --host 127.0.0.1 --port 5173
  ```

Open Google Chrome or Microsoft Edge at **`http://localhost:5173/`** (or `http://127.0.0.1:5173/`).

---

## 2. Step-by-Step Live Demonstration Workflow

### Step 1: Verify System Health & Dashboard Overview
1. Start on **Dashboard**.
2. Point out the green **`API Online`** indicator in the top bar, the **`API CONNECTED`** posture chip in the welcome banner, and **`FastAPI Online`** in the bottom-left sidebar.
3. Highlight the 4 KPI cards (`TOTAL FLOWS ANALYZED`, `VERIFIED NORMAL (BENIGN)`, `MALICIOUS INTRUSIONS`, `ATTACK DENSITY RATIO`), interactive **HybridIDSNet Benchmark Profile** bar chart, and **Recent Network Activity** panel.
- *Screenshot #1 to Capture:* Full **Dashboard** view showing `API Online`, posture chips, KPI cards, and benchmark chart.

### Step 2: Demonstrate `BENIGN` Normal Traffic
1. Navigate to **Traffic Analysis** in the left sidebar.
2. Under **Real CIC-IDS2017 PCAP Attack Presets**, click **Load BENIGN Flow** (`Monday-WorkingHours`).
3. The UI queries `GET /demo/presets/BENIGN`, runs live `POST /predict`, and switches to **Threat Detection & Explainability**:
   - **Expected Prediction:** `BENIGN` (`NORMAL NON-MALICIOUS NETWORK TRAFFIC`)
   - **Expected Confidence:** **`100.00%`**
   - **Verified Match Banner:** `Source PCAP: Monday-WorkingHours.pcap_ISCX.csv | Ground Truth: BENIGN | VERIFIED MATCH (BENIGN -> BENIGN)`
- *Screenshot #2 to Capture:* **Threat Detection** showing `BENIGN` (`100.00%`), verified banner, and 19 attention weights.

### Step 3: Demonstrate All Attack Classes (`DoS`, `Probe`, `BruteForce`, `WebAttack`)
Return to **Traffic Analysis** between runs and click each preset card:
1. **Load DoS Flow** (`Friday-WorkingHours-Afternoon-DDos.pcap_ISCX.csv`):
   - **Ground Truth:** `DDoS` -> **Predicted:** **`DoS`** (**`100.00%`** confidence).
   - **Attention Peak:** Segment **`S13` (`23.99%`)** highlighted in amber with the `PEAK` badge.
2. **Load Probe Flow** (`Friday-WorkingHours-Afternoon-PortScan.pcap_ISCX.csv`):
   - **Ground Truth:** `PortScan` -> **Predicted:** **`Probe`** (**`71.08%`** confidence).
3. **Load BruteForce Flow** (`Tuesday-WorkingHours.pcap_ISCX.csv`):
   - **Ground Truth:** `FTP-Patator` -> **Predicted:** **`BruteForce`** (**`65.25%`** confidence).
4. **Load WebAttack Flow** (`Thursday-WorkingHours-Morning-WebAttacks.pcap_ISCX.csv`):
   - **Ground Truth:** `Web Attack – XSS` -> **Predicted:** **`WebAttack`** (**`87.50%`** confidence).
- *Optional Manual Flow Demo:* Scroll down on **Traffic Analysis**, click **`LOAD ZERO VECTOR`** (fills 78 comma-separated `0`s), and click **`DETECT ATTACK →`** to demonstrate raw vector inference -> classifies live as `BENIGN` (`100.00%`).
- *Screenshot #3 to Capture:* **Threat Detection** on **`DoS`** showing red threat badge, `100.00%` ring gauge, and **`S13` (`23.99%`) `PEAK`** attention bar.

### Step 4: Upload a CSV Capture & Demonstrate Batch Inspection
1. Navigate to **Batch Traffic Inspection** (or use the upload dropzone in **Traffic Analysis**).
2. Drag and drop or browse to **`D:\DeepShieldIDS\demo_data\cic_ids2017_demo_capture.csv`** (`50` authentic balanced CIC-IDS2017 flows).
3. Click **`UPLOAD AND ANALYZE CSV →`** (`POST /predict/csv`).
4. Verify displayed live backend outputs:
   - **File Banner:** `cic_ids2017_demo_capture.csv • 50 flows classified`
   - **Summary KPIs:** Total Flows = **`50`**, Benign = **`20`**, Flagged Intrusions = **`30`**, Intrusion Ratio = **`60%`**
   - **Attack Class Distribution Chart:** Interactive bars across all 5 classes with hover tooltips.
5. Demonstrate **Interactive Table Controls**:
   - Click filter pill **`DoS`** to filter rows to the `10` DoS predictions, then click **`ALL (50)`**.
   - Type **`WebAttack`** or a flow number into **Search** and clear with **`✕`**.
   - Switch pagination using **Page Size** (`15`, `25`, `50`) and **Next →**.
   - Click **`Explain →`** on any row to inspect its probability breakdown on Threat Detection (noting the explicit `Batch Row Baseline (Uniform 5.26%)` guard).
- *Screenshot #4 to Capture:* **Batch Traffic Inspection** showing the `50`-flow KPI cards, class distribution bars, and filterable flow table.

### Step 5: Explain Confidence & the 19-Segment Attention Mechanism
When explaining **Threat Detection & Explainability** to the faculty panel:
- **Confidence & Probabilities:** `HybridIDSNet` outputs 5 raw logits passed through `F.softmax(logits, dim=1)`. Confidence is the maximum softmax probability, while the probability bars display all 5 class likelihoods summing to `100%`.
- **19 Attention Segments (`S01`–`S19`):** Incoming flows contain **78 features** (`[batch, 78, 1]`). Two 1D-CNN + `MaxPool1d(2)` stages compress the feature dimension **$78 \rightarrow 39 \rightarrow 19$** pooled temporal windows before the BiLSTM (`128`-dim hidden output) and Bahdanau `AdditiveAttention` assign **19 normalized weights** summing to `1.0`.
- **Key Scientific Point:** These weights highlight which *pooled feature windows* contributed most strongly to the prediction, not direct 1-to-1 individual CIC column names. Hover over `S13` on `DoS` to show the exact weight (`23.99%`) and approximate feature window.

### Step 6: Explain Both Datasets Honestly (`CIC-IDS2017` vs `UNSW-NB15`)
If asked why both `data/CIC_IDS2017/` and `data/UNSW_NB15/` are present:
1. **CIC-IDS2017 is the active training, scaling, and inference dataset:** `models/hybridids_best.pt` (`106,885` params), `models/cic_scaler.pkl` (`78` features), and all evaluation benchmarks (`97.43%` test / `97.26%` held-out) were produced exclusively on CIC-IDS2017.
2. **UNSW-NB15 is stored for cross-dataset generalization research:** `data/UNSW_NB15/` contains `175,341` train rows and `82,332` test rows across **45 columns** (`41` numeric + `3` categorical `proto`/`service`/`state` + `attack_cat`).
3. **Why UNSW-NB15 is not run directly through the current model:** The two datasets have **0 matching exact column names** (CICFlowMeter vs Argus/Bro-IDS features). Although `normalize_label()` in `src/preprocess.py` supports UNSW attack labels, `prepare_cross_dataset()` and automated feature-intersection harmonization in `src/cross_dataset_eval.py` were left as an incomplete scaffold, and no cross-dataset metrics exist in `outputs/`. Presenting this clearly demonstrates strong scientific integrity.

### Step 7: Show Model Performance, Settings & Documentation
1. Open **Model Performance**:
   - Show the **CIC-IDS2017 Primary Test Set** (`97.43%` acc, `99.86%` ROC-AUC) vs **100,000 Held-Out Flows** (`97.26%` acc, `99.69%` ROC-AUC).
   - Walk through the **Class-Wise Held-Out Table**, honestly noting why rare `WebAttack` (`26` held-out samples) achieves `1.00` recall with `0.06` precision.
   - Click through all **4 Evaluation Plot Tabs** (`Held-Out Confusion Matrix`, `Convergence & Loss Curves`, `Multi-Class ROC-AUC`, `CIC-IDS2017 Test Matrix`).
2. Briefly open **Settings** (click **`TEST CONNECTION`**) and **Documentation** (show the **Dataset Usage & Cross-Dataset Status** card and **7-Step Pipeline**).
- *Screenshot #5 & #6 to Capture:* **Model Performance** showing evaluation metrics/plots, and **Documentation** showing the pipeline and dataset scope.
