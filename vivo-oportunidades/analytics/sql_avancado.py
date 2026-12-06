import sqlite3
import pandas as pd

conn = sqlite3.connect("analytics/data/customer_intelligence.db")

print("=== COLUNAS DA TABELA ===")
print(pd.read_sql_query("PRAGMA table_info(customer_events)", conn)[["name", "type"]])

consultas = {

    "1. CTE: produto mais recomendado por evento (ROW_NUMBER)": """
        WITH contagem AS (
            SELECT evento, produto_recomendado, COUNT(*) AS qtd
            FROM customer_events
            GROUP BY evento, produto_recomendado
        ),
        ranking AS (
            SELECT *,
                   ROW_NUMBER() OVER (
                       PARTITION BY evento ORDER BY qtd DESC
                   ) AS posicao
            FROM contagem
        )
        SELECT evento, produto_recomendado, qtd
        FROM ranking
        WHERE posicao = 1
        ORDER BY qtd DESC
    """,

    "2. Window: participação % de cada evento no total": """
        SELECT evento,
               COUNT(*) AS qtd,
               ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 2) AS pct_total
        FROM customer_events
        GROUP BY evento
        ORDER BY qtd DESC
    """,

    "3. Window: taxa de acerto teórica (quanto o modelo pode chegar)": """
        WITH por_combinacao AS (
            SELECT evento, status, produto_recomendado, COUNT(*) AS qtd,
                   SUM(COUNT(*)) OVER (PARTITION BY evento, status) AS total_grupo
            FROM customer_events
            GROUP BY evento, status, produto_recomendado
        )
        SELECT evento, status, produto_recomendado,
               ROUND(100.0 * qtd / total_grupo, 1) AS pct_no_grupo
        FROM por_combinacao
        ORDER BY evento, status, pct_no_grupo DESC
    """,

    "4. JOIN: tabela de dimensão de produtos": """
        WITH dim_produto AS (
            SELECT 'CONTA_DIGITAL' AS produto, 'FINANCEIRO' AS familia
            UNION ALL SELECT 'CARTAO_CREDITO', 'FINANCEIRO'
            UNION ALL SELECT 'SEGURO', 'FINANCEIRO'
            UNION ALL SELECT 'PLANO_CONTROLE', 'TELECOM'
        )
        SELECT COALESCE(d.familia, 'SEM_FAMILIA') AS familia,
               COUNT(*) AS qtd
        FROM customer_events e
        LEFT JOIN dim_produto d ON d.produto = e.produto_recomendado
        GROUP BY familia
        ORDER BY qtd DESC
    """,
}

# Estas precisam de colunas de cliente e data. Ajuste os nomes se forem outros.
consultas_com_cliente = {

    "5. Window LAG: dias entre eventos do mesmo cliente": """
        SELECT cliente_id, evento, data_evento,
               LAG(data_evento) OVER (
                   PARTITION BY cliente_id ORDER BY data_evento
               ) AS evento_anterior
        FROM customer_events
        LIMIT 20
    """,

    "6. Top 10 clientes por quantidade de eventos (RANK)": """
        WITH por_cliente AS (
            SELECT cliente_id, COUNT(*) AS qtd
            FROM customer_events
            GROUP BY cliente_id
        )
        SELECT cliente_id, qtd,
               RANK() OVER (ORDER BY qtd DESC) AS ranking
        FROM por_cliente
        ORDER BY ranking
        LIMIT 10
    """,
}

consultas.update(consultas_com_cliente)

for titulo, sql in consultas.items():
    print(f"\n=== {titulo} ===")
    try:
        print(pd.read_sql_query(sql, conn).to_string(index=False))
    except Exception as e:
        print(f"Não rodou: {e}")

conn.close()