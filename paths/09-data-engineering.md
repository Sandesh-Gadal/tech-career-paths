# Data Engineer

> Builds the pipelines and storage that move, clean and serve data for analytics and machine learning.

| | |
|---|---|
| **Builds on** | Foundations, SQL, Python |
| **Common job titles** | Data Engineer, Big Data Engineer, ETL Developer |
| **Related paths** | [Analytics Engineer](40-analytics-engineering.md), [Data Science](10-data-science.md), [MLOps](13-mlops.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **SQL** | Joins, aggregations, GROUP BY/HAVING, subqueries, CTEs, CASE, date functions |
| **Python for data** | pandas (read, filter, join, group), file formats (CSV, JSON), requests for APIs |
| **Data formats** | CSV, JSON, Parquet, Avro, row vs columnar storage |
| **Databases** | OLTP vs OLAP, a relational database, a data warehouse (BigQuery, Snowflake) |
| **Simple ETL** | Extract from an API, transform with Python, load into a database, scheduling with cron |
| **Data modelling basics** | Facts and dimensions, star schema |

**Build:** A daily pipeline that pulls from a public API into a warehouse, with a dashboard on top.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Advanced SQL** | Window functions (ROW_NUMBER, LAG, running totals), query optimisation, partitioning and clustering |
| **Dimensional modelling** | Kimball, slowly changing dimensions (Type 1/2), grain, conformed dimensions |
| **ELT and dbt** | Models, sources, tests, snapshots, incremental models, documentation, Jinja macros |
| **Orchestration** | Airflow/Dagster/Prefect: DAGs, dependencies, retries, backfills, sensors |
| **Batch processing** | Spark: DataFrames, transformations vs actions, partitions, joins, PySpark |
| **Ingestion** | Connectors (Airbyte, Fivetran), incremental loads, change data capture basics |
| **Data quality** | Tests, freshness checks, Great Expectations/Soda, data contracts |
| **Cloud data services** | Object storage as a lake, managed Spark, warehouse cost controls |

**Build:** An ELT pipeline with Airbyte + dbt + Airflow, tested and documented, with SCD Type 2 dimensions.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Lakehouse** | Table formats (Iceberg, Delta Lake, Hudi), ACID on object storage, time travel, compaction |
| **Streaming** | Kafka (topics, partitions, consumer groups), Flink/Spark Structured Streaming, windows, watermarks, event time, exactly-once |
| **Change data capture** | Debezium, log-based replication, streaming into the lake |
| **Spark tuning** | Shuffles, skew, broadcast joins, adaptive query execution, memory tuning |
| **Data architecture** | Lambda vs Kappa, data mesh, medallion architecture (bronze/silver/gold) |
| **Governance** | Catalogs (Unity Catalog, DataHub), lineage, PII handling, access control, GDPR deletion |
| **Serving** | Semantic layers, reverse ETL, feature stores, real-time OLAP (ClickHouse, Druid, Pinot) |
| **Cost and performance at scale** | Warehouse optimisation, storage tiering, query cost attribution |

**Build:** A real-time CDC pipeline from Postgres through Kafka into an Iceberg lakehouse with lineage and quality checks.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | SQL and dbt model drafts, pipeline boilerplate, data docs |
| **Growing in value** | Data modelling, quality, governance and cost at scale |
| **How to stay ahead** | Use AI to write transforms; you own contracts, lineage and correctness |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Processing | Spark, Flink, Kafka, Polars, pandas |
| Warehouses/lakes | Snowflake, BigQuery, Redshift, Databricks, Iceberg, Delta Lake |
| Orchestration | Airflow, Dagster, Prefect |
| Transform/ingest | dbt, Airbyte, Fivetran, Debezium |
| Quality/catalog | Great Expectations, Soda, DataHub, OpenLineage |

## ✅ You've mastered it when
- [ ] You can build a reliable pipeline from raw sources to a tested, documented model
- [ ] You can make a slow Spark job fast and explain why it was slow
