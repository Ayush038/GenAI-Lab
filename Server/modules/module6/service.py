from nltk.translate.bleu_score import sentence_bleu, SmoothingFunction
from rouge_score import rouge_scorer
from sentence_transformers import SentenceTransformer, util


_embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

def compute_bleu(reference: str, hypothesis: str) -> float:
    ref_tokens = reference.split()
    hyp_tokens = hypothesis.split()

    smoothing = SmoothingFunction().method1

    return sentence_bleu(
        [ref_tokens],
        hyp_tokens,
        smoothing_function=smoothing
    )


def compute_rouge_l(reference: str, hypothesis: str) -> float:
    scorer = rouge_scorer.RougeScorer(["rougeL"], use_stemmer=True)
    scores = scorer.score(reference, hypothesis)
    return scores["rougeL"].fmeasure

def compute_semantic_similarity(reference: str, hypothesis: str) -> float:
    ref_emb = _embedding_model.encode(reference, convert_to_tensor=True)
    hyp_emb = _embedding_model.encode(hypothesis, convert_to_tensor=True)

    similarity = util.cos_sim(ref_emb, hyp_emb)
    return float(similarity.item())

def compute_repetition_score(text: str, n: int = 3) -> float:
    tokens = text.split()

    if len(tokens) < n:
        return 0.0

    ngrams = [
        tuple(tokens[i:i+n])
        for i in range(len(tokens) - n + 1)
    ]

    unique_ngrams = set(ngrams)
    repetition_ratio = 1 - (len(unique_ngrams) / len(ngrams))

    return repetition_ratio

def evaluate_texts(reference: str, hypothesis: str):
    if not reference.strip():
        raise ValueError("Reference text cannot be empty")

    if not hypothesis.strip():
        raise ValueError("Hypothesis text cannot be empty")

    return {
        "bleu": compute_bleu(reference, hypothesis),
        "rouge_l": compute_rouge_l(reference, hypothesis),
        "semantic_similarity": compute_semantic_similarity(reference, hypothesis),
        "repetition_score": compute_repetition_score(hypothesis)
    }