"""Dependency-free lexical RAG; no paid embedding service."""
import json
import re
from pathlib import Path

def retrieve(question, limit=4):
    docs = json.loads(Path(__file__).with_name("ai_knowledge.json").read_text(encoding="utf-8"))
    extra = Path(__file__).with_name("ai_github.json")
    if extra.exists():
        docs.extend(json.loads(extra.read_text(encoding="utf-8")))
    terms = set(re.findall(r"\w+", question.casefold()))
    def score(doc):
        title = set(re.findall(r"\w+", doc["title"].casefold()))
        words = set(re.findall(r"\w+", doc["text"].casefold()))
        return 3 * len(terms & title) + len(terms & words)
    ranked = sorted(docs, key=score, reverse=True)
    # Small corpus: preserve all profile facts for broad or multilingual queries.
    if not ranked or score(ranked[0]) < 2 or not question.isascii():
        return docs[:12]
    return ranked[:limit]
