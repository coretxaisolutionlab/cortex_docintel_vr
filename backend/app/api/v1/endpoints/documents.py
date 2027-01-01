from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.document import Document
from app.schemas.document import DocumentDeleteResponse, DocumentListOut, DocumentOut
from app.services.document_parser import parse_document_bytes
from app.services.storage import delete_upload, read_and_validate_upload, save_upload

router = APIRouter()


@router.post("/upload", response_model=DocumentOut, status_code=201)
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)):
    content, original_name, file_hash = await read_and_validate_upload(file)
    parsed = parse_document_bytes(content, original_name)
    doc_id, saved_filename = save_upload(content, original_name)

    record = Document(
        id=doc_id,
        original_filename=original_name,
        saved_filename=saved_filename,
        content_type=file.content_type or "application/octet-stream",
        file_hash=file_hash,
        file_size_bytes=len(content),
        page_count=parsed.page_count,
        word_count=parsed.word_count,
        extracted_text=parsed.full_text,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


@router.get("", response_model=DocumentListOut)
def list_documents(db: Session = Depends(get_db)):
    docs = db.query(Document).order_by(Document.created_at.desc()).all()
    return DocumentListOut(total=len(docs), documents=docs)


@router.get("/{document_id}", response_model=DocumentOut)
def get_document(document_id: str, db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found.")
    return doc


@router.delete("/{document_id}", response_model=DocumentDeleteResponse)
def delete_document(document_id: str, db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found.")
    delete_upload(doc.saved_filename)
    db.delete(doc)
    db.commit()
    return DocumentDeleteResponse(deleted=True, document_id=document_id)
