import re
from collections import Counter


SENTENCE_SPLIT_REGEX = re.compile(r"(?<=[.!?])\s+")
WORD_REGEX = re.compile(r"\b[a-zA-Z]+\b")


def summarize_text(text: str, sentence_limit: int = 4) -> str:
    """Generate a frequency-based summary."""
    sentences = [s.strip() for s in SENTENCE_SPLIT_REGEX.split(text) if s.strip()]
    if not sentences:
        return ""

    words = WORD_REGEX.findall(text.lower())
    word_freq = Counter(words)

    scores: dict[str, int] = {}
    for sentence in sentences:
        score = 0
        for word in WORD_REGEX.findall(sentence.lower()):
            score += word_freq.get(word, 0)
        scores[sentence] = score

    ranked_sentences = sorted(sentences, key=lambda s: scores[s], reverse=True)
    summary = ranked_sentences[:sentence_limit]
    return " ".join(summary)

