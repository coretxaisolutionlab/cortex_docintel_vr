def test_root_endpoint(client):
    res = client.get("/")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "running"
    assert body["docs"] == "/docs"
    assert "X-Request-ID" in res.headers
    assert "X-Process-Time-Ms" in res.headers
    assert res.headers["X-Content-Type-Options"] == "nosniff"


def test_root_health(client):
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] == "healthy"


def test_api_v1_health(client):
    res = client.get("/api/v1/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "healthy"
    assert data["environment"] == "test"


def test_api_v1_ready(client):
    res = client.get("/api/v1/ready")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ready"
    assert data["checks"]["database"] == "ok"
    assert data["checks"]["storage"] == "ok"


def test_api_v1_metrics(client):
    res = client.get("/api/v1/metrics")
    assert res.status_code == 200
    data = res.json()
    assert data["total_requests"] >= 1
    assert "status_counts" in data
