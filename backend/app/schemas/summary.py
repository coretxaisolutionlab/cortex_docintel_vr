from typing import List, Optional

from pydantic import BaseModel, Field


class SummaryRequest(BaseModel):
    document_id: str = Field(..., min_length=1)
    max_sentences: int = Field(default=5, ge=1, le=20)


class SummaryResponse(BaseModel):
    document_id: Optional[str] = None
    filename: Optional[str] = None
    summary: str
    key_points: List[str]
    word_count: int = 0
    page_count: int = 0
    engine: str = "local-nlp"
