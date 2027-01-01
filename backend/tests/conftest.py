import os
import tempfile
from pathlib import Path

import pytest
from fastapi.testclient import TestClient


@pytest.fixture(scope="session")
def client():
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp_path = Path(tmpdir)
        db_file = tmp_path / "test_docintel.db"
        upload_dir = tmp_path / "uploads"
        upload_dir.mkdir(parents=True, exist_ok=True)

        os.environ["DATABASE_URL"] = f"sqlite:///{db_file.as_posix()}"
        os.environ["UPLOAD_DIR"] = str(upload_dir)
        os.environ["ENVIRONMENT"] = "test"
        os.environ["RATE_LIMIT_REQUESTS"] = "1000"

        from app.core.config import get_settings

        get_settings.cache_clear()

        from app.db.session import engine, init_db
        from app.main import create_app

        init_db()
        app = create_app()

        with TestClient(app) as test_client:
            yield test_client

        engine.dispose()


@pytest.fixture()
def sample_txt_bytes() -> bytes:
    return (
        "Service Agreement Overview.\n"
        "This contract renews automatically on 2027-04-01 unless either party gives 30 days notice.\n"
        "Annual fee is USD 12,000 payable within 15 days of invoice date.\n"
        "Contact billing at cortex.iat@gmail.com or visit https://www.cortexiat.in for details.\n"
        "Support phone number is +91 9876543210.\n"
        "Both parties agree to maintain confidentiality of shared technical documents.\n"
    ).encode("utf-8")


@pytest.fixture()
def second_txt_bytes() -> bytes:
    return (
        "Service Agreement Overview.\n"
        "This contract renews automatically on 2028-04-01 unless either party gives 60 days notice.\n"
        "Annual fee is USD 15,000 payable within 30 days of invoice date.\n"
        "Both parties agree to maintain confidentiality of shared technical documents.\n"
        "A new SLA uptime guarantee of 99.9 percent is included in this revision.\n"
    ).encode("utf-8")
