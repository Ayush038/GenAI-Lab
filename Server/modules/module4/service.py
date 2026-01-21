import torch
import numpy as np
from transformers import AutoTokenizer, AutoModelForCausalLM
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
from collections import Counter
from typing import List, Dict

MODEL_NAME = "distilgpt2"

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)
model.eval()

embedding_model = SentenceTransformer("all-MiniLM-L6-v2")


def lexical_diversity(text: str) -> float:
    tokens = text.split()
    if not tokens:
        return 0.0
    return len(set(tokens)) / len(tokens)


def repetition_score(text: str) -> float:
    tokens = text.split()
    if not tokens:
        return 0.0
    counts = Counter(tokens)
    repeated = sum(c for c in counts.values() if c > 1)
    return repeated / len(tokens)


def pairwise_similarity(texts: List[str]) -> float:
    if len(texts) < 2:
        return 1.0
    embeddings = embedding_model.encode(texts)
    sim_matrix = cosine_similarity(embeddings)
    upper = sim_matrix[np.triu_indices(len(texts), k=1)]
    return float(np.mean(upper))


def generate_with_metrics(
    prompt: str,
    temperature: float,
    top_k: int,
    top_p: float,
    num_runs: int = 5,
    max_new_tokens: int = 100
) -> Dict:

    inputs = tokenizer(prompt, return_tensors="pt")
    outputs = []
    metrics = []

    for _ in range(num_runs):
        with torch.no_grad():
            generated = model.generate(
                **inputs,
                max_new_tokens=max_new_tokens,
                do_sample=True,
                temperature=temperature,
                top_k=top_k,
                top_p=top_p,
                pad_token_id=tokenizer.eos_token_id
            )

        text = tokenizer.decode(generated[0], skip_special_tokens=True)
        outputs.append(text)

        metrics.append({
            "length": len(text.split()),
            "lexical_diversity": lexical_diversity(text),
            "repetition_score": repetition_score(text)
        })

    diversity_score = pairwise_similarity(outputs)

    return {
        "outputs": outputs,
        "per_output_metrics": metrics,
        "aggregate_metrics": {
            "avg_length": float(np.mean([m["length"] for m in metrics])),
            "avg_lexical_diversity": float(np.mean([m["lexical_diversity"] for m in metrics])),
            "avg_repetition_score": float(np.mean([m["repetition_score"] for m in metrics])),
            "pairwise_similarity": diversity_score
        }
    }
