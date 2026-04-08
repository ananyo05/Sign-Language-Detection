# yolov8_lstm/data_preprocessing.py

import sys, os
sys.path.append(os.path.abspath("backend"))

import numpy as np
from tqdm import tqdm
from PIL import Image
import torch
import torchvision.transforms as T
from ultralytics import YOLO
import torchvision.models as models

def extract_embeddings(image_folder, output_folder, model_name="yolov8n.pt"):
    os.makedirs(output_folder, exist_ok=True)
    yolo = YOLO(model_name)
    mobilenet = models.mobilenet_v2(pretrained=True)
    mobilenet.classifier = torch.nn.Identity()
    mobilenet.eval()

    transform = T.Compose([
        T.Resize((224, 224)),
        T.ToTensor(),
        T.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
    ])

    for cls in os.listdir(image_folder):
        cls_path = os.path.join(image_folder, cls)
        save_path = os.path.join(output_folder, cls)
        os.makedirs(save_path, exist_ok=True)
        for img_name in tqdm(os.listdir(cls_path), desc=f"Processing {cls}"):
            img_path = os.path.join(cls_path, img_name)
            try:
                img = Image.open(img_path).convert("RGB")
                img_t = transform(img).unsqueeze(0)
                with torch.no_grad():
                    emb = mobilenet(img_t).mean(dim=[2, 3]) if mobilenet(img_t).ndim == 4 else mobilenet(img_t)
                np.save(os.path.join(save_path, img_name.replace('.jpg', '.npy')), emb.cpu().numpy())
            except Exception as e:
                print("Skipping", img_name, e)

    print("Embedding extraction complete!")

if __name__ == "__main__":
    extract_embeddings("dataset/train", "dataset/embeddings")
