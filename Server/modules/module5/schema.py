from pydantic import BaseModel


class GenerateRequest(BaseModel):
    prompt: str


class FeedbackRequest(BaseModel):
    generation_id: int
    rankings: dict


class RegenerateRequest(BaseModel):
    prompt: str
    preferred_answer: str