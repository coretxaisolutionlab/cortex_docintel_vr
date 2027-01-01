from fastapi import APIRouter
from fastapi.responses import JSONResponse

from app.core.config import get_settings
from app.core.middleware import metrics
from app.db.session import check_db_connection
from app.schemas.common import HealthResponse, MetricsResponse, ReadinessResponse

router = APIRouter()


@router.get("/health", response_model=HealthResponse, tags=["Health"])
def health_check():
    settings = get_settings()
    return HealthResponse(
        status="healthy",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.environment,
    )


@router.get("/ready", response_model=ReadinessResponse, tags=["Health"])
def readiness_check():
    settings = get_settings()
    db_ok = check_db_connection()
    storage_ok = settings.upload_dir.exists() and settings.upload_dir.is_dir()
    ready = db_ok and storage_ok

    payload = ReadinessResponse(
        status="ready" if ready else "degraded",
        checks={
            "database": "ok" if db_ok else "unreachable",
            "storage": "ok" if storage_ok else "unavailable",
        },
    )
    if not ready:
        return JSONResponse(status_code=503, content=payload.model_dump())
    return payload


@router.get("/metrics", response_model=MetricsResponse, tags=["Health"])
def get_metrics():
    return MetricsResponse(**metrics.snapshot())
