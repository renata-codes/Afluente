import joblib
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="Customer Intelligence - ML API")

model = joblib.load("analytics/models/recommendation_model.pkl")
evento_encoder = joblib.load("analytics/models/evento_encoder.pkl")
status_encoder = joblib.load("analytics/models/status_encoder.pkl")
produto_encoder = joblib.load("analytics/models/produto_encoder.pkl")


class EventoRequest(BaseModel):
    evento: str
    status: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/recomendar")
def recomendar(req: EventoRequest):
    try:
        evento = evento_encoder.transform([req.evento])[0]
        status = status_encoder.transform([req.status])[0]
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Evento ou status desconhecido",
        )

    pred = model.predict([[evento, status]])
    produto = produto_encoder.inverse_transform(pred)[0]

    return {
        "evento": req.evento,
        "status": req.status,
        "produto_recomendado": produto,
    }