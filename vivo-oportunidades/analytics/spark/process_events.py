from pyspark.sql import SparkSession
from pyspark.sql.functions import count

spark = (
    SparkSession
    .builder
    .appName("CustomerEvents")
    .getOrCreate()
)

df = spark.read.csv(
    "analytics/data/customer_events.csv",
    header=True,
    inferSchema=True
)

print("\n=== SCHEMA ===\n")
df.printSchema()

print("\n=== TOTAL DE REGISTROS ===\n")
print(df.count())

print("\n=== EVENTOS MAIS FREQUENTES ===\n")

resultado = (
    df.groupBy("evento")
      .agg(count("*").alias("quantidade"))
      .orderBy("quantidade", ascending=False)
)

resultado.show()

spark.stop()