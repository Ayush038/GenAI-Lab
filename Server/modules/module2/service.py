from transformers import AutoTokenizer, AutoModelForCausalLM, AutoModelForSeq2SeqLM

decoder_model_name = "distilgpt2"
encoder_decoder_model_name = "google/flan-t5-base"

decoder_tokenizer = AutoTokenizer.from_pretrained(decoder_model_name)
decoder_model = AutoModelForCausalLM.from_pretrained(decoder_model_name)

encoder_tokenizer = AutoTokenizer.from_pretrained(encoder_decoder_model_name)
encoder_model = AutoModelForSeq2SeqLM.from_pretrained(encoder_decoder_model_name)


def generate_decoder(prompt):
    inputs = decoder_tokenizer(prompt, return_tensors="pt")
    outputs = decoder_model.generate(
        **inputs,
        max_new_tokens=60,
        do_sample=True
    )
    return decoder_tokenizer.decode(outputs[0], skip_special_tokens=True)


def generate_encoder_decoder(prompt):
    inputs = encoder_tokenizer(prompt, return_tensors="pt")
    outputs = encoder_model.generate(
        **inputs,
        max_new_tokens=60
    )
    return encoder_tokenizer.decode(outputs[0], skip_special_tokens=True)