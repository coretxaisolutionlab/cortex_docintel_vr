import hashlib
import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile

from app.core.config import get_settings


def sanitize_extension(filename: str) -> str:
    return Path(filename or "").suffix.lower()


async def read_and_validate_upload(file: UploadFile) -> tuple[bytes, str, str]:
    """Validate uploaded file extension and size; return (content_bytes, original_name, sha256)."""
    settings = get_settings()
    original_name = Path(file.filename or "document").name
    ext = sanitize_extension(original_name)

    if ext not in settings.allowed_extensions:
        allowed = ", ".join(settings.allowed_extensions)
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{ext or 'unknown'}'. Allowed types: {allowed}.",
        )

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    if len(content) > settings.max_upload_size_bytes:
        raise HTTPException(
            status_code=413,
            detail=f"File exceeds maximum size of {settings.max_upload_size_mb} MB.",
        )

    file_hash = hashlib.sha256(content).hexdigest()
    return content, original_name, file_hash


def save_upload(content: bytes, original_name: str) -> tuple[str, str]:
    """Save file safely under a UUID filename; return (document_id, saved_filename)."""
    settings = get_settings()
    doc_id = str(uuid.uuid4())
    ext = sanitize_extension(original_name)
    saved_filename = f"{doc_id}{ext}"
    destination = settings.upload_dir / saved_filename
    destination.write_bytes(content)
    return doc_id, saved_filename


def delete_upload(saved_filename: str) -> None:
    settings = get_settings()
    target = (settings.upload_dir / Path(saved_filename).name).resolve()
    if target.parent == settings.upload_dir.resolve() and target.exists():
        target.unlink()
