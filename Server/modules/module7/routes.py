from fastapi import APIRouter
from .schema import ModelComparisonResponse
from .service import get_model_comparison

router = APIRouter(prefix="/model-comparison", tags=["Model Comparison"])


@router.get("/", response_model=ModelComparisonResponse)
def model_comparison():
    return get_model_comparison()
