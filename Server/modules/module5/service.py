import torch
from transformers import AutoTokenizer, AutoModelForCausalLM

MODEL_NAME = "distilgpt2"

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)
model.eval()


def generate_candidates(prompt: str):
    inputs = tokenizer(prompt, return_tensors="pt")
    outputs = []

    for _ in range(3):
        with torch.no_grad():
            out = model.generate(
                **inputs,
                do_sample=True,
                temperature=1.2,
                top_p=0.9,
                max_new_tokens=120,
                pad_token_id=tokenizer.eos_token_id
            )
        text = tokenizer.decode(out[0], skip_special_tokens=True)
        outputs.append(text)

    return outputs


def compute_rewards(ranks):
    """
    Rank 1 = best → highest reward
    Rank 3 = worst → lowest reward
    """
    rewards = {}
    for answer_id, rank in ranks.items():
        rewards[answer_id] = 1.0 / rank
    return rewards


def apply_prompt_bias(prompt: str, preferred_answer: str):
    """
    Simulate RLHF by conditioning the prompt on
    the user's preferred response style.
    """
    return f"""
The user preferred the following style and quality of response:
\"\"\"
{preferred_answer}
\"\"\"

Now answer the following prompt in a similar style:
{prompt}
""".strip()


def regenerate_with_feedback(prompt: str, preferred_answer: str):
    biased_prompt = apply_prompt_bias(prompt, preferred_answer)

    inputs = tokenizer(biased_prompt, return_tensors="pt")

    with torch.no_grad():
        out = model.generate(
            **inputs,
            do_sample=True,
            temperature=1.1,
            top_p=.5,
            max_new_tokens=150,
            pad_token_id=tokenizer.eos_token_id
        )

    return tokenizer.decode(out[0], skip_special_tokens=True)
