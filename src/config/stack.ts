// Every note describes something in a case study or the resume. Add only what you can back up.
export const work = {
  lakehouse: "Azure lakehouse",
  pipeline: "E-commerce pipeline",
  armada: "Armada Brands",
  eskwelabs: "Eskwelabs",
  fit4life: "Fit 4 Life Systems",
};

export type WorkId = keyof typeof work;

export type Tool = { name: string; note: string; usedIn: WorkId[] };

// Layers follow the direction data moves.
export const layers: { name: string; tools: Tool[] }[] = [
  {
    name: "Ingest",
    tools: [
      { name: "Python", note: "A reader per source with row checks, and ETL workflows that shortened report preparation.", usedIn: ["pipeline", "eskwelabs"] },
      { name: "REST APIs", note: "Paginated loads with retries, landed as files or loaded into raw tables.", usedIn: ["lakehouse", "pipeline"] },
      { name: "Data Factory", note: "Moves CSV files and API pages into dated landing folders. Transformations are left to Spark.", usedIn: ["lakehouse"] },
    ],
  },
  {
    name: "Transform",
    tools: [
      { name: "SQL", note: "Relationship checks, upserts and the reporting marts.", usedIn: ["lakehouse", "pipeline"] },
      { name: "PySpark", note: "Bronze typing, Silver cleaning and window-function deduplication.", usedIn: ["lakehouse"] },
      { name: "Pandas", note: "Cleaning and reshaping source datasets in ETL workflows.", usedIn: ["eskwelabs"] },
      { name: "Databricks", note: "Runs the PySpark notebooks, reading storage through a managed identity.", usedIn: ["lakehouse"] },
      { name: "dbt", note: "The Gold layer rebuilt with explicit dependencies, tests and documentation.", usedIn: ["lakehouse"] },
    ],
  },
  {
    name: "Store",
    tools: [
      { name: "ADLS Gen2", note: "Holds landing files apart from compute, so Databricks can stop without losing data.", usedIn: ["lakehouse"] },
      { name: "Delta Lake", note: "Bronze to Gold tables, with MERGE for incremental batches.", usedIn: ["lakehouse"] },
      { name: "PostgreSQL", note: "Four schemas: raw, staging, warehouse and analytics.", usedIn: ["pipeline"] },
      { name: "BigQuery", note: "Designed an analytics migration with automated KPI reporting.", usedIn: ["armada"] },
    ],
  },
  {
    name: "Automate",
    tools: [
      { name: "Apps Script", note: "Lead intake and routing, plus CRM and outreach workflows.", usedIn: ["fit4life", "eskwelabs"] },
      { name: "Zapier", note: "Connects lead submissions to CRM records, follow-ups and team alerts.", usedIn: ["fit4life"] },
      { name: "Airflow", note: "A local lab that runs the dbt build, used to learn DAGs and dependencies.", usedIn: ["lakehouse"] },
    ],
  },
  {
    name: "Ship",
    tools: [
      { name: "Docker", note: "Compose runs the pipeline and database, waiting for a health check.", usedIn: ["pipeline"] },
      { name: "Terraform", note: "Azure resources created by hand, then imported until the plan showed no changes.", usedIn: ["lakehouse"] },
      { name: "GitHub Actions", note: "Checks that the dbt project parses and the Airflow code compiles.", usedIn: ["lakehouse"] },
      { name: "pytest", note: "Tests for the batch pipeline.", usedIn: ["pipeline"] },
    ],
  },
];
