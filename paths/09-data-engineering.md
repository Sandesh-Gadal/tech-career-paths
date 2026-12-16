# Data Engineer

**What the role does:** Builds the pipelines and storage that move, clean and serve data for analytics and machine learning.

**Builds on:** Foundations and Backend Developer (databases)

## Core concepts

### Data storage
- **Advanced SQL**: window functions, CTEs, query optimisation
- **Data modelling**: star and snowflake schemas, facts and dimensions, slowly changing dimensions, Data Vault
- **Data warehouses**: columnar storage, partitioning, clustering (Snowflake, BigQuery, Redshift)
- **Data lakes and lakehouses**: object storage, Parquet/ORC, table formats (Iceberg, Delta Lake, Hudi)
- **OLTP vs OLAP**

### Pipelines
- **ETL vs ELT**: where transformations happen and why
- **Batch processing**: Spark, distributed computing, shuffles, partitioning
- **Stream processing**: Kafka, Flink, Spark Streaming, windows, event time vs processing time, exactly-once
- **Orchestration**: DAGs, scheduling, retries, backfills (Airflow, Dagster, Prefect)
- **Transformation frameworks**: dbt models, tests, documentation
- **Change data capture**: Debezium, log-based replication
- **Ingestion**: APIs, files, connectors (Fivetran, Airbyte)

### Quality and governance
- **Data quality**: validation, contracts, anomaly detection (Great Expectations)
- **Lineage and catalogs**: where data comes from and who uses it
- **Governance and privacy**: PII handling, access control, GDPR
- **Idempotent, reproducible pipelines**

### Platform
- **Python for data**: pandas, Polars, PySpark
- **Cloud data services and cost management**
- **Serving data**: semantic layers, reverse ETL, feature stores

## Key tools
SQL, Python, Spark, Kafka, Flink, Airflow/Dagster, dbt, Snowflake/BigQuery/Databricks, Iceberg/Delta, Airbyte, Great Expectations

## You've mastered it when
- You can build a reliable pipeline from raw sources to a tested, documented warehouse model
- You can make a slow Spark job fast and explain why it was slow
