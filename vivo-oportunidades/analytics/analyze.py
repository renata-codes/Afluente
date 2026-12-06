import pandas as pd

df = pd.read_csv(
    "analytics/data/customer_events.csv"
)

print("\n=== PRIMEIRAS LINHAS ===\n")
print(df.head())

print("\n=== EVENTOS MAIS FREQUENTES ===\n")
print(df["evento"].value_counts())

print("\n=== PRODUTOS MAIS RECOMENDADOS ===\n")
print(df["produto_recomendado"].value_counts())

print("\n=== STATUS DOS CLIENTES ===\n")
print(df["status"].value_counts())