# DeepShieldIDS — Troubleshooting Guide

This guide covers common setup, startup, API connectivity, CSV ingestion, and frontend build issues along with verified fixes.

---

## 1. Backend / FastAPI Issues

### Issue: UI shows red `API Offline` pill or `Unable to connect to DeepShieldIDS API`
- **Cause:** FastAPI server is not running on port `8000`, or the Settings API URL was modified.
- **Solution:**
  1. Start the backend from `D:\DeepShieldIDS\`:
     ```powershell
     start_backend.bat
     # Or directly:
     python -m uvicorn src.api:app --host 127.0.0.1 --port 8000
     ```
  2. Verify health in browser or PowerShell: open `http://127.0.0.1:8000/health`.
  3. On the **Settings** page in the UI, click **RESET DEFAULT** (if URL changed) and click **TEST CONNECTION**.

### Issue: `OSError: [Errno 10048] error while attempting to bind on address ('127.0.0.1', 8000)`
- **Cause:** A previous `uvicorn` or Python process is still running on port `8000`.
- **Solution:**
  Find and stop the existing process on port `8000`:
  ```powershell
  netstat -ano | findstr :8000
  taskkill /PID <PID_NUMBER> /F
  ```
  Then re-run `start_backend.bat`.

### Issue: `ModuleNotFoundError: No module named 'fastapi'` or `'torch'`
- **Cause:** Python dependencies are not installed in the active Python environment (or a `.venv` exists without packages).
- **Solution:**
  ```powershell
  pip install -r requirements.txt
  ```

### Issue: `FileNotFoundError: Model checkpoint not found`
- **Cause:** Backend started from the wrong directory or `models/hybridids_best.pt` was moved.
- **Solution:** Always run backend commands from `D:\DeepShieldIDS` (`start_backend.bat` automatically runs `cd /d "%~dp0"`). Verify `models/hybridids_best.pt`, `models/cic_scaler.pkl`, and `models/cic_label_encoder.pkl` exist.

---

## 2. Frontend / Vite Issues

### Issue: Blank page or old UI appears in browser after updates
- **Cause:** Browser cache or running Vite `preview` without rebuilding `frontend/dist/`.
- **Solution:**
  - If using development server (`start_frontend.bat` / `npm --prefix frontend run dev`), refresh with `Ctrl+Shift+R`.
  - If using production preview (`vite preview`), rebuild first:
    ```powershell
    npm --prefix frontend run build
    ```

### Issue: `'vite' is not recognized` or missing `node_modules`
- **Cause:** Frontend dependencies were not installed.
- **Solution:**
  ```powershell
  cd frontend
  npm install
  ```

### Issue: `npm --prefix frontend run lint` warns about `App_backup_*.jsx`
- **Cause:** `oxlint` scanning safety backup files in `frontend/src/`.
- **Solution:** `frontend/.oxlintrc.json` is configured with `"ignorePatterns": ["src/*_backup_*.jsx", "dist/**"]`. Ensure `frontend/.oxlintrc.json` is intact and re-run `npm --prefix frontend run lint`.

---

## 3. CSV Upload & Batch Inspection Issues

### Issue: `Invalid file type. Please select a valid .csv file.`
- **Cause:** Uploaded file does not end with `.csv`.
- **Solution:** Ensure the capture file is a standard CSV export (e.g., `demo_data/cic_ids2017_demo_capture.csv`).

### Issue: `CSV is missing X required features` (HTTP 400)
- **Cause:** Uploaded CSV does not follow the canonical 78-feature CIC-IDS2017 schema (for example, UNSW-NB15 uses a different schema, or `outputs/api_attack/validation.csv` is an evaluation report rather than raw flow records).
- **Solution:** Use CIC-IDS2017 78-feature CSV captures (`data/CIC_IDS2017/*.csv` or `demo_data/cic_ids2017_demo_capture.csv`). The backend automatically normalizes minor header whitespace differences (such as `Bwd PacketLength Std`).

### Issue: Large CIC-IDS2017 files (`100MB+`) take a long time or browser feels slow
- **Cause:** Official day-long PCAP files in `data/CIC_IDS2017/` contain 200,000–700,000+ rows.
- **Solution:**
  - For live demos and fast verification, use **`demo_data/cic_ids2017_demo_capture.csv`** (`50` authentic flows, processes in `< 1` second).
  - Note: Summary KPI cards count 100% of rows in an uploaded CSV, while the JSON row table returned by `/predict/csv` is capped at the first `1,000` rows to keep browser rendering fast.

---

## 4. Single-Flow Prediction & Validation Issues

### Issue: `DETECT ATTACK →` button is disabled on Traffic Analysis
- **Cause:** Input textarea does not currently contain exactly `78` valid finite numbers separated by commas.
- **Solution:** Look at the status pill and validation hint directly below the textarea:
  - It displays the exact parsed count (`X / 78 FEATURES`) and flags any non-numeric token.
  - Use **◈ LOAD ZERO VECTOR** or any of the 5 **CIC-IDS2017 PCAP Attack Presets** for instant valid input.

### Issue: Sending pre-scaled values gives wrong predictions
- **Cause:** `src/api.py` runs `scaler.transform()` internally using `models/cic_scaler.pkl`. Passing already-scaled values results in double scaling.
- **Solution:** Always submit **raw, unscaled** CIC-IDS2017 numerical flow features to `/predict`, `/predict/batch`, and `/predict/csv`.

---

## 5. Evaluation Images & Responsive Layout Issues

### Issue: Evaluation plots fail to load in Model Performance
- **Cause:** Missing PNG files in `frontend/public/eval/` or accessing `dist/` without those files copied.
- **Solution:** Verify all 4 files exist in `frontend/public/eval/`:
  - `cic_confusion_matrix.png`
  - `cic_training_curves.png`
  - `heldout_confusion_matrix.png`
  - `roc_auc_summary.png`
  And rebuild with `npm --prefix frontend run build` if serving from `dist/`.
