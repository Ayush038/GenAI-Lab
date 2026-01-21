from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List, Dict
from .service import generate_with_metrics

router = APIRouter(prefix="/sampling")


class SamplingRequest(BaseModel):
    prompt: str
    temperature: float = Field(1.0, ge=0.1, le=2.0)
    top_k: int = Field(50, ge=0, le=1000)
    top_p: float = Field(0.9, ge=0.0, le=1.0)
    num_runs: int = Field(5, ge=1, le=10)


@router.post("/generate")
def sampling_generate(request: SamplingRequest):
    try:
        result = generate_with_metrics(
            prompt=request.prompt,
            temperature=request.temperature,
            top_k=request.top_k,
            top_p=request.top_p,
            num_runs=request.num_runs
        )

        return {
            "prompt": request.prompt,
            "temperature": request.temperature,
            "top_k": request.top_k,
            "top_p": request.top_p,
            **result
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
