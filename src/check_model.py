import torch
import joblib
import numpy as np

from src.model import build_model

MODEL_PATH = "models/hybridids_best.pt"
ENCODER_PATH = "models/cic_test_label_encoder.pkl"

encoder = joblib.load(ENCODER_PATH)

print("Label classes:", encoder.classes_)

model = build_model(seq_len=78, n_classes=5)
checkpoint = torch.load(MODEL_PATH, map_location="cpu")

if isinstance(checkpoint, dict) and "model_state_dict" in checkpoint:
    model.load_state_dict(checkpoint["model_state_dict"])
else:
    model.load_state_dict(checkpoint)

model.eval()

for i in range(5):
    x = torch.randn(1,78,1)

    with torch.no_grad():
        output = model(x)
        probabilities = torch.softmax(output, dim=1)
        predicted_index = torch.argmax(probabilities, dim=1).item()

    print("Test", i + 1)
    print("Raw output:", output)
    print("Probabilities:", probabilities.numpy())
    print("Predicted index:", predicted_index)
    print("Predicted label:", encoder.inverse_transform([predicted_index])[0])
    print("-" * 50)