def test_upload_list_get_delete_document(client, sample_txt_bytes):
    # Upload
    upload_res = client.post(
        "/api/v1/documents/upload",
        files={"file": ("agreement.txt", sample_txt_bytes, "text/plain")},
    )
    assert upload_res.status_code == 201
    doc = upload_res.json()
    doc_id = doc["id"]
    assert doc["original_filename"] == "agreement.txt"
    assert doc["word_count"] > 0
    assert len(doc["file_hash"]) == 64

    # List
    list_res = client.get("/api/v1/documents")
    assert list_res.status_code == 200
    listing = list_res.json()
    assert listing["total"] >= 1
    assert any(item["id"] == doc_id for item in listing["documents"])

    # Get single
    get_res = client.get(f"/api/v1/documents/{doc_id}")
    assert get_res.status_code == 200
    assert get_res.json()["id"] == doc_id

    # Delete
    del_res = client.delete(f"/api/v1/documents/{doc_id}")
    assert del_res.status_code == 200
    assert del_res.json()["deleted"] is True

    # Confirm deleted
    missing_res = client.get(f"/api/v1/documents/{doc_id}")
    assert missing_res.status_code == 404


def test_reject_unsupported_extension(client):
    res = client.post(
        "/api/v1/documents/upload",
        files={"file": ("malware.exe", b"binary", "application/octet-stream")},
    )
    assert res.status_code == 400


def test_reject_empty_file(client):
    res = client.post(
        "/api/v1/documents/upload",
        files={"file": ("empty.txt", b"", "text/plain")},
    )
    assert res.status_code == 400
