from sentence_transformers import SentenceTransformer

print("Carregando modelo...")

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

textos = [
    "Conta Digital",
    "Cartão de Crédito",
    "Seguro",
    "Empréstimo"
]

embeddings = model.encode(textos)

print("Embeddings gerados com sucesso.")
print("Dimensão:", len(embeddings[0]))