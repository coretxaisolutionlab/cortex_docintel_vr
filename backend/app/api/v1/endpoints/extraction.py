from fastapi import APIRouter, File, UploadFile

from app.schemas.extraction import ExtractionResponse
from app.services.document_parser import parse_document_bytes
from app.services.nlp_service import extract_structured_data
from app.services.storage import read_and_validate_upload

router = APIRouter()


@router.post("/extract", response_model=ExtractionResponse)
async def extract_from_file(file: UploadFile = File(...)):
    content, original_name, _ = await read_and_validate_upload(file)
    parsed = parse_document_bytes(content, original_name)
    extracted = extract_structured_data(parsed)

    return ExtractionResponse(
        filename=original_name,
        page_count=parsed.page_count,
        word_count=parsed.word_count,
        extracted_data=extracted,
    )
