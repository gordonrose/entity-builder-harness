#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.library.aws.snapshot-execution
#   version: 1
#   status: draft
#   created_on: "2026-11-15"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.provider-outcomes
#   disciplines: [security, sre]
#   kind: script
#   purpose: Share reserved single snapshot submission while callers retain source ownership, chronology and observation policy.
#   portability: {class: reusable, targets: [entity-builder]}
#   effects: [network, writes-files]
#   used_by:
#   - id: deploy.library.entity-smoke.resource-control
#     path: scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/entity-smoke/controls-and-readiness/implementation/resource-control.py
"""No retries, deletion authority, missing-object adoption or completion store."""
import re


class SnapshotFailure(Exception):
    def __init__(self, code, provider_code=None):
        super().__init__(code)
        self.code, self.provider_code = code, provider_code


class ProviderFailure(Exception):
    def __init__(self, code):
        super().__init__(code)
        self.code = code


def valid_database_facts(fields):
    return (isinstance(fields, dict) and set(fields) == {"resource_id", "allocated_gib", "instance_class", "backup_days", "log_exports"}
        and isinstance(fields["resource_id"], str) and re.fullmatch(r"db-[A-Za-z0-9]+", fields["resource_id"]) is not None
        and isinstance(fields["instance_class"], str) and re.fullmatch(r"db\.[a-z0-9]+\.[a-z0-9]+", fields["instance_class"]) is not None
        and type(fields["allocated_gib"]) is int and 0 < fields["allocated_gib"] <= 65536
        and type(fields["backup_days"]) is int and 0 <= fields["backup_days"] <= 35
        and isinstance(fields["log_exports"], list) and len(fields["log_exports"]) <= 3
        and all(isinstance(item, str) and item in {"postgresql", "iam-db-auth-error", "upgrade"} for item in fields["log_exports"]))


def database_facts(value):
    """Safe technical facts for retained native observations, never pricing."""
    if not isinstance(value, dict): return None
    fields = {"resource_id": value.get("DbiResourceId"), "allocated_gib": value.get("AllocatedStorage"),
        "instance_class": value.get("DBInstanceClass"), "backup_days": value.get("BackupRetentionPeriod"),
        "log_exports": value.get("EnabledCloudwatchLogsExports")}
    return {**fields, "log_exports": sorted(fields["log_exports"])} if valid_database_facts(fields) else None


def create(provider, store, *, phase, request, arguments, precondition,
           validate_reservation, observe, passthrough=(), reserve=None):
    # A source-owned admission callback may wrap the same native reservation;
    # it cannot replace the provider token or make an existing original fresh.
    previous = store.read(phase, request) if reserve is not None else None
    reservation, fresh = (store.reserve(phase, request) if reserve is None else reserve())
    if reserve is not None and (type(fresh) is not bool or previous is not None and fresh
            or store.read(phase, request) != reservation):
        raise SnapshotFailure("reservation-not-retained")
    validate_reservation(reservation)
    if fresh:
        precondition(reservation)
        parameters = arguments(reservation)
        try: provider("rds", "create-db-snapshot", **parameters)
        except passthrough: raise
        except Exception as failure:
            raise SnapshotFailure("submission-uncertain",
                failure.code if isinstance(failure, ProviderFailure) else None) from None
    return observe(reservation, fresh)
