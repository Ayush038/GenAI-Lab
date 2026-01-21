from transformers import pipeline

_generator = pipeline("text-generation", model="distilgpt2")


def get_tuning_strategies():
    return {
        "prompt_tuning": {
            "cost": "Free",
            "speed": "Instant",
            "risk": "None",
            "description": "Modify behavior by changing the prompt without touching model weights.",
            "best_for": [
                "Most applications",
                "Rapid prototyping",
                "Production systems",
                "User-controlled behavior"
            ],
            "avoid_when": [
                "Model lacks domain knowledge",
                "Strict structured output required"
            ]
        },
        "lora": {
            "cost": "Low",
            "speed": "Minutes to hours",
            "risk": "Low",
            "description": "Train small adapter layers while freezing the base model.",
            "best_for": [
                "Domain adaptation",
                "Internal tools",
                "Style learning",
                "Light personalization"
            ],
            "avoid_when": [
                "Very small datasets",
                "Rapidly changing requirements"
            ]
        },
        "fine_tuning": {
            "cost": "Very high",
            "speed": "Hours to days",
            "risk": "High",
            "description": "Update full model weights using large labeled datasets.",
            "best_for": [
                "Research",
                "Foundation model builders",
                "Massive proprietary datasets"
            ],
            "avoid_when": [
                "Startups",
                "Limited data",
                "High iteration environments",
                "Unknown task requirements"
            ]
        }
    }


def apply_prompt_tuning(template: str, user_input: str):
    final_prompt = template.replace("{input}", user_input)

    result = _generator(
        final_prompt,
        max_length=120,
        do_sample=True,
        temperature=0.7
    )

    return {
        "final_prompt": final_prompt,
        "model_output": result[0]["generated_text"]
    }