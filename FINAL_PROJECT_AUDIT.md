# DeepShieldIDS — Final Project Audit Report

**Project Title:** DeepShieldIDS – Hybrid AI-Based Network Intrusion Detection System  
**Audit Date:** December 5, 2026  
**Audit Status:** **PASSED — COMPLETE, VERIFIED & SUBMISSION-READY**

---

## 1. Executive Summary

A full codebase, dataset usage, frozen-model integrity, startup launcher, API endpoint, frontend UI/UX, and live end-to-end Chromium audit was completed on `D:\DeepShieldIDS`. All 7 dashboard pages, all 5 CIC-IDS2017 attack classes, single-flow and batch CSV pipelines, 19-segment attention explainability, authentic evaluation plots, and Windows launch scripts are verified operational.

No trained weights, scalers, label encoders, or benchmark datasets were retrained, modified, or fabricated.

---

## 2. Strict Model & Artifact Preservation Confirmation

Verified file sizes and SHA-256 checksums confirm frozen inference artifacts remain untouched:
- `models/hybridids_best.pt`: **`438,209` bytes**, SHA-256 `7c0b36fd9bacccd7b3898a49abd001d5758c645673a0d686ca4f0571e8858247`
- `models/hybridids_best_backup.pt`: **`438,209` bytes**, identical SHA-256 `7c0b36fd9bacccd7b3898a49abd001d5758c645673a0d686ca4f0571e8858247`
- `models/cic_scaler.pkl`: **`4,199` bytes**, SHA-256 `1ef9e209f4bc98721ee8cec75971eed0e114245ea708a0e321c7438e488a046d`
- `models/cic_label_encoder.pkl`: **`521` bytes**, SHA-256 `eefa9f2df90b363ce780bc8e875349a4936f301ce2501edf989849fb30eed2b4`
- **Architecture Verification (`src/model.py` + `models/hybridids_best.pt`):** `HybridIDSNet` (`Conv1d(1,32)` + `BatchNorm1d` + `MaxPool1d(2)` + `Dropout(0.3)` -> `Conv1d(32,64)` + `BatchNorm1d` + `MaxPool1d(2)` + `Dropout(0.3)` -> `BiLSTM(64, bidirectional=True)` -> `AdditiveAttention(128)` -> `Dense MLP (128->128->5)`) = **`106,885` trainable parameters**.

---

## 3. Dataset Usage & Cross-Dataset Verification (CIC-IDS2017 vs UNSW-NB15)

Complete audit of `src/preprocess.py`, `src/train.py`, `src/evaluate.py`, `src/evaluate_heldout.py`, `src/evaluate_test.py`, `src/cross_dataset_eval.py`, `src/api.py`, `src/predict.py`, `main.py`, `data/CIC_IDS2017/`, and `data/UNSW_NB15/`:

1. **Where Each Dataset Is Used:**
   - **CIC-IDS2017 (`data/CIC_IDS2017/`, 8 PCAP CSVs):** Exclusively used to train `models/hybridids_best.pt`, fit `models/cic_scaler.pkl` (78 features) and `models/cic_label_encoder.pkl` (5 classes), extract `data/processed/verified_demo_presets.json`, run CLI/API evaluations (`outputs/cic_metrics.json`, `outputs/heldout/heldout_metrics.txt`), and power live inference in `src/api.py`.
   - **UNSW-NB15 (`data/UNSW_NB15/unsw_train.csv` [175,341 rows] & `unsw_test.csv` [82,332 rows]):** Stored in the repository strictly for cross-dataset generalization experimentation (`src/cross_dataset_eval.py`, `main.py --stage cross_dataset`). It was **not** used to train or evaluate `models/hybridids_best.pt`.
2. **Which Scripts Load Each Dataset:**
   - CIC-IDS2017: `src/evaluate_heldout.py` (hardcoded `data/CIC_IDS2017`), `src/evaluate_test.py` (`cic_test_*` paths), `src/api.py` (`cic_scaler.pkl`, `cic_test_feature_cols.pkl`, `verified_demo_presets.json`), and generic CLI `--data` scripts (`src/train.py`, `src/evaluate.py`, `src/predict.py`, `src/preprocess.py`).
   - UNSW-NB15: Documented/referenced via `--dataset_a` / `--dataset_b` in `src/cross_dataset_eval.py` and `main.py` (`--stage cross_dataset`).
3. **Feature Comparison (78 CIC Features vs 45 UNSW Columns):**
   - CIC-IDS2017 provides **78 numerical CICFlowMeter features** (`Destination Port`, `Flow Duration`, packet counts, byte totals, IAT statistics, TCP flags, window bytes, subflow/active/idle metrics).
   - UNSW-NB15 provides **45 columns** (`id`, `dur`, `spkts`, `dpkts`, `sbytes`, `dbytes`, `rate`, `sttl`, `dttl`, `sload`, `dload`, `sinpkt`, `dinpkt`, `smean`, `dmean`, `swin`, `dwin`, etc., plus 3 string categoricals `proto`, `service`, `state`, and 2 targets `attack_cat`, `label`).
   - Direct programmatic column intersection confirms **`0` exact normalized column-name matches (`[]`)**.
4. **Implemented Mapping vs Incomplete Scaffold:**
   - **Label Mapping (Implemented Partially):** `load_csv_dataset()` in `src/preprocess.py` detects `attack_cat` (`UNSW-NB15`) and `Label` (`CIC-IDS2017`), and `normalize_label()` maps UNSW categories (`Normal`, `DoS`, `Reconnaissance`, `Fuzzers`, `Shellcode`, `Backdoor`, `Worms`, fallback -> `Probe`) into the 5 target classes (`BENIGN`, `BruteForce`, `DoS`, `Probe`, `WebAttack`).
   - **Feature Harmonization (Not Implemented):** No semantic column-mapping dictionary (e.g., `dur` <-> `Flow Duration`, `spkts` <-> `Total Fwd Packets`) exists in `src/preprocess.py`, and `prepare_cross_dataset` / `generate_synthetic_dataset` imported by `src/cross_dataset_eval.py` (and `src/compare_baselines.py`) are absent from `src/preprocess.py`.
5. **Available Experimental Results:**
   - **CIC-IDS2017 Primary Test Set (`outputs/cic_metrics.json`):** Accuracy `97.43%` (`0.974256`), Precision `98.19%` (`0.981905`), Recall `97.43%`, F1 `97.69%` (`0.976920`), ROC-AUC `99.86%` (`0.998617`).
   - **CIC-IDS2017 100k Held-Out (`outputs/heldout/heldout_metrics.txt`):** Accuracy `97.26%` (`0.972630`), Precision `97.94%` (`0.979379`), Recall `97.26%`, F1 `97.50%` (`0.975019`), ROC-AUC `99.69%` (`0.996900`).
   - **UNSW-NB15 / Cross-Dataset Results:** **None exist** in `outputs/`. Both `README.md`, `frontend/src/App.jsx` (Documentation view + footer), and this audit now state this accurately without false claims.

---

## 4. Five-Class Verification Results (Authentic Presets + Live API/UI)

All 5 classes were verified end-to-end through both Python suites and live Chromium UI interaction:

| Preset Class | Ground-Truth Source File | Original Dataset Label | Predicted Label | Verified Confidence | Attention Segments |
|---|---|---|---|---|---|
| **`BENIGN`** | `Monday-WorkingHours.pcap_ISCX.csv` | `BENIGN` | `BENIGN` | `100.00%` | 19 (`sum = 1.0`) |
| **`DoS`** | `Friday-WorkingHours-Afternoon-DDos.pcap_ISCX.csv` | `DDoS` | `DoS` | `100.00%` | 19 (Peak: `S13` at `23.99%`) |
| **`Probe`** | `Friday-WorkingHours-Afternoon-PortScan.pcap_ISCX.csv` | `PortScan` | `Probe` | `71.08%` | 19 (`sum = 1.0`) |
| **`BruteForce`** | `Tuesday-WorkingHours.pcap_ISCX.csv` | `FTP-Patator` | `BruteForce` | `65.25%` | 19 (`sum = 1.0`) |
| **`WebAttack`** | `Thursday-WorkingHours-Morning-WebAttacks.pcap_ISCX.csv` | `Web Attack - XSS` | `WebAttack` | `87.50%` | 19 (`sum = 1.0`) |

---

## 5. Startup Scripts & Functional Verification Summary

- **Startup Launchers Verified:** `start_backend.bat`, `start_frontend.bat`, and `start_all.bat` inspected and validated against installed Windows Python (`PyTorch 2.10.0+cpu`, `FastAPI 0.141.1`) and Node.js (`npm 10.9.2`, `frontend/node_modules`).
- **Live Browser E2E Verification (Headless Chromium CDP on `http://127.0.0.1:5173/` & `http://127.0.0.1:8000`):**
  - Dashboard live API ping (`API Online`), all 5 demo presets, manual Zero Vector single-flow inference, CSV upload (`demo_data/cic_ids2017_demo_capture.csv` -> `50` flows, `20` Benign, `30` Intrusions, `60%`), filter (`DoS` -> `10` rows), pagination (`Page 2 of 2`), row `Explain ->` (`Batch Row Baseline`), all 4 evaluation plot PNGs (`naturalWidth > 0`), Settings connection test, and Documentation dataset disclosure verified with **0 console errors** and **0 failed network requests**.
  - Responsive layout verified with zero horizontal overflow at `1366x768` (`sw=1351`) and `390x844` (`sw=390`), plus earlier full-matrix CDP verification across `1920x1080`, `1440x900`, `1366x768`, `1024x768`, `768x1024`, and `390x844`.
- **Final Command Suites (Executed After Final UI Edit):**
  - `npm --prefix frontend run lint`: **PASSED** (`Found 0 warnings and 0 errors`, `oxlint` across 3 files in `134ms`).
  - `npm --prefix frontend run build`: **PASSED** (`dist/assets/index-B8ymdIu0.js` [277.00 kB], `dist/assets/index-DslNc24v.css` [46.56 kB], built in `508ms` with `0` errors).
  - `python test_backend_phase1.py`: **PASSED (8 / 8 tests)** — Root/Health, 5 verified presets, single prediction + 19-segment attention, batch predict, real CIC CSV prediction, CSV/input validation, and single-scaling verification.
  - `python test_phase2_frontend_backend.py`: **PASSED (7 / 7 tests)** — Vite build artifacts (`277,005` B JS / `46,562` B CSS), health check, 5 presets, 19-segment attention (`Seg 13` peak at `23.99%` on `DoS`), 25-flow CSV batch summary, filter/search/pagination logic, and CSV error handling.

---

## 6. Known Limitations

1. **UNSW-NB15 Cross-Dataset Pipeline Incomplete:** Cross-dataset feature mapping and `prepare_cross_dataset` / `generate_synthetic_dataset` helpers are absent from `src/preprocess.py`; `src/cross_dataset_eval.py` and `src/compare_baselines.py` cannot run end-to-end without implementing those helpers.
2. **Minority Class Precision (`WebAttack`):** Only `26` true WebAttack rows appear in the `100,000` held-out sample (`0.06` precision, `1.00` recall, `0.11` F1).
3. **19-Segment Attention Granularity:** Attention reflects pooled CNN-BiLSTM sequence windows rather than 1-to-1 raw CIC columns; batch row drilldown renders the uniform `5.26%` baseline (`Batch Row Baseline`).
4. **CSV Display Cap:** Detailed row records from `/predict/csv` are capped at `1,000` rows per upload (aggregate KPIs cover 100% of rows).

---

## 7. Submission Readiness Checklist

- [x] Frozen model (`models/hybridids_best.pt`) and backup (`models/hybridids_best_backup.pt`) verified byte-for-byte intact.
- [x] Primary CIC-IDS2017 scaler (`models/cic_scaler.pkl`), encoder (`models/cic_label_encoder.pkl`), and 78 canonical columns preserved intact.
- [x] Honest, code-verified distinction between CIC-IDS2017 (trained/evaluated) and UNSW-NB15 (stored/incomplete cross-dataset scaffold) documented across `README.md`, `PROJECT_HANDOVER.md`, `PROJECT_DEMO_GUIDE.md`, `FINAL_PROJECT_AUDIT.md`, and UI Documentation/Footer.
- [x] All 5 attack classes verified via live presets and batch CSV capture (`demo_data/cic_ids2017_demo_capture.csv`).
- [x] Windows launch scripts (`start_all.bat`, `start_backend.bat`, `start_frontend.bat`) inspected and verified.
- [x] Linter, production build, backend tests (`8/8`), integration tests (`7/7`), and live browser E2E checks completed.
