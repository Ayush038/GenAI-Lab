from fastapi import APIRouter
from .service import (
    generate_candidates,
    compute_rewards,
    regenerate_with_feedback
)
from .database import save_generation, save_feedback
from .schema import GenerateRequest, FeedbackRequest, RegenerateRequest

router = APIRouter(prefix="/rlhf", tags=["RLHF"])


@router.post("/generate")
def generate_rlhf(req: GenerateRequest):
    answers = generate_candidates(req.prompt)
    gen_id = save_generation(req.prompt, answers)

    return {
        "generation_id": gen_id,
        "answers": {
            "answer_1": answers[0],
            "answer_2": answers[1],
            "answer_3": answers[2]
        }
    }


@router.post("/feedback")
def submit_feedback(req: FeedbackRequest):
    rewards = compute_rewards(req.rankings)

    save_feedback({
        "generation_id": req.generation_id,
        "rank_1": req.rankings["answer_1"],
        "rank_2": req.rankings["answer_2"],
        "rank_3": req.rankings["answer_3"],
        "reward_1": rewards["answer_1"],
        "reward_2": rewards["answer_2"],
        "reward_3": rewards["answer_3"]
    })

    return {
        "status": "feedback recorded",
        "rewards": rewards
    }


@router.post("/regenerate")
def regenerate(req: RegenerateRequest):
    output = regenerate_with_feedback(
        prompt=req.prompt,
        preferred_answer=req.preferred_answer
    )

    return {
        "output": output
    }