import pandas as pd
import random
from pathlib import Path


events = [
    "FATURA_PAGA",
    "PIX_REALIZADO",
    "RECARGA",
    "PLANO_ATIVADO",
    "PORTABILIDADE",
    "EMPRESTIMO_CONTRATADO"
]

status_list = [
    "ATIVO",
    "RISCO",
    "INATIVO"
]

rows = []


def recomendar_produto(evento):
    """
    Simula regras de negócio mais próximas da realidade.
    """

    if evento == "FATURA_PAGA":
        return random.choices(
            ["CONTA_DIGITAL", "CARTAO_CREDITO", "SEGURO"],
            weights=[70, 20, 10]
        )[0]

    elif evento == "PIX_REALIZADO":
        return random.choices(
            ["CONTA_DIGITAL", "CARTAO_CREDITO"],
            weights=[60, 40]
        )[0]

    elif evento == "EMPRESTIMO_CONTRATADO":
        return random.choices(
            ["SEGURO", "EMPRESTIMO"],
            weights=[70, 30]
        )[0]

    elif evento == "PORTABILIDADE":
        return random.choices(
            ["PLANO_CONTROLE", "CONTA_DIGITAL"],
            weights=[80, 20]
        )[0]

    elif evento == "PLANO_ATIVADO":
        return random.choices(
            ["PLANO_CONTROLE", "SEGURO"],
            weights=[70, 30]
        )[0]

    elif evento == "RECARGA":
        return random.choices(
            ["PLANO_CONTROLE", "CONTA_DIGITAL"],
            weights=[60, 40]
        )[0]

    return "CONTA_DIGITAL"


for i in range(1, 10001):

    evento = random.choice(events)

    if evento in ["FATURA_PAGA", "PIX_REALIZADO"]:
        status = random.choices(
            ["ATIVO", "RISCO"],
            weights=[85, 15]
        )[0]

    elif evento == "EMPRESTIMO_CONTRATADO":
        status = random.choices(
            ["ATIVO", "RISCO", "INATIVO"],
            weights=[50, 30, 20]
        )[0]

    else:
        status = random.choice(status_list)

    produto = recomendar_produto(evento)

    rows.append(
        {
            "cliente_id": i,
            "evento": evento,
            "status": status,
            "produto_recomendado": produto
        }
    )

df = pd.DataFrame(rows)

output_dir = Path("analytics/data")
output_dir.mkdir(parents=True, exist_ok=True)

file_path = output_dir / "customer_events.csv"

df.to_csv(
    file_path,
    index=False,
    encoding="utf-8-sig"
)

print("\n=== DATASET GERADO ===\n")
print(df.head())

print(f"\n✅ {len(df)} registros criados")
print(f"📁 Arquivo salvo em: {file_path}")