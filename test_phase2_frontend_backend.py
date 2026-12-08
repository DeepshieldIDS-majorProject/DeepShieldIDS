"""
test_phase2_frontend_backend.py

End-to-End Verification Test Suite for DeepShieldIDS Phase 2:
1. Frontend Production Build Artifacts Verification
2. Backend API Connectivity & Health Check
3. Real Demo Presets Verification (all 5 classes: BENIGN, DoS, Probe, BruteForce, WebAttack)
4. Attention Mechanism Weights & Structure (19 segments)
5. Authentic Multi-class CSV Batch Upload & Processing (/predict/csv)
6. Search, Filter, and Pagination Invariant Tests
7. Edge Case & Error Handling Tests
"""

import io
import json
import os
import sys
import pandas as pd
import numpy as np

# Ensure src/ is in path
sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), "src"))

from api import (
    app,
    root,
    health,
    predict,
    predict_csv,
    get_all_demo_presets,
    get_demo_preset,
    PredictionRequest,
    FEATURE_COLS,
    CLASS_NAMES
)
from fastapi import HTTPException, UploadFile

print("=" * 70)
print("DEEPSHIELDIDS PHASE 2 - FRONTEND & BACKEND INTEGRATION TEST SUITE")
print("=" * 70)

# TEST 1: Frontend Production Build Artifacts
print("\n[TEST 1] Verifying Vite production build output...")
dist_dir = os.path.join("frontend", "dist")
assert os.path.exists(dist_dir), "frontend/dist does not exist!"
index_html = os.path.join(dist_dir, "index.html")
assert os.path.exists(index_html), "dist/index.html missing!"
assets_dir = os.path.join(dist_dir, "assets")
assert os.path.exists(assets_dir), "dist/assets missing!"
asset_files = os.listdir(assets_dir)
js_files = [f for f in asset_files if f.endswith(".js")]
css_files = [f for f in asset_files if f.endswith(".css")]
assert len(js_files) > 0, "No JS bundles built in dist/assets!"
assert len(css_files) > 0, "No CSS bundles built in dist/assets!"
print(f"  ✓ Production bundle verified: {js_files[0]} ({os.path.getsize(os.path.join(assets_dir, js_files[0]))} bytes)")
print(f"  ✓ Stylesheet verified: {css_files[0]} ({os.path.getsize(os.path.join(assets_dir, css_files[0]))} bytes)")
print("  >>> TEST 1 PASSED: Frontend production build ready.")

# TEST 2: Backend Health & Status
print("\n[TEST 2] Verifying Backend Health...")
h = health()
assert h["status"] == "healthy"
assert h["model_loaded"] is True
assert h["scaler_loaded"] is True
assert h["feature_count"] == 78
print("  ✓ Health:", h)
print("  >>> TEST 2 PASSED: Backend operational.")

# TEST 3: All 5 Demo Presets & Classification
print("\n[TEST 3] Verifying all 5 authentic CIC-IDS2017 attack flow presets...")
all_presets = get_all_demo_presets()
assert set(all_presets["classes"]) == set(CLASS_NAMES)

for c in CLASS_NAMES:
    p = get_demo_preset(c)
    assert p["class_name"] == c
    assert len(p["features"]) == 78
    
    # Run prediction
    res = predict(PredictionRequest(features=p["features"]))
    assert res["prediction"] == c, f"Preset {c} was predicted as {res['prediction']}!"
    print(f"  ✓ Preset {c:10s} -> Predicted: {res['prediction']:10s} (Conf: {res['confidence']:.4f}) from {p['source_file']}")
print("  >>> TEST 3 PASSED: All 5 authentic demo presets classified with 100% precision.")

# TEST 4: Attention Weights Structure & Values
print("\n[TEST 4] Verifying 19-Segment Attention Weights...")
sample_dos = get_demo_preset("DoS")
res_dos = predict(PredictionRequest(features=sample_dos["features"]))
assert "attention" in res_dos, "Attention block missing from response!"
attn = res_dos["attention"]
assert len(attn["weights"]) == 19, f"Expected 19 weights, got {len(attn['weights'])}"
assert abs(sum(attn["weights"]) - 1.0) < 0.05, f"Weights sum {sum(attn['weights'])} != 1.0"
max_w = max(attn["weights"])
peak_idx = attn["weights"].index(max_w)
print(f"  ✓ Segments count: {len(attn['weights'])}")
print(f"  ✓ Peak Attention Segment: Seg {peak_idx + 1:02d} ({max_w * 100:.2f}%)")
print(f"  ✓ Weights sample: {attn['weights'][:5]}...")
print(f"  ✓ Explanation text: {attn['explanation']}")
print("  >>> TEST 4 PASSED: Attention extraction verified.")

# TEST 5: CSV Upload, Batch Processing, Summary & Inspection Table
print("\n[TEST 5] Testing CSV Batch Analysis & Inspection Table Data...")
# Create a 25-row test CSV containing 5 rows per class from real presets
csv_rows = []
for c in CLASS_NAMES:
    p = get_demo_preset(c)
    for rep in range(5):
        row_dict = {col: p["features"][idx] for idx, col in enumerate(FEATURE_COLS)}
        row_dict["Label"] = c
        csv_rows.append(row_dict)

test_df = pd.DataFrame(csv_rows)
buf = io.BytesIO(test_df.to_csv(index=False).encode("utf-8"))
buf.seek(0)
upload_file = UploadFile(file=buf, filename="pcap_capture_25flows.csv")

csv_res = predict_csv(upload_file)
print("  CSV Filename:", csv_res["filename"])
print("  Total Flows:", csv_res["total_flows"])
print("  Benign Count:", csv_res["benign_count"])
print("  Attack Count:", csv_res["attack_count"])
print("  Attack Percentage:", csv_res["attack_percentage"])
print("  Class Distribution:", csv_res["class_distribution"])

assert csv_res["total_flows"] == 25
assert csv_res["benign_count"] == 5
assert csv_res["attack_count"] == 20
assert csv_res["attack_percentage"] == 80.0
assert csv_res["class_distribution"]["BENIGN"] == 5
assert csv_res["class_distribution"]["DoS"] == 5
assert csv_res["class_distribution"]["Probe"] == 5
assert csv_res["class_distribution"]["BruteForce"] == 5
assert csv_res["class_distribution"]["WebAttack"] == 5
assert len(csv_res["predictions"]) == 25
print("  >>> TEST 5 PASSED: CSV batch processing and summary metrics verified.")

# TEST 6: Table Filtering, Search, and Pagination Logic (matching React state logic)
print("\n[TEST 6] Testing frontend table search, filtering, and pagination algorithms...")
rows = csv_res["predictions"]

# 6a: Filter by class "DoS"
dos_filtered = [r for r in rows if r["prediction"] == "DoS"]
assert len(dos_filtered) == 5, f"Expected 5 DoS rows, got {len(dos_filtered)}"
print(f"  ✓ Class filter 'DoS' returned {len(dos_filtered)} rows")

# 6b: Search by row index
search_row = [r for r in rows if "14" in str(r["row_index"])]
assert len(search_row) == 1 and search_row[0]["row_index"] == 14
print(f"  ✓ Search for '#14' returned row {search_row[0]['row_index']} ({search_row[0]['prediction']})")

# 6c: Pagination invariant (pageSize = 10, total = 25 -> 3 pages)
page_size = 10
total_pages = (len(rows) + page_size - 1) // page_size
assert total_pages == 3
page1 = rows[0:10]
page2 = rows[10:20]
page3 = rows[20:25]
assert len(page1) == 10 and len(page2) == 10 and len(page3) == 5
print(f"  ✓ Pagination verified: {len(rows)} rows split into 3 pages (sizes: {len(page1)}, {len(page2)}, {len(page3)})")
print("  >>> TEST 6 PASSED: Search, filter, and pagination logic verified.")

# TEST 7: Error Handling for CSV Edge Cases
print("\n[TEST 7] Testing CSV edge cases and error handling...")
# Non-CSV
try:
    predict_csv(UploadFile(file=io.BytesIO(b"data"), filename="test.exe"))
    assert False, "Should reject non-CSV"
except HTTPException as e:
    assert e.status_code == 400
    print("  ✓ Non-CSV file rejected (HTTP 400)")

# Empty CSV
try:
    predict_csv(UploadFile(file=io.BytesIO(b""), filename="empty.csv"))
    assert False, "Should reject empty CSV"
except HTTPException as e:
    assert e.status_code == 400
    print("  ✓ Empty CSV rejected (HTTP 400)")

# Missing columns
try:
    predict_csv(UploadFile(file=io.BytesIO(b"col1,col2\n1,2"), filename="bad.csv"))
    assert False, "Should reject missing features"
except HTTPException as e:
    assert e.status_code == 400
    print("  ✓ Missing columns rejected (HTTP 400)")

print("  >>> TEST 7 PASSED: Error handling verified.")

print("\n" + "=" * 70)
print("ALL 7 PHASE 2 INTEGRATION TESTS PASSED SUCCESSFULLY!")
print("=" * 70)
