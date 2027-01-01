from typing import Optional

from pydantic import BaseModel, Field


class QuestionRequest(BaseModel):
    document_id: str = Field(..., min_length=1)
    question: str = Field(..., min_length=1, max_length=2000)


class QuestionResponse(BaseModel):
    document_id: str
    question: str
    answer: str
    source_page: Optional[int] = None
    relevant_text: Optional[str] = None
    engine: str = "local-nlp"
