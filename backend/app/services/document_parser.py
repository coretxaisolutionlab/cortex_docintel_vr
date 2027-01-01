from dataclasses import dataclass
from io import BytesIO
from pathlib import Path
from typing import List

from fastapi import HTTPException


@dataclass
class ParsedDocument:
    filename: str
    pages: List[str]
    full_text: str
    page_count: int
    word_count: int


def parse_document_bytes(content: bytes, filename: str) -> ParsedDocument:
    ext = Path(filename or "").suffix.lower()

    if ext == ".pdf":
        pages = _extract_pdf_pages(content)
    elif ext == ".docx":
        pages = _extract_docx_pages(content)
    elif ext == ".txt":
        text = content.decode("utf-8", errors="ignore").strip()
        pages = [text] if text else []
    else:
        raise HTTPException(status_code=400, detail=f"Unsupported document extension: {ext}")

    cleaned_pages = [p.strip() for p in pages if p and p.strip()]
    full_text = "\n\n".join(cleaned_pages)
    word_count = len(full_text.split())

    return ParsedDocument(
        filename=filename,
        pages=cleaned_pages,
        full_text=full_text,
        page_count=len(cleaned_pages),
        word_count=word_count,
    )


def _extract_pdf_pages(content: bytes) -> List[str]:
    try:
        from pypdf import PdfReader
    except ImportError as exc:
        raise HTTPException(
            status_code=500,
            detail="PDF parsing library 'pypdf' is not installed on the server.",
        ) from exc

    try:
        reader = PdfReader(BytesIO(content))
        return [(page.extract_text() or "").strip() for page in reader.pages]
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Failed to read PDF file: {exc}") from exc


def _extract_docx_pages(content: bytes) -> List[str]:
    try:
        from docx import Document as DocxDocument
    except ImportError as exc:
        raise HTTPException(
            status_code=500,
            detail="DOCX parsing library 'python-docx' is not installed on the server.",
        ) from exc

    try:
        doc = DocxDocument(BytesIO(content))
        paragraphs = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
        table_lines = []
        for table in doc.tables:
            for row in table.rows:
                cells = [c.text.strip() for c in row.cells if c.text.strip()]
                if cells:
                    table_lines.append(" | ".join(cells))
        combined = "\n".join(paragraphs + table_lines).strip()
        return [combined] if combined else []
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Failed to read DOCX file: {exc}") from exc
