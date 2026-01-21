from fastapi import APIRouter
from .service import generate_decoder, generate_encoder_decoder

router = APIRouter(prefix="/playground")

@router.post("/compare")
def compare_models(data: dict):
    prompt = data["prompt"]
    task = data["task"]

    full_prompt = f"{task}: {prompt}"

    decoder_output = generate_decoder(full_prompt)
    encoder_output = generate_encoder_decoder(full_prompt)

    return {
        "decoder_only": decoder_output,
        "encoder_decoder": encoder_output
    }
