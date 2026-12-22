
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.model import build_model
from app.routes import router, set_model

app = FastAPI(
    title="SENTINEL AI API",
    description="Defensive cybersecurity anomaly-detection demo API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://sentinel-ai-three-roan.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    set_model(build_model())


app.include_router(router, prefix="/api")


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "service": "SENTINEL AI",
        "mode": "synthetic-demo",
    }
