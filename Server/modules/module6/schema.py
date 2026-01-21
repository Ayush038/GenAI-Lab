from pydantic import BaseModel


class EvaluationRequest(BaseModel):
    reference: str
    hypothesis: str


class EvaluationResponse(BaseModel):
    bleu: float
    rouge_l: float
    semantic_similarity: float
    repetition_score: float