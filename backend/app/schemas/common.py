from typing import Any, Dict

from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    environment: str


class ReadinessResponse(BaseModel):
    status: str
    checks: Dict[str, Any]


class MetricsResponse(BaseModel):
    uptime_seconds: float
    total_requests: int
    active_requests: int
    total_errors: int
    status_counts: Dict[str, int]
