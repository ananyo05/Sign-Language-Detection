from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from backend.database import init_db, get_session, PredictionLog
from backend.yolov8_lstm.inference import InferencePipeline
from datetime import datetime

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


init_db()


pipeline = InferencePipeline()


@app.get("/")
def root():
    return {"message": "FastAPI backend running"}


@app.get("/logs")
def get_logs():
    session = get_session()
    logs = session.query(PredictionLog).all()
    return logs


@app.websocket("/ws")
async def websocket_prediction(websocket: WebSocket):
    await websocket.accept()
    print("connection open")

    while True:
        try:
            frame_bytes = await websocket.receive_bytes()
        except Exception:
            break

        result = pipeline.process_frame(frame_bytes)

        if result["status"] == "ok":
            # save to DB
            session = get_session()
            log = PredictionLog(
                label=result["label"],
                confidence=result["confidence"],
                timestamp=datetime.utcnow()
            )
            session.add(log)
            session.commit()

        await websocket.send_json(result)

    print("connection closed")
