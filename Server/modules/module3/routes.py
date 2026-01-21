from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from .service import analyze_context

router = APIRouter(prefix="/context")


class ContextRequest(BaseModel):
    model: str
    text: str
    strategy: str = "head"


@router.post("/analyze")
def analyze_context_route(request: ContextRequest):
    try:
        return analyze_context(
            model=request.model,
            text=request.text,
            strategy=request.strategy
        )
    except KeyError:
        raise HTTPException(status_code=400, detail="Unsupported model")
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
