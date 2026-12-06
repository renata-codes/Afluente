import pandas as pd
import joblib
from pathlib import Path

from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

print("Lendo dataset...")

df = pd.read_csv(
    "analytics/data/customer_events.csv"
)

print(f"Registros encontrados: {len(df)}")

X = df[["evento", "status"]].copy()

y = df["produto_recomendado"]

evento_encoder = LabelEncoder()
status_encoder = LabelEncoder()
produto_encoder = LabelEncoder()

X["evento"] = evento_encoder.fit_transform(
    X["evento"]
)

X["status"] = status_encoder.fit_transform(
    X["status"]
)

y_encoded = produto_encoder.fit_transform(y)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y_encoded,
    test_size=0.2,
    random_state=42
)

model = DecisionTreeClassifier(
    random_state=42
)

model.fit(X_train, y_train)

predictions = model.predict(X_test)

accuracy = accuracy_score(
    y_test,
    predictions
)

print("\n=== RESULTADO ===")
print(f"Acurácia: {accuracy:.2%}")

Path("analytics/models").mkdir(
    parents=True,
    exist_ok=True
)

joblib.dump(
    model,
    "analytics/models/recommendation_model.pkl"
)

joblib.dump(
    evento_encoder,
    "analytics/models/evento_encoder.pkl"
)

joblib.dump(
    status_encoder,
    "analytics/models/status_encoder.pkl"
)

joblib.dump(
    produto_encoder,
    "analytics/models/produto_encoder.pkl"
)

print("\nModelo salvo com sucesso.")
print("Pasta: analytics/models")
from sklearn.dummy import DummyClassifier

baseline = DummyClassifier(strategy="most_frequent")
baseline.fit(X_train, y_train)
baseline_acc = accuracy_score(y_test, baseline.predict(X_test))

print(f"Baseline (classe mais frequente): {baseline_acc:.2%}")
print(f"Modelo: {accuracy:.2%}")