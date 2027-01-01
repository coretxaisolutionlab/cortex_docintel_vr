from fastapi import APIRouter, Depends, File, HTTPException, Query, UploadFile
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.document import Document
from app.schemas.summary import SummaryRequest, SummaryResponse
from app.services.document_parser import parse_document_bytes
from app.services.nlp_service import summarize_text
from app.services.storage import read_and_validate_upload

router = APIRouter()


@router.post("/summarize", response_model=SummaryResponse)
async def summarize_uploaded_file(
    file: UploadFile = File(...),
    max_sentences: int = Query(default=5, ge=1, le=20),
):
    content, original_name, _ = await read_and_validate_upload(file)
    parsed = parse_document_bytes(content, original_name)
    summary, key_points = summarize_text(parsed.full_text, max_sentences=max_sentences)

    return SummaryResponse(
        filename=original_name,
        summary=summary,
        key_points=key_points,
        word_count=parsed.word_count,
        page_count=parsed.page_count,
    )


@router.post("", response_model=SummaryResponse)
def summarize_saved_document(payload: SummaryRequest, db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == payload.document_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found.")

    summary, key_points = summarize_text(
        doc.extracted_text or "",
        max_sentences=payload.max_sentences,
    )
    return SummaryResponse(
        document_id=doc.id,
        filename=doc.original_filename,
        summary=summary,
        key_points=key_points,
        word_count=doc.word_count,
        page_count=doc.page_count,
    )
