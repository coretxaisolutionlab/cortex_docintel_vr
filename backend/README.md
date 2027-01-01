# DocIntel AI — FastAPI Backend

Production-ready FastAPI backend with structured layers, real PDF/DOCX/TXT document parsing, NLP tool endpoints, rate limiting, health/readiness probes, metrics, Docker packaging, and an Nginx load balancer setup.

## Architecture

```text
backend/
├── app/
│   ├── main.py                  # App factory, CORS, middleware, error handlers
│   ├── core/                    # Config, logging, middleware (Request-ID, rate limit, metrics), exceptions
│   ├── db/session.py            # SQLAlchemy 2.0 engine with pooling & health checks
│   ├── models/document.py       # Document ORM model
│   ├── schemas/                 # Pydantic v2 request/response schemas
│   ├── services/                # File storage, PDF/DOCX/TXT parser, local NLP engine
│   └── api/v1/
│       ├── router.py            # Central API router
│       └── endpoints/           # health, documents, summary, qa, extraction, comparison, study
├── Dockerfile                   # Multi-worker Gunicorn + Uvicorn container
├── nginx.conf                   # Least-connections load balancer + rate limit + gzip
├── docker-compose.yml           # 2 FastAPI replicas behind Nginx on port 8000
├── railpack.json                # Railway deployment config
├── requirements.txt
└── .env.example
```

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/` | Service info |
| `GET` | `/health` | Root liveness probe (cloud load balancers) |
| `GET` | `/api/v1/health` | API health check |
| `GET` | `/api/v1/ready` | Readiness check (DB + storage) |
| `GET` | `/api/v1/metrics` | Request/error/uptime counters |
| `POST` | `/api/v1/documents/upload` | Upload PDF/DOCX/TXT, hash & extract text |
| `GET` | `/api/v1/documents` | List uploaded documents |
| `GET` | `/api/v1/documents/{id}` | Get document metadata |
| `DELETE` | `/api/v1/documents/{id}` | Delete document & file |
| `POST` | `/api/v1/summary/summarize` | Summarize uploaded file (multipart `file`) |
| `POST` | `/api/v1/summary` | Summarize saved document by `document_id` |
| `POST` | `/api/v1/qa/ask` | Q&A on saved document with source page citation |
| `POST` | `/api/v1/qa/ask-file` | Q&A directly on uploaded file + `question` |
| `POST` | `/api/v1/extraction/extract` | Extract emails, URLs, phones, dates, amounts, headings & stats |
| `POST` | `/api/v1/comparison/compare` | Compare two files (`file1`, `file2`) with similarity & diff |
| `POST` | `/api/v1/key-points` | Extract ranked key points from uploaded file |
| `POST` | `/api/v1/flashcards` | Generate Q&A flashcards from uploaded file |
| `POST` | `/api/v1/quiz` | Generate MCQ quiz with answers & explanations |

Interactive Swagger docs are available at **`/docs`** (ReDoc at **`/redoc`**).

## Run Locally

```bash
cd backend
cp .env.example .env
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Run Load-Balanced Stack (Docker Compose)

Runs **2 FastAPI replicas** (2 Uvicorn workers each = 4 worker processes) behind **Nginx (`least_conn`)** on `http://localhost:8000`:

```bash
cd backend
cp .env.example .env
docker compose up --build -d
```

## Deploy on Railway

- **Root Directory:** `backend`
- **Build:** auto-detected Python via `requirements.txt` (or `Dockerfile`)
- **Start Command:**
  ```bash
  gunicorn app.main:app --worker-class uvicorn.workers.UvicornWorker --workers 2 --bind 0.0.0.0:$PORT --timeout 120
  ```
- **Env Variables:** `DATABASE_URL` (Railway Postgres), `CORS_ORIGINS` (your Vercel URL), `WORKERS=2`.
