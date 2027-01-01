def test_summarize_uploaded_file(client, sample_txt_bytes):
    res = client.post(
        "/api/v1/summary/summarize?max_sentences=3",
        files={"file": ("agreement.txt", sample_txt_bytes, "text/plain")},
    )
    assert res.status_code == 200
    data = res.json()
    assert data["filename"] == "agreement.txt"
    assert len(data["summary"]) > 0
    assert isinstance(data["key_points"], list)


def test_qa_saved_document(client, sample_txt_bytes):
    upload_res = client.post(
        "/api/v1/documents/upload",
        files={"file": ("contract.txt", sample_txt_bytes, "text/plain")},
    )
    doc_id = upload_res.json()["id"]

    qa_res = client.post(
        "/api/v1/qa/ask",
        json={"document_id": doc_id, "question": "When does this contract renew?"},
    )
    assert qa_res.status_code == 200
    data = qa_res.json()
    assert data["document_id"] == doc_id
    assert "2027-04-01" in data["answer"]
    assert data["source_page"] == 1


def test_qa_ask_file(client, sample_txt_bytes):
    res = client.post(
        "/api/v1/qa/ask-file",
        files={"file": ("contract.txt", sample_txt_bytes, "text/plain")},
        data={"question": "What is the annual fee?"},
    )
    assert res.status_code == 200
    assert "12,000" in res.json()["answer"]


def test_extraction(client, sample_txt_bytes):
    res = client.post(
        "/api/v1/extraction/extract",
        files={"file": ("agreement.txt", sample_txt_bytes, "text/plain")},
    )
    assert res.status_code == 200
    extracted = res.json()["extracted_data"]
    assert "cortex.iat@gmail.com" in extracted["emails"]
    assert "https://www.cortexiat.in" in extracted["urls"]
    assert "2027-04-01" in extracted["dates"]
    assert any("12,000" in amt for amt in extracted["currency_amounts"])


def test_comparison(client, sample_txt_bytes, second_txt_bytes):
    res = client.post(
        "/api/v1/comparison/compare",
        files=[
            ("file1", ("v1.txt", sample_txt_bytes, "text/plain")),
            ("file2", ("v2.txt", second_txt_bytes, "text/plain")),
        ],
    )
    assert res.status_code == 200
    data = res.json()
    assert 0 <= data["similarity_score"] <= 100
    assert len(data["added_lines"]) > 0
    assert len(data["removed_lines"]) > 0


def test_key_points(client, sample_txt_bytes):
    res = client.post(
        "/api/v1/key-points?limit=4",
        files={"file": ("agreement.txt", sample_txt_bytes, "text/plain")},
    )
    assert res.status_code == 200
    data = res.json()
    assert data["count"] > 0
    assert data["key_points"] == data["points"]


def test_flashcards(client, sample_txt_bytes):
    res = client.post(
        "/api/v1/flashcards?limit=4",
        files={"file": ("agreement.txt", sample_txt_bytes, "text/plain")},
    )
    assert res.status_code == 200
    data = res.json()
    assert data["count"] > 0
    assert "question" in data["flashcards"][0]
    assert "answer" in data["flashcards"][0]


def test_quiz(client, sample_txt_bytes):
    res = client.post(
        "/api/v1/quiz?limit=3",
        files={"file": ("agreement.txt", sample_txt_bytes, "text/plain")},
    )
    assert res.status_code == 200
    data = res.json()
    assert data["count"] > 0
    first = data["questions"][0]
    assert len(first["options"]) == 4
    assert first["answer"] in first["options"]
