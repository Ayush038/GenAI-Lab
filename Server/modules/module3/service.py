from transformers import AutoTokenizer

TOKENIZERS = {
    "mistral": "mistralai/Mistral-7B-v0.1",
    "flan-t5": "google/flan-t5-base",
    "long-t5": "google/long-t5-tglobal-base",
    "distilgpt2": "distilgpt2"
}

MODEL_CONTEXT_LIMITS = {
    "mistral": 8192,
    "flan-t5": 512,
    "long-t5": 16384,
    "distilgpt2": 1024
}

_tokenizer_cache = {}


def get_tokenizer(model_name: str):
    if model_name not in _tokenizer_cache:
        tokenizer_name = TOKENIZERS[model_name]
        _tokenizer_cache[model_name] = AutoTokenizer.from_pretrained(
            tokenizer_name,
            use_fast=True
        )
    return _tokenizer_cache[model_name]


def analyze_context(
    model: str,
    text: str,
    strategy: str = "head"
):
    tokenizer = get_tokenizer(model)
    tokens = tokenizer.encode(text, add_special_tokens=False)

    token_count = len(tokens)
    context_limit = MODEL_CONTEXT_LIMITS[model]

    truncated = token_count > context_limit
    overflow_tokens = max(0, token_count - context_limit)

    kept_tokens = tokens
    dropped_tokens = []

    if truncated:
        if strategy == "head":
            kept_tokens = tokens[-context_limit:]
            dropped_tokens = tokens[:-context_limit]

        elif strategy == "tail":
            kept_tokens = tokens[:context_limit]
            dropped_tokens = tokens[context_limit:]

        elif strategy == "sliding":
            kept_tokens = tokens[-context_limit:]
            dropped_tokens = tokens[:-context_limit]

        else:
            raise ValueError("Invalid truncation strategy")

    kept_text = tokenizer.decode(kept_tokens)
    dropped_text = tokenizer.decode(dropped_tokens)

    return {
        "model": model,
        "token_count": token_count,
        "context_limit": context_limit,
        "overflow_tokens": overflow_tokens,
        "truncated": truncated,
        "strategy": strategy,
        "kept_text": kept_text,
        "dropped_text": dropped_text
    }
