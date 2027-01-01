import logging
import threading
import time
import uuid
from collections import defaultdict, deque
from typing import Deque, Dict

from fastapi import Request, Response
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

logger = logging.getLogger("docintel.middleware")


class MetricsRegistry:
    """Thread-safe in-process metrics collector for health/load-balancer monitoring."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self.started_at = time.time()
        self.total_requests = 0
        self.total_errors = 0
        self.active_requests = 0
        self.status_counts: Dict[str, int] = defaultdict(int)

    def on_start(self) -> None:
        with self._lock:
            self.total_requests += 1
            self.active_requests += 1

    def on_end(self, status_code: int) -> None:
        with self._lock:
            self.active_requests = max(0, self.active_requests - 1)
            self.status_counts[str(status_code)] += 1
            if status_code >= 500:
                self.total_errors += 1

    def snapshot(self) -> dict:
        with self._lock:
            return {
                "uptime_seconds": round(time.time() - self.started_at, 2),
                "total_requests": self.total_requests,
                "active_requests": self.active_requests,
                "total_errors": self.total_errors,
                "status_counts": dict(self.status_counts),
            }


metrics = MetricsRegistry()


class RequestContextMiddleware(BaseHTTPMiddleware):
    """Adds X-Request-ID, X-Process-Time-Ms, security headers, and records metrics."""

    async def dispatch(self, request: Request, call_next) -> Response:
        request_id = request.headers.get("X-Request-ID") or str(uuid.uuid4())
        request.state.request_id = request_id
        start = time.perf_counter()
        metrics.on_start()

        try:
            response = await call_next(request)
        except Exception:
            metrics.on_end(500)
            logger.exception("Unhandled error [%s] %s %s", request_id, request.method, request.url.path)
            raise

        duration_ms = round((time.perf_counter() - start) * 1000, 2)
        metrics.on_end(response.status_code)

        response.headers["X-Request-ID"] = request_id
        response.headers["X-Process-Time-Ms"] = str(duration_ms)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"

        logger.info(
            "[%s] %s %s -> %s (%.2f ms)",
            request_id,
            request.method,
            request.url.path,
            response.status_code,
            duration_ms,
        )
        return response


class RateLimitMiddleware(BaseHTTPMiddleware):
    """Lightweight sliding-window rate limiter per client IP.

    Note: For multi-instance deployments, enforce shared rate limits in Nginx/Redis.
    """

    def __init__(self, app, max_requests: int = 60, window_seconds: int = 60):
        super().__init__(app)
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits: Dict[str, Deque[float]] = defaultdict(deque)
        self._lock = threading.Lock()

    async def dispatch(self, request: Request, call_next) -> Response:
        if request.url.path in ("/health", "/api/v1/health", "/api/v1/ready", "/api/v1/metrics"):
            return await call_next(request)

        forwarded = request.headers.get("X-Forwarded-For")
        client_ip = (
            forwarded.split(",")[0].strip()
            if forwarded
            else (request.client.host if request.client else "unknown")
        )
        now = time.time()
        cutoff = now - self.window_seconds

        with self._lock:
            bucket = self._hits[client_ip]
            while bucket and bucket[0] < cutoff:
                bucket.popleft()
            if len(bucket) >= self.max_requests:
                return JSONResponse(
                    status_code=429,
                    content={
                        "detail": "Rate limit exceeded. Please retry shortly.",
                        "error": "rate_limit_exceeded",
                    },
                    headers={"Retry-After": str(self.window_seconds)},
                )
            bucket.append(now)

        return await call_next(request)
