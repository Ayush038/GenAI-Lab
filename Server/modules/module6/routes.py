from fastapi import APIRouter, HTTPException
from .schema import EvaluationRequest
from .service import evaluate_texts

router = APIRouter(prefix="/evaluate")


@router.post("/", response_model=dict)
def evaluate_route(request: EvaluationRequest):
    try:
        return evaluate_texts(
            reference=request.reference,
            hypothesis=request.hypothesis
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
