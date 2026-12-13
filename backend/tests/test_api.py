from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["service"] == "NetScope API"
    assert response.json()["version"] == "0.1.0"


def test_health_endpoint():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"
    assert "timestamp" in response.json()


def test_status_endpoint():
    response = client.get("/api/v1/status")

    assert response.status_code == 200
    assert response.json()["platform"] == "NetScope"
    assert response.json()["component"] == "backend"
    assert response.json()["status"] == "operational"
