from typing import List

from pydantic import BaseModel


class ComparisonResponse(BaseModel):
    first_filename: str
    second_filename: str
    similarity_score: float
    word_count_doc1: int
    word_count_doc2: int
    added_lines: List[str]
    removed_lines: List[str]
    common_keywords: List[str]
    comparison: str
    engine: str = "local-nlp"
