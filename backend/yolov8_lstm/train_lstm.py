import os
import random
from PIL import Image
import numpy as np
import torch
from torch.utils.data import Dataset, DataLoader
from torch import nn, optim
from tqdm import tqdm
from ultralytics import YOLO

from backend.yolov8_lstm.model import LSTMClassifier


DATASET_ROOT = "dataset/indian_sign_language"   
BATCH_SIZE = 32
NUM_EPOCHS = 10
LR = 1e-3
SEQ_LEN = 1  



class SignDataset(Dataset):
    def __init__(self, root, class_to_idx, yolo_model):
        self.root = root
        self.class_to_idx = class_to_idx
        self.yolo_backbone = yolo_model.model.model[0]  

        self.samples = []
        for cls in os.listdir(root):
            cls_path = os.path.join(root, cls)
            if not os.path.isdir(cls_path):
                continue

            for file in os.listdir(cls_path):
                if file.lower().endswith((".jpg", ".jpeg", ".png")):
                    self.samples.append(
                        (os.path.join(cls_path, file), class_to_idx[cls])
                    )

    def __len__(self):
        return len(self.samples)

    def __getitem__(self, idx):
        path, label = self.samples[idx]

        img = Image.open(path).convert("RGB").resize((224, 224))
        img = torch.tensor(np.array(img)).permute(2, 0, 1).float() / 255.0
        img = img.unsqueeze(0)  

        with torch.no_grad():
            feats = self.yolo_backbone(img)

            
            if isinstance(feats, (list, tuple)):
                feats = feats[0]

            
            if feats.dim() == 4:
                emb = feats.mean(dim=[2, 3]).squeeze()

           
            elif feats.dim() == 2:
                emb = feats.squeeze()

            else:
                raise RuntimeError(f"Unexpected feature shape: {feats.shape}")

        return emb, label



# ---------------------------------------
# LOAD DATASET + TRAIN/VAL SPLIT
# ---------------------------------------
def load_dataset(yolo_model):
    classes = sorted(os.listdir(DATASET_ROOT))
    class_to_idx = {cls: i for i, cls in enumerate(classes)}
    print("Classes:", class_to_idx)

    dataset = SignDataset(DATASET_ROOT, class_to_idx, yolo_model)

    indices = list(range(len(dataset)))
    random.shuffle(indices)

    split = int(0.8 * len(indices))
    train_idx, val_idx = indices[:split], indices[split:]

    train_ds = torch.utils.data.Subset(dataset, train_idx)
    val_ds = torch.utils.data.Subset(dataset, val_idx)

    return train_ds, val_ds, len(classes)


# ---------------------------------------
# TRAIN LOOP
# ---------------------------------------
def train():
    print("Loading YOLO model…")
    yolo = YOLO("yolov8n.pt")

    print("Loading dataset…")
    train_ds, val_ds, num_classes = load_dataset(yolo)

    train_dl = DataLoader(train_ds, batch_size=BATCH_SIZE, shuffle=True)
    val_dl = DataLoader(val_ds, batch_size=BATCH_SIZE)

    # Get embedding size from one batch
    sample_batch, _ = next(iter(train_dl))
    input_dim = sample_batch.shape[1]

    print(f"Embedding dim = {input_dim}")

    device = "mps" if torch.backends.mps.is_available() else "cpu"
    print("Training on:", device)

    model = LSTMClassifier(
        input_size=input_dim,
        hidden_size=128,
        num_layers=1,
        num_classes=num_classes
    ).to(device)

    criterion = nn.CrossEntropyLoss()
    optimizer = optim.Adam(model.parameters(), lr=LR)

    print("Training started…")

    for epoch in range(NUM_EPOCHS):
        model.train()
        total_loss = 0

        for emb, label in tqdm(train_dl):
            emb, label = emb.to(device), label.to(device)

            emb = emb.unsqueeze(1)  # seq_len=1

            optimizer.zero_grad()
            pred = model(emb)
            loss = criterion(pred, label)
            loss.backward()
            optimizer.step()

            total_loss += loss.item()

        print(f"Epoch {epoch+1}/{NUM_EPOCHS} - Loss: {total_loss:.4f}")

    # SAVE MODEL
    os.makedirs("backend/checkpoints", exist_ok=True)
    torch.save(model.state_dict(), "backend/checkpoints/lstm_classifier.pth")

    print("Model saved to backend/checkpoints/lstm_classifier.pth")


if __name__ == "__main__":
    train()
