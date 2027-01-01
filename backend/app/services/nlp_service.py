import difflib
import re
from collections import Counter
from typing import Any, Dict, List, Tuple

from app.services.document_parser import ParsedDocument

STOPWORDS = {
    "a", "an", "the", "and", "or", "but", "if", "then", "else", "when", "at", "by", "for",
    "with", "about", "against", "between", "into", "through", "during", "before", "after",
    "above", "below", "to", "from", "up", "down", "in", "out", "on", "off", "over", "under",
    "again", "further", "once", "here", "there", "where", "why", "how", "all", "any", "both",
    "each", "few", "more", "most", "other", "some", "such", "no", "nor", "not", "only", "own",
    "same", "so", "than", "too", "very", "can", "will", "just", "should", "now", "is", "am",
    "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did",
    "this", "that", "these", "those", "of", "as", "it", "its", "they", "them", "their", "we",
    "our", "you", "your", "he", "him", "his", "she", "her", "which", "who", "whom", "what",
}

EMAIL_RE = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
URL_RE = re.compile(r"https?://[^\s<>\"')]+")
PHONE_RE = re.compile(r"\+?\d[\d\s\-()]{7,}\d")
DATE_RE = re.compile(
    r"\b(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}-\d{2}-\d{2}|"
    r"(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4})\b",
    re.IGNORECASE,
)
CURRENCY_RE = re.compile(r"(?:USD|INR|EUR|GBP|\$|₹|€|£)\s?\d[\d,]*(?:\.\d{1,2})?")


def _tokenize(text: str) -> List[str]:
    words = re.findall(r"[A-Za-z][A-Za-z0-9'-]{2,}", text.lower())
    return [w for w in words if w not in STOPWORDS]


def _split_sentences(text: str) -> List[str]:
    raw = re.split(r"(?<=[.!?])\s+|\n+", text)
    return [s.strip() for s in raw if len(s.strip().split()) >= 5]


def _top_keywords(text: str, limit: int = 12) -> List[str]:
    counts = Counter(_tokenize(text))
    return [word for word, _ in counts.most_common(limit)]


def _score_sentences(sentences: List[str], freqs: Counter) -> List[Tuple[int, float, str]]:
    scored: List[Tuple[int, float, str]] = []
    for idx, sentence in enumerate(sentences):
        tokens = _tokenize(sentence)
        if not tokens:
            continue
        score = sum(freqs[t] for t in tokens) / (len(tokens) ** 0.5)
        scored.append((idx, score, sentence))
    return scored


def summarize_text(text: str, max_sentences: int = 5) -> Tuple[str, List[str]]:
    sentences = _split_sentences(text)
    if not sentences:
        snippet = text.strip()[:500]
        return (snippet or "No extractable text found in this document."), []

    freqs = Counter(_tokenize(text))
    scored = _score_sentences(sentences, freqs)
    top_scored = sorted(scored, key=lambda x: x[1], reverse=True)[:max_sentences]
    ordered = sorted(top_scored, key=lambda x: x[0])

    summary = " ".join(s for _, _, s in ordered)
    key_points = [s for _, _, s in ordered]
    return summary, key_points


def extract_key_points(text: str, limit: int = 8) -> List[str]:
    _, points = summarize_text(text, max_sentences=limit)
    if points:
        return points
    return [line.strip() for line in text.splitlines() if line.strip()][:limit]


def answer_question(pages: List[str], full_text: str, question: str) -> Tuple[str, int | None, str | None]:
    q_tokens = set(_tokenize(question))
    search_pages = pages if pages else ([full_text] if full_text else [])

    best_score = 0.0
    best_page = None
    best_sentence = None

    for page_idx, page_text in enumerate(search_pages, start=1):
        for sentence in _split_sentences(page_text):
            s_tokens = set(_tokenize(sentence))
            if not s_tokens:
                continue
            overlap = len(q_tokens & s_tokens)
            if overlap == 0:
                continue
            score = overlap / max(1, len(q_tokens))
            if score > best_score:
                best_score = score
                best_page = page_idx
                best_sentence = sentence

    if best_sentence:
        return best_sentence, best_page, best_sentence

    summary, _ = summarize_text(full_text, max_sentences=2)
    return (
        f"No exact sentence matched your question. Relevant overview: {summary}",
        1 if search_pages else None,
        None,
    )


def extract_structured_data(doc: ParsedDocument) -> Dict[str, Any]:
    text = doc.full_text
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    headings = [line for line in lines if 3 <= len(line) <= 80 and (line.isupper() or line.endswith(":"))][:15]

    return {
        "emails": sorted(set(EMAIL_RE.findall(text))),
        "urls": sorted(set(URL_RE.findall(text))),
        "phone_numbers": sorted(set(p.strip() for p in PHONE_RE.findall(text)))[:20],
        "dates": sorted(set(DATE_RE.findall(text)))[:25],
        "currency_amounts": sorted(set(CURRENCY_RE.findall(text)))[:25],
        "top_keywords": _top_keywords(text, limit=15),
        "headings": headings,
        "statistics": {
            "page_count": doc.page_count,
            "word_count": doc.word_count,
            "character_count": len(text),
            "line_count": len(lines),
        },
    }


def compare_documents(doc1: ParsedDocument, doc2: ParsedDocument) -> Dict[str, Any]:
    lines1 = [line.strip() for line in doc1.full_text.splitlines() if line.strip()]
    lines2 = [line.strip() for line in doc2.full_text.splitlines() if line.strip()]

    ratio = difflib.SequenceMatcher(None, doc1.full_text, doc2.full_text).ratio()
    similarity_pct = round(ratio * 100, 2)

    set1 = set(lines1)
    set2 = set(lines2)
    added = [line for line in lines2 if line not in set1][:25]
    removed = [line for line in lines1 if line not in set2][:25]

    kw1 = set(_top_keywords(doc1.full_text, limit=25))
    kw2 = set(_top_keywords(doc2.full_text, limit=25))
    common_kw = sorted(kw1 & kw2)[:15]

    word_diff = doc2.word_count - doc1.word_count
    diff_label = f"+{word_diff}" if word_diff >= 0 else str(word_diff)

    summary = (
        f"Similarity between '{doc1.filename}' and '{doc2.filename}' is {similarity_pct}%.\n"
        f"Word count: {doc1.word_count} vs {doc2.word_count} ({diff_label} words).\n"
        f"Added lines: {len(added)} | Removed lines: {len(removed)}."
    )
    if common_kw:
        summary += f"\nShared key topics: {', '.join(common_kw[:10])}."

    return {
        "first_filename": doc1.filename,
        "second_filename": doc2.filename,
        "similarity_score": similarity_pct,
        "word_count_doc1": doc1.word_count,
        "word_count_doc2": doc2.word_count,
        "added_lines": added,
        "removed_lines": removed,
        "common_keywords": common_kw,
        "comparison": summary,
    }


def generate_flashcards(text: str, limit: int = 8) -> List[Dict[str, str]]:
    points = extract_key_points(text, limit=limit)
    keywords = _top_keywords(text, limit=limit)
    cards: List[Dict[str, str]] = []

    for idx, point in enumerate(points):
        topic = keywords[idx] if idx < len(keywords) else f"Concept {idx + 1}"
        cards.append(
            {
                "question": f"What does the document state about '{topic}'?",
                "answer": point,
            }
        )
    return cards


def generate_quiz(text: str, limit: int = 5) -> List[Dict[str, Any]]:
    sentences = _split_sentences(text)
    keywords = _top_keywords(text, limit=max(limit * 3, 12))
    questions: List[Dict[str, Any]] = []

    for sentence in sentences:
        if len(questions) >= limit:
            break
        match = next(
            (kw for kw in keywords if re.search(rf"\b{re.escape(kw)}\b", sentence, re.IGNORECASE)),
            None,
        )
        if not match:
            continue

        distractors = [kw for kw in keywords if kw.lower() != match.lower()][:3]
        if len(distractors) < 3:
            distractors.extend(["None of the above", "Not mentioned", "All of the above"])
            distractors = distractors[:3]

        prompt = re.sub(rf"\b{re.escape(match)}\b", "________", sentence, count=1, flags=re.IGNORECASE)
        options = sorted([match, *distractors])

        questions.append(
            {
                "question": f"Fill in the blank based on the document: {prompt}",
                "options": options,
                "answer": match,
                "explanation": sentence,
            }
        )

    return questions
