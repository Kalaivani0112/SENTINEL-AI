from fastapi import APIRouter
from app.schemas import FlowInput
from app.data import dashboard_payload
from app.model import analyze_flow

router = APIRouter()
_model = None

def set_model(model):
    global _model
    _model = model

@router.get("/dashboard")
def dashboard():
    return dashboard_payload()

@router.post("/analyze")
def analyze(payload: FlowInput):
    if _model is None:
        from fastapi import HTTPException
        raise HTTPException(status_code=503, detail="Detection model is not ready")
    result = analyze_flow(_model, payload.model_dump())
    return {"input": payload.model_dump(), "result": result}
