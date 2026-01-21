from fastapi import APIRouter, HTTPException
from .schema import (
    TuningStrategiesResponse,
    PromptTuningRequest,
    PromptTuningResponse
)
from .service import get_tuning_strategies, apply_prompt_tuning

router = APIRouter(prefix="/tuning", tags=["Tuning"])



@router.get("/strategies", response_model=TuningStrategiesResponse)
def tuning_strategies():
    return get_tuning_strategies()



@router.post("/prompt", response_model=PromptTuningResponse)
def prompt_tuning(request: PromptTuningRequest):
    if "{input}" not in request.template:
        raise HTTPException(
            status_code=400,
            detail="Template must contain {input} placeholder"
        )

    return apply_prompt_tuning(
        template=request.template,
        user_input=request.input
    )