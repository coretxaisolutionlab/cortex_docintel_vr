from fastapi import APIRouter, File, UploadFile

from app.schemas.comparison import ComparisonResponse
from app.services.document_parser import parse_document_bytes
from app.services.nlp_service import compare_documents
from app.services.storage import read_and_validate_upload

router = APIRouter()


@router.post("/compare", response_model=ComparisonResponse)
async def compare_two_files(
    file1: UploadFile = File(...),
    file2: UploadFile = File(...),
):
    content1, name1, _ = await read_and_validate_upload(file1)
    content2, name2, _ = await read_and_validate_upload(file2)

    doc1 = parse_document_bytes(content1, name1)
    doc2 = parse_document_bytes(content2, name2)

    result = compare_documents(doc1, doc2)
    return ComparisonResponse(**result)
