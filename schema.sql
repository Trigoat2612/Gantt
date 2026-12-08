CREATE SCHEMA IF NOT EXISTS gantt_ciclo2;
CREATE TABLE IF NOT EXISTS gantt_ciclo2.plan (id integer PRIMARY KEY CHECK(id=1), revision bigint NOT NULL DEFAULT 0, state jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS gantt_ciclo2.history (revision bigint PRIMARY KEY, state jsonb NOT NULL, saved_at timestamptz NOT NULL DEFAULT now());
-- Los datos del plan se cargan por separado y no se versionan en Git.
