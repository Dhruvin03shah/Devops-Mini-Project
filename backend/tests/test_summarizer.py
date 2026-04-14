from services.summarizer import summarize_text


def test_summarizer_limits_sentence_count():
    text = (
        "Hemoglobin levels remain steady. "
        "Patient complains of fatigue and dizziness. "
        "Recommend repeat CBC after two weeks. "
        "TSH within range. "
        "Continue Vitamin D3 supplementation."
    )

    summary = summarize_text(text, sentence_limit=3)

    assert summary.count(".") <= 3
    assert "fatigue" in summary

