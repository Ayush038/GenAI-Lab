from pydantic import BaseModel
from typing import List


class ModelCategory(BaseModel):
    cost: str
    latency: str
    privacy: str
    customization: str
    deployment: str
    control: str
    vendor_lock_in: str
    best_for: List[str]


class ModelComparisonResponse(BaseModel):
    open_source: ModelCategory
    closed_source: ModelCategory
