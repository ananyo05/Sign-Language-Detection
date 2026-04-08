import os
import numpy as np
import torch
import torch.nn as nn
from ultralytics import YOLO
import cv2

try:
    import pickle
    from sklearn.decomposition import PCA  
    SKLEARN_AVAILABLE = True
except Exception:
    SKLEARN_AVAILABLE = False


def preprocess_frame(frame_bytes):
    
    nparr = np.frombuffer(frame_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("Could not decode frame!")
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    return img


def _load_lstm_expected_input_size(lstm_weights_path):
    
    if not (lstm_weights_path and os.path.exists(lstm_weights_path)):
        return None

    state = torch.load(lstm_weights_path, map_location="cpu")
    
    for k in state.keys():
        if "lstm" in k and "weight_ih_l0" in k:
            
            w = state[k]
            if isinstance(w, torch.Tensor):
                input_size = w.shape[1]
                return int(input_size)
    return None


def _apply_linear_projection(emb_np, proj_path, device="cpu"):
    
    data = torch.load(proj_path, map_location="cpu")
    W = data["weight"]  
    b = data.get("bias", None)
    emb_t = torch.from_numpy(emb_np).float()  
    out = emb_t @ W.t()
    if b is not None:
        out = out + b
    return out.numpy()


def _apply_pca(emb_np, pca_path):
    
    if pca_path.endswith(".pkl") and SKLEARN_AVAILABLE:
        with open(pca_path, "rb") as f:
            pca = pickle.load(f)
        return pca.transform(emb_np.reshape(1, -1)).reshape(-1)
    else:
        data = np.load(pca_path, allow_pickle=True).item()
        comps = data["components"]   
        mean = data["mean"]
        return ((emb_np - mean) @ comps.T).reshape(-1)


def _deterministic_reduce(emb_np, expected_dim):
    
    emb_dim = emb_np.shape[0]
    if emb_dim == expected_dim:
        return emb_np.copy()

    if emb_dim > expected_dim:
        
        q, r = divmod(emb_dim, expected_dim)
        out = []
        idx = 0
        for i in range(expected_dim):
            size = q + (1 if i < r else 0)
            chunk = emb_np[idx: idx + size]
            out.append(chunk.mean())
            idx += size
        return np.asarray(out, dtype=np.float32)

    
    padded = np.zeros(expected_dim, dtype=np.float32)
    padded[:emb_dim] = emb_np
    return padded


def extract_embedding_from_yolo(yolo_model: YOLO, frame, lstm_weights_path=None):
    
    backbone = yolo_model.model.model[0]

    
    img = cv2.resize(frame, (224, 224))
    img_t = torch.tensor(img).permute(2, 0, 1).unsqueeze(0).float() / 255.0  

    device = next(backbone.parameters()).device if any(True for _ in backbone.parameters()) else "cpu"
    img_t = img_t.to(device)

    with torch.no_grad():
        feats = backbone(img_t)
        if isinstance(feats, (list, tuple)):
            feats = feats[0]

       
        if feats.dim() == 4:
            emb = feats.mean(dim=[2, 3]).squeeze(0).cpu().numpy()
        
        elif feats.dim() == 2:
            emb = feats.squeeze(0).cpu().numpy()
        else:
            raise RuntimeError(f"Unexpected feature shape from backbone: {feats.shape}")

    emb = emb.astype(np.float32)  # numpy 1D

    
    expected = _load_lstm_expected_input_size(lstm_weights_path) if lstm_weights_path else None

    
    if expected is None:
        
        pca_pkl = "backend/checkpoints/pca_16.pkl"
        pca_npy = "backend/checkpoints/pca_16.npy"
        proj_path = "backend/checkpoints/feat_proj.pth"

        if os.path.exists(pca_pkl) and SKLEARN_AVAILABLE:
            tmp = _apply_pca(emb, pca_pkl)
            return torch.from_numpy(tmp).float()
        elif os.path.exists(pca_npy):
            tmp = _apply_pca(emb, pca_npy)
            return torch.from_numpy(tmp).float()
        elif os.path.exists(proj_path):
            tmp = _apply_linear_projection(emb, proj_path)
            return torch.from_numpy(tmp).float()
        else:
            
            return torch.from_numpy(emb).float()

    
    emb_dim = emb.shape[0]
    if emb_dim == expected:
        return torch.from_numpy(emb).float()

    
    pca_pkl = f"backend/checkpoints/pca_{expected}.pkl"
    pca_npy = f"backend/checkpoints/pca_{expected}.npy"
    proj_path = f"backend/checkpoints/feat_proj_{expected}.pth"

    if os.path.exists(pca_pkl) and SKLEARN_AVAILABLE:
        tmp = _apply_pca(emb, pca_pkl)
        return torch.from_numpy(tmp).float()
    if os.path.exists(pca_npy):
        tmp = _apply_pca(emb, pca_npy)
        return torch.from_numpy(tmp).float()
    if os.path.exists(proj_path):
        tmp = _apply_linear_projection(emb, proj_path)
        return torch.from_numpy(tmp).float()

    
    reduced = _deterministic_reduce(emb, expected)
    return torch.from_numpy(reduced).float()
