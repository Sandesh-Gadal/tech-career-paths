# Analytics Engineer

> Sits between data engineering and analysis: models clean, tested, documented data so the business can trust its numbers.

| | |
|---|---|
| **Builds on** | SQL, [Data Science](10-data-science.md) Beginner |
| **Common job titles** | Analytics Engineer, BI Engineer, Data Modeller |
| **Related paths** | [Data Engineering](09-data-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **SQL** | Joins, aggregations, CTEs, window functions, date logic |
| **Warehouses** | BigQuery, Snowflake or Redshift basics, schemas, permissions |
| **dbt basics** | Models, `ref`, sources, materialisations (view, table) |
| **Git** | Branches and pull requests for SQL code |
| **BI tools** | Building dashboards on modelled tables |

**Build:** A dbt project turning raw e-commerce data into clean order and customer tables.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Dimensional modelling** | Facts, dimensions, grain, star schemas, SCDs |
| **dbt depth** | Tests (unique, not null, relationships), snapshots, incremental models, macros, packages, docs |
| **Metrics definitions** | Single source of truth for KPIs, semantic layers (dbt Semantic Layer, Cube, LookML) |
| **Data quality** | Freshness, anomaly tests, contracts |
| **CI for analytics** | Slim CI, testing changed models in PRs |
| **Stakeholder work** | Turning business questions into models |

**Build:** A tested, documented warehouse with a semantic layer powering dashboards.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Architecture** | Layering (staging, intermediate, marts), modelling at scale, data mesh ownership |
| **Performance and cost** | Warehouse optimisation, partitioning, incremental strategies |
| **Governance** | Access control, PII, lineage, catalogs |
| **Self-serve analytics** | Enabling non-technical users safely |
| **Analytics engineering leadership** | Standards, code review, metrics governance |

**Build:** A company-wide metrics layer with governance that teams actually use.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | dbt model and documentation drafts |
| **Growing in value** | Metric definitions, semantic layers, trust |
| **How to stay ahead** | Semantic layers are what AI analysts query: own them |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Transform | dbt, SQLMesh |
| Warehouses | Snowflake, BigQuery, Redshift, Databricks, DuckDB |
| BI/semantic | Looker, Tableau, Power BI, Metabase, Cube |
| Quality | dbt tests, Elementary, Monte Carlo |

## ✅ You've mastered it when
- [ ] Two teams asking for "revenue" get the same number, from models you built
