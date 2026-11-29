export const designSystemMigrations=[{id:'v0002_design_systems',statements:[
 {text:'CREATE TABLE __SCHEMA__.design_system (design_system_id text PRIMARY KEY, revision bigint NOT NULL CHECK (revision > 0), settings jsonb NOT NULL, updated_by text NOT NULL, updated_at timestamptz NOT NULL)'},
 {text:'CREATE TABLE __SCHEMA__.design_system_revision (design_system_id text NOT NULL REFERENCES __SCHEMA__.design_system(design_system_id), revision bigint NOT NULL, settings jsonb NOT NULL, actor text NOT NULL, changed_at timestamptz NOT NULL, PRIMARY KEY (design_system_id,revision))'},
 {text:'CREATE TABLE __SCHEMA__.published_design_system (design_system_id text NOT NULL, version bigint NOT NULL, document jsonb NOT NULL, published_by text NOT NULL, published_at timestamptz NOT NULL, PRIMARY KEY (design_system_id,version), FOREIGN KEY (design_system_id,version) REFERENCES __SCHEMA__.design_system_revision(design_system_id,revision))'},
]}] as const;
