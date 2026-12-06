import subprocess

steps = [
    "analytics/generate_events.py",
    "analytics/load_to_sqlite.py",
    "analytics/query_sql.py",
    "analytics/train_model.py",
    "analytics/spark/process_events.py"
]

for step in steps:

    print(f"\nExecutando: {step}")

    result = subprocess.run(
        ["python", step],
        capture_output=True,
        text=True
    )

    print(result.stdout)

    if result.returncode != 0:
        print("Erro encontrado:")
        print(result.stderr)
        break

print("\nPipeline concluído")