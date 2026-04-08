# split_dataset.py
from sklearn.model_selection import train_test_split
import os, shutil

base_dir = "dataset/indian_sign_language"
train_dir = "dataset/train"
val_dir = "dataset/val"

os.makedirs(train_dir, exist_ok=True)
os.makedirs(val_dir, exist_ok=True)

for label in os.listdir(base_dir):
    src = os.path.join(base_dir, label)
    imgs = os.listdir(src)
    train, val = train_test_split(imgs, test_size=0.2, random_state=42)
    os.makedirs(os.path.join(train_dir, label), exist_ok=True)
    os.makedirs(os.path.join(val_dir, label), exist_ok=True)
    for f in train:
        shutil.copy(os.path.join(src, f), os.path.join(train_dir, label))
    for f in val:
        shutil.copy(os.path.join(src, f), os.path.join(val_dir, label))

print("Dataset split complete.")
