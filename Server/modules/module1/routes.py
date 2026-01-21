from fastapi import APIRouter
from .services import get_architectures

router = APIRouter()

@router.get("/architectures")
def fetch_architectures():
    return get_architectures()