from datetime import datetime
from typing import List

from pydantic import BaseModel, ConfigDict


class DocumentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    original_filename: str
    content_type: str
    file_hash: str
    file_size_bytes: int
    page_count: int
    word_count: int
    created_at: datetime


class DocumentListOut(BaseModel):
    total: int
    documents: List[DocumentOut]


class DocumentDeleteResponse(BaseModel):
    deleted: bool
    document_id: str
