from fastapi import APIRouter, File, Query, UploadFile

from app.schemas.study import (
    FlashcardItem,
    FlashcardsResponse,
    KeyPointsResponse,
    QuizQuestion,
    QuizResponse,
)
from app.services.document_parser import parse_document_bytes
from app.services.nlp_service import (
    extract_key_points,
    generate_flashcards,
    generate_quiz,
)
from app.services.storage import read_and_validate_upload

router = APIRouter()


@router.post("/key-points", response_model=KeyPointsResponse)
async def create_key_points(
    file: UploadFile = File(...),
    limit: int = Query(default=8, ge=1, le=20),
):
    content, original_name, _ = await read_and_validate_upload(file)
    parsed = parse_document_bytes(content, original_name)
    points = extract_key_points(parsed.full_text, limit=limit)

    return KeyPointsResponse(
        filename=original_name,
        key_points=points,
        points=points,
        count=len(points),
    )


@router.post("/flashcards", response_model=FlashcardsResponse)
async def create_flashcards(
    file: UploadFile = File(...),
    limit: int = Query(default=8, ge=1, le=20),
):
    content, original_name, _ = await read_and_validate_upload(file)
    parsed = parse_document_bytes(content, original_name)
    cards = [FlashcardItem(**card) for card in generate_flashcards(parsed.full_text, limit=limit)]

    return FlashcardsResponse(
        filename=original_name,
        flashcards=cards,
        count=len(cards),
    )


@router.post("/quiz", response_model=QuizResponse)
async def create_quiz(
    file: UploadFile = File(...),
    limit: int = Query(default=5, ge=1, le=15),
):
    content, original_name, _ = await read_and_validate_upload(file)
    parsed = parse_document_bytes(content, original_name)
    questions = [QuizQuestion(**q) for q in generate_quiz(parsed.full_text, limit=limit)]

    return QuizResponse(
        filename=original_name,
        questions=questions,
        count=len(questions),
    )
