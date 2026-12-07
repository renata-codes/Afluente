import logging
import os
from functools import lru_cache

import joblib
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

try:
    from anthropic import Anthropic
except ImportError:  # a API roda mesmo sem o pacote instalado
    Anthropic = None

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("afluente.ml")

app = FastAPI(title="Customer Intelligence - ML API")

model = joblib.load("analytics/models/recommendation_model.pkl")
evento_encoder = joblib.load("analytics/models/evento_encoder.pkl")
status_encoder = joblib.load("analytics/models/status_encoder.pkl")
produto_encoder = joblib.load("analytics/models/produto_encoder.pkl")

# --- LLM (opcional) -------------------------------------------------------
LLM_MODEL = os.getenv("LLM_MODEL", "claude-haiku-5-5")
llm = (
    Anthropic(timeout=8.0, max_retries=1)  # lê ANTHROPIC_API_KEY do ambiente
    if Anthropic is not None and os.getenv("ANTHROPIC_API_KEY")
    else None
)

SYSTEM_PROMPT = """Você é um assistente de uma plataforma de recomendação de produtos financeiros.
Um modelo de Machine Learning JÁ escolheu o produto. Sua única tarefa é explicar a recomendação
ao analista de negócio em português do Brasil.

Regras:
- No máximo 2 frases curtas.
- Use SOMENTE os fatos fornecidos. Não invente dados do cliente, valores, taxas ou histórico.
- Não prometa retorno, aprovação de crédito ou benefícios garantidos.
- Não sugira outro produto além do recomendado.
- Responda apenas com a explicação, sem títulos ou listas."""


class EventoRequest(BaseModel):
    evento: str
    status: str


EXPLICACOES_PRODUTOS = {
    "CONTA_DIGITAL": "Clientes com comportamento financeiro saudável apresentam maior aderência a soluções digitais para movimentação e gestão financeira.",
    "CARTAO_CREDITO": "O perfil demonstra potencial para utilização de serviços de crédito e meios de pagamento digitais.",
    "EMPRESTIMO": "O histórico do cliente sugere interesse em produtos financeiros voltados para crédito e financiamento.",
    "SEGURO": "O padrão observado indica potencial interesse por produtos de proteção financeira e patrimonial.",
    "INVESTIMENTO": "O comportamento registrado sugere perfil adequado para produtos de investimento e construção de patrimônio.",
}


def explicacao_template(produto: str, evento: str, status: str) -> str:
    base = EXPLICACOES_PRODUTOS.get(
        produto,
        "Recomendação gerada pelo modelo de Machine Learning com base no histórico comportamental identificado.",
    )
    return f"{base} A recomendação foi realizada considerando o evento '{evento}' e o status '{status}'."


@lru_cache(maxsize=256)
def explicacao_llm(produto: str, evento: str, status: str, alternativas: str) -> str:
    """Cacheada: a mesma combinação não chama o LLM duas vezes."""
    resp = llm.messages.create(
        model=LLM_MODEL,
        max_tokens=200,
        system=SYSTEM_PROMPT,
        messages=[{
            "role": "user",
            "content": (
                f"Evento do cliente: {evento}\n"
                f"Status: {status}\n"
                f"Produto recomendado pelo modelo: {produto}\n"
                f"Probabilidades do modelo (top 3): {alternativas}\n"
                "Explique por que esse produto foi recomendado."
            ),
        }],
    )
    return resp.content[0].text.strip()


def gerar_explicacao(produto, evento, status, top3):
    if llm is not None:
        try:
            alternativas = ", ".join(f"{p}: {prob:.0%}" for p, prob in top3)
            return explicacao_llm(produto, evento, status, alternativas), "llm"
        except Exception as e:
            log.warning("LLM falhou, usando template: %s", e)
    return explicacao_template(produto, evento, status), "template"


@app.get("/health")
def health():
    return {
        "status": "ok",
        "llm_habilitado": llm is not None,
        "llm_model": LLM_MODEL if llm else None,
    }


@app.get("/classes")
def classes():
    return {
        "eventos": list(evento_encoder.classes_),
        "status": list(status_encoder.classes_),
    }


@app.post("/recomendar")
def recomendar(req: EventoRequest):
    log.info("Requisição: evento=%s status=%s", req.evento, req.status)

    evento_norm = req.evento.strip().upper()
    status_norm = req.status.strip().upper()

    try:
        evento = evento_encoder.transform([evento_norm])[0]
        status = status_encoder.transform([status_norm])[0]
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail={
                "erro": "Evento ou status desconhecido",
                "evento_recebido": req.evento,
                "status_recebido": req.status,
                "eventos_validos": list(evento_encoder.classes_),
                "status_validos": list(status_encoder.classes_),
            },
        )

    X = [[evento, status]]
    pred = model.predict(X)
    produto = produto_encoder.inverse_transform(pred)[0]

    # Top 3 produtos com probabilidade (alimenta o LLM e a resposta)
    proba = model.predict_proba(X)[0]
    ordenado = sorted(zip(model.classes_, proba), key=lambda x: -x[1])[:3]
    ordenado = [(c, p) for c, p in ordenado if p >= 0.01]  # ignora probabilidades < 1%
    top3 = [
        (produto_encoder.inverse_transform([int(c)])[0], float(p))
        for c, p in ordenado
    ]
    confianca = top3[0][1]

    explicacao, origem_explicacao = gerar_explicacao(produto, evento_norm, status_norm, top3)
    log.info("Produto=%s confianca=%.2f explicacao=%s", produto, confianca, origem_explicacao)

    return {
        "evento": req.evento,
        "status": req.status,
        "produto_recomendado": produto,
        "confianca": round(confianca, 4),
        "alternativas": [{"produto": p, "probabilidade": round(prob, 4)} for p, prob in top3],
        "explicacao": explicacao,
        "origem_explicacao": origem_explicacao,  # "llm" ou "template"
        "modelo": type(model).__name__,
        "origem": "Machine Learning",
    }