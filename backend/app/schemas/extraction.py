from typing import Any, Dict

from pydantic import BaseModel


class ExtractionResponse(BaseModel):
    filename: str
    page_count: int
    word_count: int
    extracted_data: Dict[str, Any]
    engine: str = "local-nlp"
