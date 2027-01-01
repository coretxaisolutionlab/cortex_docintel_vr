from typing import List

from pydantic import BaseModel


class KeyPointsResponse(BaseModel):
    filename: str
    key_points: List[str]
    points: List[str]
    count: int
    engine: str = "local-nlp"


class FlashcardItem(BaseModel):
    question: str
    answer: str


class FlashcardsResponse(BaseModel):
    filename: str
    flashcards: List[FlashcardItem]
    count: int
    engine: str = "local-nlp"


class QuizQuestion(BaseModel):
    question: str
    options: List[str]
    answer: str
    explanation: str


class QuizResponse(BaseModel):
    filename: str
    questions: List[QuizQuestion]
    count: int
    engine: str = "local-nlp"
