from pydantic import BaseModel
from typing import List


# ---------- Decision Dashboard ----------

class TuningMethod(BaseModel):
    cost: str
    speed: str
    risk: str
    description: str
    best_for: List[str]
    avoid_when: List[str]


class TuningStrategiesResponse(BaseModel):
    prompt_tuning: TuningMethod
    lora: TuningMethod
    fine_tuning: TuningMethod


# ---------- Prompt Tuning Playground ----------

class PromptTuningRequest(BaseModel):
    template: str
    input: str


class PromptTuningResponse(BaseModel):
    final_prompt: str
    model_output: str
