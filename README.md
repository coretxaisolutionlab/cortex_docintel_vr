# 📄 DocIntel – Intelligent Document Processing & Analysis

### AI-Powered PDF Data Extraction, Summarization & Document Intelligence

**Developed by Cortex Intelligence and Technologies**

---

## 📁 Repository Structure

```text
cortex_docintel_vr/
├── frontend/                   # Next.js 16 + React 19 + Tailwind CSS v4 web app
│   ├── app/                    # App Router pages (Home, Dashboard, Tools, Chat, Summarizer, etc.)
│   ├── components/             # Shared UI components (Navbar, Sidebar, Toolcard, UploadBox)
│   ├── lib/api.ts              # Centralized API client (defaults to http://localhost:8000/api/v1)
│   ├── .env.example
│   └── package.json
├── backend/                    # FastAPI Python backend package skeleton
│   ├── app/
│   │   ├── api/v1/router.py    # API router (documents, qa, summary, extraction, comparison)
│   │   ├── db/session.py       # SQLAlchemy session configuration
│   │   ├── models/document.py  # Document ORM model
│   │   └── schemas/            # Pydantic request/response schemas (qa, summary)
│   ├── .env.example
│   └── requirements.txt
├── database/                   # SQLite & PostgreSQL database assets
│   ├── docintel.db             # Pre-seeded SQLite database
│   ├── sql/                    # schema_sqlite.sql, schema_postgres.sql, seed_data.sql
│   ├── python_models/          # SQLAlchemy ORM models & DB connector
│   ├── scripts/init_db.py      # Database initialization script
│   ├── docs/DATABASE_DESIGN.md # Data dictionary & Mermaid ER diagram
│   └── README.md
├── .gitignore
├── railpack.json
└── README.md
```

---

## ⚡ Quick Start

### Frontend (Next.js)
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
The frontend runs at `http://localhost:3000`.

### Backend (FastAPI — setup)
```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```
> **Note:** Endpoint handlers (`backend/app/api/v1/endpoints/`) and `main.py` are not yet implemented in this repository. The client-side **PDF Splitter** (`/split-pdf`) works directly in the browser without a backend.

### Database
See [database/README.md](database/README.md) for SQLite initialization and PostgreSQL deployment instructions.

---

## ✨ Key Features

- **PDF Splitter (Working Client-Side):** Split PDFs into custom page ranges directly in the browser using `pdf-lib`.
- **Dashboard & Tools Explorer:** Search and filter AI document tools in a unified brown & cream workspace.
- **UI Ready for Backend Integration:** Summarizer, Data Extraction, Document Comparison, Chat with PDF, Key Points, Flashcards, and Quiz Generator wired to `frontend/lib/api.ts`.
- **Database Architecture:** Complete SQLite and PostgreSQL schemas with JSONB/pgvector readiness for RAG.

---

## 👥 Project Team

| Member Name | Project Role |
|---|---|
| **Heli Patel** | Head of Project |
| **Saud Rana** | Project Operator |
| **Rutvi Patel** | Project Operator |

---

## 📜 License

Copyright © 2026 Cortex Intelligence and Technologies. All rights reserved.
