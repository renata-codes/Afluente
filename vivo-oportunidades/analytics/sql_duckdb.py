import duckdb

con = duckdb.connect("analytics/data/afluente.duckdb", read_only=True)

consultas = {

    "Teto de acerto (melhor palpite por evento + status)": """
        WITH grupos AS (
            SELECT evento, status, produto_recomendado, COUNT(*) AS qtd
            FROM customer_events
            GROUP BY ALL
        ),
        melhor AS (
            SELECT evento, status, MAX(qtd) AS acertos_max, SUM(qtd) AS total
            FROM grupos
            GROUP BY evento, status
        )
        SELECT SUM(acertos_max) AS acertos_possiveis,
               SUM(total) AS total,
               ROUND(100.0 * SUM(acertos_max) / SUM(total), 2) AS teto_pct
        FROM melhor
    """,

    "Dimensão de produtos (sem SEM_FAMILIA)": """
        WITH dim_produto AS (
            SELECT * FROM (VALUES
                ('CONTA_DIGITAL', 'FINANCEIRO'),
                ('CARTAO_CREDITO', 'FINANCEIRO'),
                ('SEGURO', 'FINANCEIRO'),
                ('EMPRESTIMO', 'FINANCEIRO'),
                ('PLANO_CONTROLE', 'TELECOM')
            ) AS t(produto, familia)
        )
        SELECT COALESCE(d.familia, 'SEM_FAMILIA') AS familia, COUNT(*) AS qtd
        FROM customer_events e
        LEFT JOIN dim_produto d ON d.produto = e.produto_recomendado
        GROUP BY familia
        ORDER BY qtd DESC
    """,

    "Produto líder por evento (QUALIFY)": """
        SELECT evento, produto_recomendado, COUNT(*) AS qtd
        FROM customer_events
        GROUP BY evento, produto_recomendado
        QUALIFY ROW_NUMBER() OVER (
            PARTITION BY evento ORDER BY COUNT(*) DESC
        ) = 1
        ORDER BY qtd DESC
    """,

    "Participação por categoria de cliente": """
        SELECT categoria_cliente,
               COUNT(*) AS qtd,
               ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 2) AS pct
        FROM customer_events
        GROUP BY categoria_cliente
        ORDER BY qtd DESC
    """,
}

for titulo, sql in consultas.items():
    print(f"\n=== {titulo} ===")
    print(con.execute(sql).df().to_string(index=False))

con.close()