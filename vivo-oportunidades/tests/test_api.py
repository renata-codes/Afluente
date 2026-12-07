from fastapi.testclient import TestClient

from analytics.api import app

client = TestClient(app)


def test_health():
    resp = client.get("/health")
    assert resp.status_code == 200
    assert resp.json() == {"status": "ok"}


def test_recomendar_valido():
    resp = client.post(
        "/recomendar",
        json={"evento": "FATURA_PAGA", "status": "ATIVO"},
    )
    assert resp.status_code == 200
    corpo = resp.json()
    assert corpo["evento"] == "FATURA_PAGA"
    assert "produto_recomendado" in corpo


def test_recomendar_evento_invalido():
    resp = client.post(
        "/recomendar",
        json={"evento": "XYZ", "status": "ATIVO"},
    )
    assert resp.status_code == 400