import { deepEqual, equal, ok as assertOk } from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Pool } from "pg";
import {
  outboxDeliveryPolicy,
  outboxEntry,
  outboxEntryId,
  outboxMessageType,
  recordChange,
  recordChangeId,
  recordId,
  recordKind,
  recordReference,
  recordRevision,
} from "@kanbien/core/persistence";
import type { Queue, QueueMessage } from "@kanbien/core/queues";
import { causationId, err, isoDateTimeFromDate, uuid, type ISODateTime, ok } from "@kanbien/core/shared";
import { platformJobName } from "@kanbien/platform-contracts";
import { tenantId } from "@kanbien/core/tenancy";
import {
  createPlatformOutboxRelay, createPlatformSchedule,
  platformPersistenceError,
  platformPersistenceLeaseOwner,
  platformPersistenceMutation,
  type PlatformOutboxQueuePayload,
} from "@kanbien/platform-persistence";
import { acceptPlatformSmokeWorkItem, platformSmokeWorkItemId } from "../../../../../../../apps/platform-smoke/src/persistence/index";
import {
  createKanbienPlatformPostgreSqlSmokePersistence,
  kanbienPlatformSmokePostgreSqlMigration,
} from "../../../../../../../infra/04.deploy/03.product/entrypoints/kanbien-platform-postgresql-persistence";
import {
  createPostgreSqlMigrationRunner,
  createPostgreSqlPlatformOutboxStore,
  createPostgreSqlPlatformProcessingStore,
  createPostgreSqlPlatformScheduleStore,
  postgreSqlPersistenceConfiguration,
  postgreSqlFailureDiagnostic,
  postgreSqlPersistenceFoundationMigration,
  postgreSqlPlatformScheduleHandoffMigration,
  postgreSqlPlatformScheduleMigration,
  stagePostgreSqlTransactionStatement,
} from "../../src/index";
import { nodePoolAdapter } from "../../src/connection";

const schema = "platform_smoke";
const fixtureStart = new Date("2026-09-26T12:00:00.000Z");
// Only fixed, local labels may reach the disposable-test output.  A failed
// assertion still fails closed, while CI can identify the exercised boundary
// without serialising a PostgreSQL error (which can contain connection detail).
let integrationPhase = "initialization";

async function main(): Promise<void> {
  const environment = localFixtureEnvironment();
  integrationPhase = "fixture-authentication-ready";
  await waitForFixtureAuthentication(environment);
  integrationPhase = "diagnostic-engine-failures";
  await diagnosticEngineFailures(environment);
  const rawPool = new Pool({
    host: environment.host,
    port: environment.port,
    database: environment.database,
    user: "postgres",
    password: environment.password,
    max: 2,
    connectionTimeoutMillis: 5_000,
    ssl: false,
  });

  try {
    integrationPhase = "bootstrap-ownership-repeat";
    console.log("PostgreSQL disposable assertion phase: bootstrap ownership repeat.");
    await bootstrapOwnershipRepeat(environment, rawPool);
    const pool = nodePoolAdapter(rawPool);
    const configuration = required(postgreSqlPersistenceConfiguration({
      host: environment.host,
      port: environment.port,
      database: "postgres",
      schema,
      runtimeCredentialSecretReference: "arn:aws:secretsmanager:eu-west-1:000000000000:secret:local-postgresql-fixture",
      maximumPoolSize: 2,
      connectionTimeoutMs: 5_000,
      idleTimeoutMs: 10_000,
      statementTimeoutMs: 5_000,
      tls: { mode: "verify-full", certificateAuthoritySource: "injected" },
    }));
    const telemetry: unknown[] = [];
    const foundationMigration = postgreSqlPersistenceFoundationMigration(schema);
    const smokeMigration = kanbienPlatformSmokePostgreSqlMigration(schema);
    const scheduleMigration = postgreSqlPlatformScheduleMigration(schema, "v0003_platform_schedule");
    const scheduleHandoffMigration = postgreSqlPlatformScheduleHandoffMigration(schema, "v0004_platform_schedule_handoff");
    const migrations = [foundationMigration, smokeMigration, scheduleMigration, scheduleHandoffMigration];
    const migrationRunner = createPostgreSqlMigrationRunner(configuration, { pool }, "stage3-local");
    integrationPhase = "immutable-migrations";
    console.log("PostgreSQL disposable assertion phase: immutable migrations.");
    const applied = await migrationRunner.apply({ schema, migrations });
    equal(applied.ok, true, "The immutable migration manifest must apply to the disposable engine.");

    const changedChecksum = await migrationRunner.apply({
      schema,
      migrations: [foundationMigration, { ...smokeMigration, checksum: "f".repeat(64) }],
    });
    equal(changedChecksum.ok, false, "A changed checksum for an applied migration must fail closed.");
    if (!changedChecksum.ok) {
      equal(changedChecksum.error.code, "PLATFORM_PERSISTENCE_MIGRATION_CHECKSUM_MISMATCH");
    }
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_migration_history"`), 4);

    integrationPhase = "schedule-storage";
    console.log("PostgreSQL disposable assertion phase: schedule storage.");
    const schedule = required(createPlatformSchedule({
      // Keep this independent handoff after the relay fixture's oldest row.
      jobName: required(platformJobName("entity-smoke.test-entity.purge-expired")), dueAt: "2026-09-26T13:30:00+01:00",
    }, { generate: () => uuid("e1d06aac-3d17-4292-b9f3-1fe370772a5d") }));
    const scheduleStore = createPostgreSqlPlatformScheduleStore({ configuration, pool });
    const createdSchedule = await scheduleStore.create(schedule);
    equal(createdSchedule.ok, true);
    deepEqual(await scheduleStore.get(schedule.id), schedule);
    const scheduleOutbox = outboxEntry({ id: outboxEntryId("schedule-handoff-proof"),
      subject: recordReference({ kind: required(recordKind("platform.schedule")), id: required(recordId(String(schedule.id))) }),
      messageType: required(outboxMessageType("platform.schedule.due")),
      deliveryPolicy: required(outboxDeliveryPolicy("platform-short-idempotent-work.v1")), createdAt: schedule.dueAt });
    const handoff = await scheduleStore.handoverDue({ scheduleId: schedule.id, asOf: schedule.dueAt, outboxEntry: scheduleOutbox });
    equal(handoff.ok, true);
    if (!handoff.ok || handoff.value.disposition !== "outbox-created") throw new Error("Expected schedule handoff to create one outbox record.");
    equal(handoff.value.schedule.outboxEntryId, scheduleOutbox.id);
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_outbox" WHERE id = 'schedule-handoff-proof'`), 1);

    integrationPhase = "least-privilege-roles";
    console.log("PostgreSQL disposable assertion phase: least-privilege migration and runtime roles.");
    await rawPool.query({ text: "DO $$ BEGIN CREATE ROLE psmokemigrate LOGIN PASSWORD 'fixture-migration-password'; EXCEPTION WHEN duplicate_object THEN NULL; END $$" });
    await rawPool.query({ text: "DO $$ BEGIN CREATE ROLE psmokeruntime LOGIN PASSWORD 'fixture-runtime-password'; EXCEPTION WHEN duplicate_object THEN NULL; END $$" });
    await rawPool.query({ text: `ALTER SCHEMA "${schema}" OWNER TO psmokemigrate` });
    await rawPool.query({ text: `GRANT CONNECT ON DATABASE postgres TO psmokeruntime; GRANT USAGE ON SCHEMA "${schema}" TO psmokeruntime; GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA "${schema}" TO psmokeruntime` });
    await rawPool.query({ text: `SET ROLE psmokemigrate; ALTER DEFAULT PRIVILEGES IN SCHEMA "${schema}" GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO psmokeruntime; RESET ROLE` });
    const runtimePool = new Pool({
      host: environment.host,
      port: environment.port,
      database: environment.database,
      user: "psmokeruntime",
      password: "fixture-runtime-password",
      max: 1,
      connectionTimeoutMillis: 5_000,
      ssl: false,
    });
    try {
      await runtimePool.query({ text: `INSERT INTO "${schema}"."platform_smoke_work_item" (id, state, revision, accepted_at) VALUES ($1, 'accepted', 1, CURRENT_TIMESTAMP)`, values: ["runtime-dml-proof"] });
      await runtimePool.query({ text: `DELETE FROM "${schema}"."platform_smoke_work_item" WHERE id = $1`, values: ["runtime-dml-proof"] });
      let ddlRejected = false;
      try {
        await runtimePool.query({ text: `CREATE TABLE "${schema}"."runtime_ddl_must_fail" (id text)` });
      } catch {
        ddlRejected = true;
      }
      equal(ddlRejected, true, "The runtime role must retain DML access while being unable to create schema objects.");
    } finally {
      await runtimePool.end();
    }

    integrationPhase = "bootstrap-effects-reconciliation";
    console.log("PostgreSQL disposable assertion phase: bootstrap-effect read-only reconciliation.");
    await bootstrapEffectsReadOnlyReconciliation(environment, rawPool);

    const smokePersistence = createKanbienPlatformPostgreSqlSmokePersistence({
      configuration,
      pool,
      telemetry: (observation) => telemetry.push(observation),
    });
    const atomicWorkItemId = required(platformSmokeWorkItemId("synthetic-work-item-atomic"));
    integrationPhase = "atomic-state-lineage-outbox";
    console.log("PostgreSQL disposable assertion phase: atomic state, lineage, and outbox.");
    const accepted = await acceptPlatformSmokeWorkItem({
      id: atomicWorkItemId,
      acceptedAt: at(0),
      causationId: causationId("synthetic-cause-atomic"),
    }, smokePersistence);
    equal(accepted.ok, true, "The smoke capability must atomically write state, lineage, and an outbox obligation.");
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_smoke_work_item"`), 1);
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_record_change"`), 1);
    // The schedule-storage proof already owns one unrelated outbox row.
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_outbox" WHERE subject_id = $1`, [String(atomicWorkItemId)]), 1);
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_outbox" WHERE id = 'schedule-handoff-proof'`), 1);
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_outbox"`), 2);

    const rollbackId = "synthetic-work-item-rollback";
    integrationPhase = "atomic-rollback";
    console.log("PostgreSQL disposable assertion phase: atomic rollback.");
    const rollback = await smokePersistence.atomicWriter.run(async (scope) => {
      const participant = stagePostgreSqlTransactionStatement(scope.transaction, {
        text: `INSERT INTO "${schema}"."platform_smoke_work_item" (id, state, revision, accepted_at) VALUES ($1, 'accepted', 1, $2)`,
        values: [rollbackId, at(1)],
      });
      if (!participant.ok) return participant;
      const staged = await scope.stage(testMutation(rollbackId, at(1), "synthetic-tenant-a"));
      if (!staged.ok) return staged;
      return err(platformPersistenceError({
        code: "PLATFORM_PERSISTENCE_INVALID_MUTATION",
        defaultMessage: "The disposable fixture intentionally rolls this transaction back.",
        messageKey: "platform.persistence.fixture.rollback",
      }));
    });
    equal(rollback.ok, false, "A failed atomic operation must roll all participants back.");
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_smoke_work_item" WHERE id = $1`, [rollbackId]), 0);
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_record_change" WHERE record_id = $1`, [rollbackId]), 0);
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."platform_outbox" WHERE subject_id = $1`, [rollbackId]), 0);

    integrationPhase = "optimistic-concurrency";
    console.log("PostgreSQL disposable assertion phase: optimistic concurrency.");
    const updated = await rawPool.query({
      text: `UPDATE "${schema}"."platform_smoke_work_item" SET revision = $1 WHERE id = $2 AND revision = $3 RETURNING revision`,
      values: [2, String(atomicWorkItemId), 1],
    });
    equal(updated.rowCount, 1, "The current revision must permit one update.");
    const stale = await rawPool.query({
      text: `UPDATE "${schema}"."platform_smoke_work_item" SET revision = $1 WHERE id = $2 AND revision = $3 RETURNING revision`,
      values: [3, String(atomicWorkItemId), 1],
    });
    equal(stale.rowCount, 0, "A stale optimistic-concurrency revision must update no record.");

    integrationPhase = "tenant-predicate-isolation";
    console.log("PostgreSQL disposable assertion phase: tenant predicate isolation.");
    await rawPool.query({
      text: `CREATE TABLE "${schema}"."synthetic_tenant_item" (tenant_id text NOT NULL, id text NOT NULL, state text NOT NULL, PRIMARY KEY (tenant_id, id))`,
    });
    await rawPool.query({
      text: `INSERT INTO "${schema}"."synthetic_tenant_item" (tenant_id, id, state) VALUES ($1, $2, 'accepted')`,
      values: ["synthetic-tenant-a", "synthetic-tenant-record"],
    });
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."synthetic_tenant_item" WHERE tenant_id = $1 AND id = $2`, ["synthetic-tenant-b", "synthetic-tenant-record"]), 0);
    equal((await rawPool.query({
      text: `UPDATE "${schema}"."synthetic_tenant_item" SET state = 'updated' WHERE tenant_id = $1 AND id = $2`,
      values: ["synthetic-tenant-b", "synthetic-tenant-record"],
    })).rowCount, 0);
    equal((await rawPool.query({
      text: `DELETE FROM "${schema}"."synthetic_tenant_item" WHERE tenant_id = $1 AND id = $2`,
      values: ["synthetic-tenant-b", "synthetic-tenant-record"],
    })).rowCount, 0);
    equal(await count(rawPool, `SELECT COUNT(*)::integer AS count FROM "${schema}"."synthetic_tenant_item" WHERE tenant_id = $1 AND id = $2`, ["synthetic-tenant-a", "synthetic-tenant-record"]), 1);

    integrationPhase = "outbox-lease-fencing";
    console.log("PostgreSQL disposable assertion phase: outbox lease fencing.");
    const outbox = createPostgreSqlPlatformOutboxStore({ configuration, pool });
    const fencedEntry = testMutation("synthetic-fenced-record", at(4), "synthetic-tenant-a").outboxEntry;
    equal((await outbox.create(fencedEntry)).ok, true);
    const ownerOne = required(platformPersistenceLeaseOwner("fixture-owner-one"));
    const ownerTwo = required(platformPersistenceLeaseOwner("fixture-owner-two"));
    const firstClaim = await outbox.claim({ id: fencedEntry.id, owner: ownerOne, acquiredAt: at(4), leaseDurationMs: 1_000 });
    equal(firstClaim.ok, true);
    const firstFence = claimedFence(firstClaim);
    const secondClaim = await outbox.claim({ id: fencedEntry.id, owner: ownerTwo, acquiredAt: at(6), leaseDurationMs: 1_000 });
    equal(secondClaim.ok, true);
    const secondFence = claimedFence(secondClaim);
    equal(Number(secondFence) > Number(firstFence), true, "A later claimant must receive a higher fence.");
    const staleCompletion = await outbox.markPublished({ id: fencedEntry.id, fence: firstFence, publishedAt: at(6.5) });
    equal(staleCompletion.ok, false, "An expired claimant must not publish behind a newer fence.");
    if (!staleCompletion.ok) equal(staleCompletion.error.code, "PLATFORM_PERSISTENCE_STALE_FENCE");
    equal((await outbox.markPublished({ id: fencedEntry.id, fence: secondFence, publishedAt: at(6.5) })).ok, true);

    integrationPhase = "relay-ordering";
    console.log("PostgreSQL disposable assertion phase: relay ordering.");
    const relayEntry = testMutation("synthetic-relay-record", at(-1), "synthetic-tenant-a").outboxEntry;
    equal((await outbox.create(relayEntry)).ok, true);
    const queue = inMemoryQueue();
    const relay = createPlatformOutboxRelay({
      outbox,
      queue,
      owner: ownerOne,
      leaseDurationMs: 1_000,
      clock: { now: () => new Date(fixtureStart.getTime() + 8_000) },
    });
    const relayed = await relay.runOnce();
    equal(relayed.ok, true);
    if (relayed.ok) equal(relayed.value.status, "published", "The local relay must send before it marks the outbox entry published.");
    equal(queue.messages.length, 1, "The relay must emit only one minimal queue envelope.");
    equal((await outbox.get(relayEntry.id))?.state, "published");

    integrationPhase = "worker-processing-fence";
    console.log("PostgreSQL disposable assertion phase: worker processing fence.");
    const processing = createPostgreSqlPlatformProcessingStore({ configuration, pool });
    const processingFirstClaim = await processing.claim({ outboxEntryId: relayEntry.id, owner: ownerOne, acquiredAt: at(10), leaseDurationMs: 1_000 });
    equal(processingFirstClaim.ok, true);
    const processingFirstFence = claimedFence(processingFirstClaim);
    const processingSecondClaim = await processing.claim({ outboxEntryId: relayEntry.id, owner: ownerTwo, acquiredAt: at(12), leaseDurationMs: 1_000 });
    equal(processingSecondClaim.ok, true);
    const processingSecondFence = claimedFence(processingSecondClaim);
    const staleWorker = await processing.complete({ outboxEntryId: relayEntry.id, fence: processingFirstFence, outcome: "succeeded", completedAt: at(12.5) });
    equal(staleWorker.ok, false, "A stale worker must not complete behind the newest processing fence.");
    if (!staleWorker.ok) equal(staleWorker.error.code, "PLATFORM_PERSISTENCE_STALE_FENCE");
    equal((await processing.complete({ outboxEntryId: relayEntry.id, fence: processingSecondFence, outcome: "succeeded", completedAt: at(12.5) })).ok, true);

    integrationPhase = "telemetry-safety";
    console.log("PostgreSQL disposable assertion phase: telemetry safety.");
    const telemetryText = JSON.stringify(telemetry);
    equal(telemetryText.includes(environment.password), false, "Normal telemetry must not contain the fixture password.");
    equal(telemetryText.includes("synthetic-tenant-a"), false, "Normal telemetry must not contain a tenant identifier.");
    console.log("PostgreSQL disposable integration proof passed.");
  } finally {
    await rawPool.end();
  }
}

async function waitForFixtureAuthentication(environment: ReturnType<typeof localFixtureEnvironment>): Promise<void> {
  // `pg_isready` establishes that the postmaster accepts probes, not that a
  // freshly created container has reached a stable password-authentication
  // boundary. Establish that boundary with the real driver before testing a
  // deliberately rejected password. Bounded retries only cover fixture start;
  // they never turn an expected diagnostic assertion into a pass.
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const pool = new Pool({
      host: environment.host,
      port: environment.port,
      database: environment.database,
      user: "postgres",
      password: environment.password,
      max: 1,
      connectionTimeoutMillis: 1_000,
      ssl: false,
    });
    try {
      const client = await pool.connect();
      client.release();
      return;
    } catch {
      // The fixture is still starting. Provider detail is deliberately not
      // emitted because it can contain connection material.
    } finally {
      await pool.end();
    }
    await new Promise<void>((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("The disposable PostgreSQL fixture did not reach authenticated readiness.");
}

async function bootstrapOwnershipRepeat(environment: ReturnType<typeof localFixtureEnvironment>, rawPool: Pool): Promise<void> {
  const administrator = "rdsbootstrapadmin";
  const migration = "psmoke_bootstrap_migrate";
  const runtime = "psmoke_bootstrap_runtime";
  const bootstrapSchema = "bootstrap_repeat_proof";
  await rawPool.query({ text: `CREATE ROLE ${administrator} LOGIN CREATEROLE PASSWORD 'fixture-admin-password'` });
  await rawPool.query({ text: `GRANT CONNECT, CREATE, TEMPORARY ON DATABASE postgres TO ${administrator}` });
  const adminPool = new Pool({ host: environment.host, port: environment.port, database: environment.database, user: administrator, password: "fixture-admin-password", max: 1, connectionTimeoutMillis: 5_000, ssl: false });
  try {
    for (let pass = 0; pass < 2; pass += 1) {
      await adminPool.query({ text: `DO $$ BEGIN CREATE ROLE ${migration} LOGIN; EXCEPTION WHEN duplicate_object THEN NULL; END $$` });
      await adminPool.query({ text: `DO $$ BEGIN CREATE ROLE ${runtime} LOGIN; EXCEPTION WHEN duplicate_object THEN NULL; END $$` });
      await adminPool.query({ text: `GRANT CONNECT, CREATE, TEMPORARY ON DATABASE postgres TO ${migration}` });
      await adminPool.query({ text: `GRANT CONNECT ON DATABASE postgres TO ${runtime}` });
      await adminPool.query({ text: `GRANT ${migration} TO CURRENT_USER` });
      await adminPool.query({ text: `CREATE SCHEMA IF NOT EXISTS ${bootstrapSchema} AUTHORIZATION ${migration}` });
      await adminPool.query({ text: `GRANT USAGE ON SCHEMA ${bootstrapSchema} TO ${runtime}` });
    }
  } finally { await adminPool.end(); }
  const ownership = await rawPool.query<{ owner: string }>({ text: `SELECT n.nspowner::regrole::text AS owner FROM pg_namespace n WHERE n.nspname = '${bootstrapSchema}'` });
  equal(ownership.rows[0]?.owner, migration, "Bootstrap must retain migration-schema ownership after a repeat.");
  const runtimePool = new Pool({ host: environment.host, port: environment.port, database: environment.database, user: runtime, password: "fixture-runtime-password", max: 1, connectionTimeoutMillis: 5_000, ssl: false });
  try {
    let rejected = false;
    try { await runtimePool.query({ text: `CREATE TABLE ${bootstrapSchema}.runtime_must_not_create (id text)` }); } catch { rejected = true; }
    equal(rejected, true, "Runtime must not receive schema CREATE through bootstrap.");
  } finally { await runtimePool.end(); }
}

async function bootstrapEffectsReadOnlyReconciliation(environment: ReturnType<typeof localFixtureEnvironment>, rawPool: Pool): Promise<void> {
  await rawPool.query({ text: "CREATE DATABASE platformsmoke" });
  const targetPool = new Pool({ host: environment.host, port: environment.port, database: "platformsmoke", user: "postgres", password: environment.password, max: 1, connectionTimeoutMillis: 5_000, ssl: false });
  try {
    await targetPool.query({ text: "DO $$ BEGIN CREATE ROLE psmokemigrate LOGIN PASSWORD 'fixture-migration-password'; EXCEPTION WHEN duplicate_object THEN NULL; END $$" });
    await targetPool.query({ text: "DO $$ BEGIN CREATE ROLE psmokeruntime LOGIN PASSWORD 'fixture-runtime-password'; EXCEPTION WHEN duplicate_object THEN NULL; END $$" });
    await targetPool.query({ text: "GRANT CONNECT, CREATE, TEMPORARY ON DATABASE platformsmoke TO psmokemigrate" });
    await targetPool.query({ text: "GRANT CONNECT ON DATABASE platformsmoke TO psmokeruntime" });
    await targetPool.query({ text: "GRANT psmokemigrate TO CURRENT_USER" });
    await targetPool.query({ text: "CREATE SCHEMA platform_smoke AUTHORIZATION psmokemigrate" });
    await targetPool.query({ text: "SET ROLE psmokemigrate" });
    await targetPool.query({ text: "CREATE TABLE platform_smoke.bootstrap_effects_probe (id text)" });
    await targetPool.query({ text: "RESET ROLE" });
    await targetPool.query({ text: "GRANT USAGE ON SCHEMA platform_smoke TO psmokeruntime" });
    await targetPool.query({ text: "GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA platform_smoke TO psmokeruntime" });
    await targetPool.query({ text: "BEGIN TRANSACTION READ ONLY" });
    let writeRejected = false;
    try {
      await targetPool.query({ text: "CREATE TABLE platform_smoke.read_only_must_reject (id text)" });
    } catch {
      writeRejected = true;
    }
    equal(writeRejected, true, "The reconciliation transaction must reject a database write.");
    const result = await targetPool.query<Record<string, boolean>>({
      text: "SELECT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'psmokemigrate') AS migration_role_exists, EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'psmokeruntime') AS runtime_role_exists, pg_has_role(current_user, 'psmokemigrate', 'MEMBER') AS bootstrap_has_migration_membership, has_database_privilege('psmokemigrate', 'platformsmoke', 'CONNECT') AS migration_database_connect, has_database_privilege('psmokemigrate', 'platformsmoke', 'CREATE') AS migration_database_create, has_database_privilege('psmokemigrate', 'platformsmoke', 'TEMPORARY') AS migration_database_temporary, has_database_privilege('psmokeruntime', 'platformsmoke', 'CONNECT') AS runtime_database_connect, EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'platform_smoke') AS schema_exists, EXISTS (SELECT 1 FROM pg_namespace n JOIN pg_roles r ON r.oid = n.nspowner WHERE n.nspname = 'platform_smoke' AND r.rolname = 'psmokemigrate') AS schema_owned_by_migration, has_schema_privilege('psmokeruntime', 'platform_smoke', 'USAGE') AS runtime_schema_usage, NOT has_schema_privilege('psmokeruntime', 'platform_smoke', 'CREATE') AS runtime_schema_create_restricted, COALESCE((SELECT bool_and(has_table_privilege('psmokeruntime', c.oid, 'SELECT, INSERT, UPDATE, DELETE')) FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace WHERE n.nspname = 'platform_smoke' AND c.relkind IN ('r','p','v','m','f')), true) AS runtime_existing_table_dml",
    });
    await targetPool.query({ text: "ROLLBACK" });
    equal(result.rows.length, 1, "The fixed reconciliation query must return exactly one allowlisted fact set.");
    equal(Object.values(result.rows[0] ?? {}).every((value) => value === true), true, "The provisioned roles, grants, ownership, and restrictions must be recognized.");
  } finally {
    await targetPool.end();
  }
}

function localFixtureEnvironment(): { readonly host: string; readonly port: number; readonly database: string; readonly password: string } {
  const host = process.env["POSTGRESQL_INTEGRATION_HOST"];
  const port = Number(process.env["POSTGRESQL_INTEGRATION_PORT"]);
  const database = process.env["POSTGRESQL_INTEGRATION_DATABASE"];
  const password = process.env["POSTGRESQL_INTEGRATION_PASSWORD"] ?? passwordFromFixtureFile(process.env["POSTGRESQL_INTEGRATION_PASSWORD_FILE"]);
  if (host === undefined || !Number.isInteger(port) || port < 1 || database === undefined || password === undefined || password.length === 0) {
    throw new Error("The disposable PostgreSQL fixture environment is incomplete.");
  }
  return { host, port, database, password };
}

function passwordFromFixtureFile(path: string | undefined): string | undefined {
  if (path === undefined) return undefined;
  const match = /^POSTGRES_PASSWORD=([^\r\n]+)\r?\n?$/.exec(readFileSync(path, "utf8"));
  return match?.[1];
}

function at(seconds: number): ISODateTime {
  return isoDateTimeFromDate(new Date(fixtureStart.getTime() + (seconds * 1_000)));
}

function testMutation(recordValue: string, occurredAt: ISODateTime, syntheticTenant: string) {
  const record = recordReference({
    kind: required(recordKind("platform-smoke.work-item")),
    id: required(recordId(recordValue)),
  });
  const change = required(recordChange({
    id: recordChangeId(`synthetic-change-${recordValue}`),
    record,
    revision: required(recordRevision(1)),
    action: "created",
    occurredAt,
    tenantId: tenantId(syntheticTenant),
    causationId: causationId(`synthetic-cause-${recordValue}`),
  }));
  return required(platformPersistenceMutation({
    recordChange: change,
    outboxEntry: outboxEntry({
      id: outboxEntryId(`synthetic-outbox-${recordValue}`),
      subject: record,
      messageType: required(outboxMessageType("platform-smoke.work-item.accepted")),
      deliveryPolicy: required(outboxDeliveryPolicy("platform-short-idempotent-work.v1")),
      createdAt: occurredAt,
      tenantId: tenantId(syntheticTenant),
      causationId: causationId(`synthetic-cause-${recordValue}`),
    }),
  }));
}

function claimedFence(result: Awaited<ReturnType<ReturnType<typeof createPostgreSqlPlatformOutboxStore>["claim"]>> | Awaited<ReturnType<ReturnType<typeof createPostgreSqlPlatformProcessingStore>["claim"]>>) {
  if (!result.ok || result.value.disposition !== "claimed" || result.value.record.lease === undefined) {
    throw new Error("The fixture expected a successful active claim.");
  }
  return result.value.record.lease.fence;
}

function inMemoryQueue(): Queue<PlatformOutboxQueuePayload> & { readonly messages: QueueMessage<PlatformOutboxQueuePayload>[] } {
  const messages: QueueMessage<PlatformOutboxQueuePayload>[] = [];
  return {
    messages,
    async send(message) {
      messages.push(message);
      return ok(undefined);
    },
  };
}

async function count(pool: Pool, text: string, values?: readonly unknown[]): Promise<number> {
  const result = await pool.query<{ readonly count: number }>({ text, ...(values === undefined ? {} : { values: [...values] }) });
  const row = result.rows[0];
  if (row === undefined) throw new Error("The fixture count query returned no row.");
  return Number(row.count);
}

function required<TValue>(result: { readonly ok: true; readonly value: TValue } | { readonly ok: false }): TValue {
  if (!result.ok) throw new Error("A fixed disposable PostgreSQL fixture value was invalid.");
  return result.value;
}

main().catch(() => {
  console.error(`PostgreSQL disposable integration proof failed safely during ${integrationPhase}.`);
  process.exitCode = 1;
});

async function diagnosticEngineFailures(environment: { host: string; port: number; database: string; password: string }): Promise<void> {
  const options = { host: environment.host, port: environment.port, database: environment.database, user: "postgres", password: environment.password, ssl: false as const, connectionTimeoutMillis: 1_000 };
  for (const [override, classification, codeStatus] of [[{ password: "synthetic-wrong-password" }, "authentication_rejected", "recognized"], [{ database: "synthetic_absent_database" }, "content_unavailable", "recognized"], [{ password: async () => undefined as unknown as string }, "authentication_material_invalid", "absent"]] as const) {
    integrationPhase = `diagnostic-${classification}`;
    const pool = nodePoolAdapter(new Pool({ ...options, ...override }));
    try {
      let failure: unknown;
      try { const client = await pool.connect(); client.release(); } catch (error) { failure = error; }
      const diagnostic = postgreSqlFailureDiagnostic(failure);
      // Emit the already allowlisted diagnostic descriptor, not the provider
      // error. This makes a hosted-fixture disagreement actionable without
      // leaking a password, host, SQLSTATE message, or connection string.
      console.log(JSON.stringify({
        event: "postgresql-disposable-diagnostic-observed",
        scenario: classification,
        facts: diagnostic.facts,
        connection_rejected: failure !== undefined,
      }));
      equal(diagnostic.facts.classification, classification);
      equal(diagnostic.facts.phase, "pool_connect"); equal(diagnostic.facts.code_status, codeStatus);
      assertOk(diagnostic.facts.elapsed_ms !== null && diagnostic.facts.elapsed_ms >= 0);
      equal(JSON.stringify(diagnostic).includes(environment.password), false);
      equal(JSON.stringify(diagnostic).includes("SASL:"), false);
      if (classification === "authentication_material_invalid") equal(diagnostic.failureKind, "configuration");
    } finally { await pool.end(); }
  }
  integrationPhase = "diagnostic-query-timeout";
  const pool = nodePoolAdapter(new Pool({ ...options, options: "-c statement_timeout=50" }));
  try {
    const client = await pool.connect();
    try {
      let failure: unknown;
      try { await client.query({ text: "SELECT pg_sleep(0.2)" }); } catch (error) { failure = error; }
      const diagnostic = postgreSqlFailureDiagnostic(failure);
      equal(diagnostic.facts.classification, "query_canceled"); equal(diagnostic.facts.phase, "query");
      assertOk(diagnostic.facts.elapsed_ms !== null && diagnostic.facts.elapsed_ms >= 20);
    } finally { client.release(); }
  } finally { await pool.end(); }
  console.log("PostgreSQL disposable authentication, missing-database and query-timeout diagnostics passed.");
}
