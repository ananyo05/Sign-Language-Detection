import sys, os
ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
sys.path.append(ROOT_DIR)

import torch
from ultralytics import YOLO
from backend.yolov8_lstm.utils import preprocess_frame


class InferencePipeline:
    def __init__(self):
        self.device = "mps" if torch.backends.mps.is_available() else "cpu"
        print(f"Using device: {self.device}")

        # Load classification model
        self.yolo_model = YOLO("backend/yolov8_lstm/weights/yolov8_best.pt")

        # Load class names
        try:
            self.class_names = list(self.yolo_model.names.values())
            print(f"Loaded {len(self.class_names)} classes: {self.class_names}")
        except Exception as e:
            raise RuntimeError(f"Could not load YOLO class names: {e}")

    def process_frame(self, frame_bytes):
        frame = preprocess_frame(frame_bytes)

        # Run YOLO classification
        results = self.yolo_model(frame, verbose=False)
        probs = results[0].probs

        class_id = int(probs.top1)
        confidence = float(probs.top1conf)
        label = self.class_names[class_id]

        return {
            "status": "ok",
            "label": label,
            "confidence": confidence
        }
