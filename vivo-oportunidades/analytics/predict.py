import joblib

model = joblib.load(
    "analytics/models/recommendation_model.pkl"
)

evento_encoder = joblib.load(
    "analytics/models/evento_encoder.pkl"
)

status_encoder = joblib.load(
    "analytics/models/status_encoder.pkl"
)

produto_encoder = joblib.load(
    "analytics/models/produto_encoder.pkl"
)

novo_evento = "FATURA_PAGA"
novo_status = "ATIVO"

evento_codificado = evento_encoder.transform(
    [novo_evento]
)

status_codificado = status_encoder.transform(
    [novo_status]
)

prediction = model.predict(
    [[
        evento_codificado[0],
        status_codificado[0]
    ]]
)

produto = produto_encoder.inverse_transform(
    prediction
)

print("\n=== RECOMENDAÇÃO ===\n")

print(f"Evento: {novo_evento}")
print(f"Status: {novo_status}")
print(f"Produto recomendado: {produto[0]}")