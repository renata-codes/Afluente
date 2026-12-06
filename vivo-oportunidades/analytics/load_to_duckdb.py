import duckdb
from pathlib import Path

Path("analytics/data").mkdir(parents=True, exist_ok=True)

con = duckdb.connect("analytics/data/afluente.duckdb")

con.execute("""
    CREATE OR REPLACE TABLE customer_events AS
    SELECT
        *,
        CASE status
            WHEN 'ATIVO'   THEN 'CLIENTE_SAUDAVEL'
            WHEN 'RISCO'   THEN 'CLIENTE_ATENCAO'
            WHEN 'INATIVO' THEN 'CLIENTE_INATIVO'
            ELSE 'DESCONHECIDO'
        END AS categoria_cliente
    FROM read_csv_auto('analytics/data/customer_events.csv')
""")

total = con.execute("SELECT COUNT(*) FROM customer_events").fetchone()[0]
print(f"Carregadas {total} linhas em customer_events")
print(con.execute("DESCRIBE customer_events").df())

con.close()