from fastapi import APIRouter

from app.api.v1.endpoints import (
    comparison,
    documents,
    extraction,
    health,
    qa,
    study,
    summary,
)

api_router = APIRouter()

# Health, readiness, and load-balancer metrics
api_router.include_router(health.router)

# Core document & AI tool routers (matching frontend/lib/api.ts)
api_router.include_router(documents.router, prefix="/documents", tags=["Documents"])
api_router.include_router(qa.router, prefix="/qa", tags=["Q&A"])
api_router.include_router(summary.router, prefix="/summary", tags=["Summarization"])
api_router.include_router(extraction.router, prefix="/extraction", tags=["Extraction"])
api_router.include_router(comparison.router, prefix="/comparison", tags=["Comparison"])

# Study tools mounted directly at /api/v1/key-points, /flashcards, /quiz
api_router.include_router(study.router, tags=["Study Tools"])
