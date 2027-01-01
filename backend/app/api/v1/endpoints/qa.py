from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.document import Document
from app.schemas.qa import QuestionRequest, QuestionResponse
from app.services.document_parser import parse_document_bytes
from app.services.nlp_service import answer_question
from app.services.storage import read_and_validate_upload

router = APIRouter()


@router.post("/ask", response_model=QuestionResponse)
def ask_saved_document(payload: QuestionRequest, db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == payload.document_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found.")

    text = doc.extracted_text or ""
    pages = [p.strip() for p in text.split("\n\n") if p.strip()]
    answer, page, snippet = answer_question(pages, text, payload.question)

    return QuestionResponse(
        document_id=doc.id,
        question=payload.question,
        answer=answer,
        source_page=page,
        relevant_text=snippet,
    )


@router.post("/ask-file", response_model=QuestionResponse)
async def ask_uploaded_file(
    file: UploadFile = File(...),
    question: str = Form(..., min_length=1, max_length=2000),
):
    content, original_name, _ = await read_and_validate_upload(file)
    parsed = parse_document_bytes(content, original_name)
    answer, page, snippet = answer_question(parsed.pages, parsed.full_text, question)

    return QuestionResponse(
        document_id=original_name,
        question=question,
        answer=answer,
        source_page=page,
        relevant_text=snippet,
    )
