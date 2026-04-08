import torch
import torch.nn as nn


class LSTMClassifier(nn.Module):
    

    def __init__(self, input_size=35, hidden_size=256, num_layers=1, num_classes=35):
        super().__init__()

        # LSTM layer
        self.lstm = nn.LSTM(
            input_size=input_size,
            hidden_size=hidden_size,
            num_layers=num_layers,
            batch_first=True,
        )

        # Final fully-connected classifier
        self.classifier = nn.Sequential(
            nn.Linear(hidden_size, 128),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(128, num_classes)
        )

    def forward(self, x):
        

        lstm_out, (h_n, c_n) = self.lstm(x)

        # Use the final hidden state
        h_last = h_n[-1]

        out = self.classifier(h_last)
        return out
