import sqlite3
import pandas as pd


print("Lendo CSV...")

df = pd.read_csv(
    "analytics/data/customer_events.csv"
)

print(f"Registros encontrados: {len(df)}")


status_map = {
    "ATIVO": "CLIENTE_SAUDAVEL",
    "RISCO": "CLIENTE_ATENCAO",
    "INATIVO": "CLIENTE_INATIVO"
}

df["categoria_cliente"] = df["status"].map(
    status_map
)

print("Transformação concluída")


conn = sqlite3.connect(
    "analytics/data/customer_intelligence.db"
)

df.to_sql(
    "customer_events",
    conn,
    if_exists="replace",
    index=False
)

conn.close()

print("Banco SQLite criado com sucesso")
print(
    
    "Arquivo: analytics/data/customer_intelligence.db"
)