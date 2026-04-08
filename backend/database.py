from sqlmodel import SQLModel, Field, create_engine, Session
from datetime import datetime

DATABASE_URL = "sqlite:///prediction_logs.db"

engine = create_engine(DATABASE_URL, echo=True)


class PredictionLog(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    label: str
    confidence: float
    timestamp: datetime = Field(default_factory=datetime.utcnow)


def init_db():
    SQLModel.metadata.create_all(engine)


def get_session():
    return Session(engine)
