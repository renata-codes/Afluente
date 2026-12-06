import sqlite3
import pandas as pd


conn = sqlite3.connect(
    "analytics/data/customer_intelligence.db"
)

query = """
SELECT
    evento,
    COUNT(*) AS quantidade
FROM customer_events
GROUP BY evento
ORDER BY quantidade DESC
"""

resultado = pd.read_sql_query(
    query,
    conn
)

print("\n=== EVENTOS MAIS FREQUENTES ===\n")
print(resultado)

conn.close()