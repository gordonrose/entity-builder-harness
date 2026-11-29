#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.library.environment-sessions.setup
#   version: 5
#   status: draft
#   created_on: "2026-11-28"
#   updated_on: "2026-11-29"
#   layer: 04.deploy
#   domain: deployment.environment-lifecycle
#   disciplines: [architecture, security, sre]
#   kind: script
#   purpose: Prepare exact session cleanup infrastructure and arm independent expiry before normal application deployment.
#   portability: {class: reusable, targets: [entity-builder]}
#   effects: [network, writes-files]
#   used_by:
#   - id: deploy.command.environment-sessions
#     path: scripts/04.deploy/lifecycle/60-run/capabilities/environment-sessions/script.py
"""Trusted setup composition, not a general-purpose CloudFormation transport.

Only this source's records/control stacks can be created; no updates. Retirement
requires completed application cleanup or separately proved unused setup,
original custody, native control fingerprint and exact stack ARN.
Shared application transport still requires its exact delegated execution role.
Every mutation uses existing retained intent and single-submission mechanics.
"""
from datetime import datetime, timezone
from copy import deepcopy
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import re
import subprocess
import time
import uuid
import zipfile


def module(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    loaded = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(loaded)
    return loaded


NATIVE = module("session_setup_native", Path(__file__).with_name("aws.py"))
ROOT = Path(__file__).resolve().parents[6]
OWNER = module("session_setup_owner", ROOT / "scripts/04.deploy/shared/provider-adapters/aws/environment_sessions.py")


class SetupFailure(Exception):
    def __init__(self, reason):
        self.code = "environment-session-setup-" + reason
        super().__init__(self.code)


def require(condition, reason):
    if not condition:
        raise SetupFailure(reason)


class SetupStore(OWNER.RESERVATIONS.ImmutableReservationStore):
    schema, operation_prefix = "deploy/environment-session-setup-operation/v1", "session-setup-"

    def path_for(self, phase, request):
        require(phase in ("prepare", "execute", "upload", "arm", "stop", "delete")
            and isinstance(request, dict) and request.get("stage") in ("records", "control", "source", "expiry", "cleanup", "retire", "empty-review")
            and len(OWNER.RESERVATIONS.canonical(request)) <= OWNER.RECORDS.LIMIT, "reservation-invalid")
        return self.root / (request["stage"] + "-" + phase + ".json")

    def validate_time(self, value):
        OWNER.RECORDS.checked_time(value)


class Startup:
    def __init__(self, *, root, document, environment, retry_setup_execution=False):
        require(type(retry_setup_execution) is bool, "input-invalid")
        self.retry_setup_execution = retry_setup_execution
        require(isinstance(document, dict) and set(document) ==
            {"schema", "intent", "choices", "publications", "controller_publication"}
            and document["schema"] == "deploy/environment-session-start/v1"
            and isinstance(document["intent"], dict), "input-invalid")
        self.root, self.environment = Path(root), dict(environment)
        self.preparation = module("session_setup_preparation", self.root /
            "scripts/04.deploy/lifecycle/00-target-alignment/provider-adapters/aws/preparation-inputs.py")
        raw = document["intent"]
        require(raw.get("target") == "kanbien-core-platform"
            and raw.get("scope") in ("entity-smoke", "core-server-persistence")
            and not environment.get("CODEBUILD_BUILD_ARN"), "target-invalid")
        self.clock = lambda: int(datetime.now(timezone.utc).timestamp())
        self.plan = self.preparation.load_session_plan(self.root, raw["target"], raw["scope"], raw, self.clock(), 7200)
        binding = self.plan["binding"]
        self.binding = {name: getattr(binding.intent, name) for name in
            ("target", "scope", "session_id", "starts_at", "expires_at")}
        self.binding["source_inputs_sha256"] = binding.source_inputs_sha256
        self.configuration = self.preparation.load(self.root, raw["target"], raw["scope"])
        choices, selections, _ = OWNER.checked_session_inputs(self.plan,
            choices=document["choices"], publications=document["publications"])
        choices["private-network/v1"] = OWNER.FOUNDATION.private_network_choice_syntax(
            choices["private-network/v1"], self.configuration["region"])
        self.control = dict(self.plan["control"])
        self.realization = module("session_setup_realization", self.root /
            "scripts/04.deploy/operational-realization-gate/evidence.py")
        self.realization_contract = self.preparation.read_document(self.root,
            "infra/04.deploy/03.product/image/environment-session-controller/setup-realization-contract.v2.yml")
        try:
            require(self.realization.GATE.validate_contract(self.realization_contract) ==
                "environment-session-setup-control", "realization-contract-unconfirmed")
        except self.realization.GATE.ContractFailure:
            raise SetupFailure("realization-contract-unconfirmed") from None
        self.provider = OWNER.SESSION_CLI.SessionProvider(profile=self.configuration["profile"],
            region=self.configuration["region"], environment=self.environment)
        self.operator = NATIVE.operator_arn(self.provider, self.configuration["account"])
        self.store = SetupStore(self.root / ".cache/environment-session-setup" / binding.intent.session_id)
        self.command = {"schema": "deploy/environment-session-command/v1", "intent": raw,
            "source_inputs_sha256": binding.source_inputs_sha256,
            "choices": choices, "publications": selections}
        selection = document["controller_publication"]
        require(isinstance(selection, dict) and set(selection) == {"run_id", "source_revision"}
            and type(selection["run_id"]) is int and selection["run_id"] > 0
            and isinstance(selection["source_revision"], str)
            and re.fullmatch(r"[a-f0-9]{40}", selection["source_revision"]), "publication-invalid")
        publisher = module("session_setup_publication", self.root /
            "scripts/04.deploy/lifecycle/40-package/targets/kanbien-core-platform/environment-session-controller-package-custody/publication.py").PUBLISHER
        contract = self.preparation.read_document(self.root,
            "infra/04.deploy/03.product/image/environment-session-controller/image-contract.yml")
        paths = contract["source_paths"]
        publisher.run(["git", "merge-base", "--is-ancestor", selection["source_revision"], "HEAD"])
        if not retry_setup_execution:
            publisher.run(["git", "diff", "--quiet", selection["source_revision"], "--", *paths])
        require(not publisher.run(["git", "ls-files", "--others", "--exclude-standard", "--", *paths]), "source-uncommitted")
        b = publisher.binding
        pipeline = self.preparation.one(self.preparation.read_document(self.root,
            "infra/04.deploy/03.product/targets/kanbien-core-platform/40-package-custody/github-actions/pipeline-index.yml")["pipelines"],
            "id", b.pipeline, "pipeline")
        acquisition = pipeline["custody_acquisition"]
        publication = {"target": b.target, "account": b.account, "region": b.region,
            "candidate": contract["candidate_id"], "package": contract["id"], "program": contract["program_id"],
            "repository": b.repository, "repository_uri": b.uri,
            "repository_arn": "arn:aws:ecr:" + b.region + ":" + b.account + ":repository/" + b.repository,
            "pipeline": b.pipeline, "workflow": ".github/workflows/" + b.workflow,
            "source_repository": b.source_repository, "source_ref": publisher.source_selection()["acquisition"],
            "artifact_prefix": acquisition["artifact_prefix"], "receipt_member": acquisition["receipt_member"],
            "workflow_sha256": hashlib.sha256((self.root / ".github/workflows" / b.workflow).read_bytes()).hexdigest()}
        custody = module("session_setup_custody", self.root / "scripts/04.deploy/lifecycle/40-package/package-custody-receipt/acquire.py")
        checked = custody.acquire_custody(publication=publication, run_id=selection["run_id"],
            expected_source_revision=selection["source_revision"], aws_provider=self.provider)
        self.worker_image = b.uri + "@" + checked["receipt"]["image_digest"]
        names = publisher.run(["git", "ls-files", "-z", "--", *paths]).split("\0")
        self.source_files = tuple(self.root / name for name in names if name)
        self.source_artifact = self._source_artifact()
        self.custody = checked
        self.qualified = None
        self.ready = None
        if retry_setup_execution:
            # Only the operator sender changes. Keep the original signed worker
            # image and source-bound change set; qualify current operator bytes.
            self._qualify_operator_source()

    def _source_artifact(self):
        try:
            return self.realization.source_digest(self.root, self.source_files)
        except self.realization.EvidenceFailure as failure:
            raise SetupFailure(failure.code.removeprefix("realization-evidence-")) from None

    @classmethod
    def recovery(cls, *, root, document, environment, failed_expiry_fingerprint=None, stop_unused_expiry=False, empty_review=False):
        """Recover only original setup; backdated plan reading never admits work."""
        self = cls.__new__(cls)
        self.root, self.environment = Path(root), dict(environment)
        require(isinstance(document, dict) and document.get("schema") == "deploy/environment-session-start/v1"
            and isinstance(document.get("intent"), dict) and not environment.get("CODEBUILD_BUILD_ARN"), "input-invalid")
        intent = document["intent"]
        require(intent.get("target") == "kanbien-core-platform"
            and intent.get("scope") in ("entity-smoke", "core-server-persistence"), "target-invalid")
        self.recovery_only = True
        require(failed_expiry_fingerprint is None or isinstance(failed_expiry_fingerprint, str)
            and re.fullmatch(r"[a-f0-9]{64}", failed_expiry_fingerprint), "recovery-expiry-unconfirmed")
        self.failed_expiry_fingerprint = failed_expiry_fingerprint
        require(type(stop_unused_expiry) is bool and (not stop_unused_expiry or failed_expiry_fingerprint is not None),
            "recovery-expiry-unconfirmed")
        self.stop_unused_expiry = stop_unused_expiry
        require(type(empty_review) is bool and (not empty_review or stop_unused_expiry), "recovery-review-unconfirmed")
        self.empty_review = empty_review
        self.clock = lambda: int(datetime.now(timezone.utc).timestamp())
        self.preparation = module("session_recovery_preparation", self.root /
            "scripts/04.deploy/lifecycle/00-target-alignment/provider-adapters/aws/preparation-inputs.py")
        self.plan = self.preparation.load_session_plan(self.root, intent["target"], intent["scope"], intent, intent["starts_at"], 7200)
        binding = self.plan["binding"]
        self.binding = {name: getattr(binding.intent, name) for name in
            ("target", "scope", "session_id", "starts_at", "expires_at")}
        self.binding["source_inputs_sha256"] = binding.source_inputs_sha256
        self.configuration = self.preparation.load(self.root, intent["target"], intent["scope"])
        self.control = dict(self.plan["control"])
        self.store = SetupStore(self.root / ".cache/environment-session-setup" / self.binding["session_id"])
        self.realization = module("session_recovery_realization", self.root / "scripts/04.deploy/operational-realization-gate/evidence.py")
        self.realization_contract = self.preparation.read_document(self.root,
            "infra/04.deploy/03.product/image/environment-session-controller/setup-realization-contract.v2.yml")
        require(self.realization.GATE.validate_contract(self.realization_contract) ==
            "environment-session-setup-control", "realization-contract-unconfirmed")
        path = self.store.root / "control-prepare.json"
        OWNER.RESERVATIONS.no_symlinks(path)
        original = json.loads(path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)["request"]
        self.original_creation = self.store.read("execute", original)
        require(self.store.read("prepare", original) is not None and self.original_creation is not None
            and original.get("stage") == "control" and original.get("stack") == self.control["stack"]
            and original.get("parameters", {}).get("SessionId") == self.binding["session_id"], "recovery-custody-unconfirmed")
        self._qualify_operator_source()
        require(original["parameters"].get("SetupOperatorArn") == self.operator, "setup-authority-unconfirmed")
        self.records = OWNER.RECORDS.SessionRecords(bucket=original["parameters"]["Records"], key=self.control["record_key"],
            account=self.configuration["account"], region=self.configuration["region"], profile=self.configuration["profile"],
            environment=self.environment, binding=self.binding, guard=lambda *_: None, clock=self.clock)
        return self

    def recover_completion_records(self, *, finalize_cleanup=False):
        """Recover original terminal metadata; never replay an application effect."""
        require(getattr(self, "recovery_only", False) and type(finalize_cleanup) is bool, "recovery-not-selected")
        document = self.records.observe_existing()["document"]
        selected = tuple(stack for stack in self.plan["stack_order"] if stack in document["incarnations"])
        require(selected and selected == tuple(self.plan["stack_order"][:len(selected)])
            and (finalize_cleanup or len(selected) == 1), "recovery-custody-unconfirmed")
        keys = tuple(key for stack in selected for key in
            ("creation:" + stack + ":prepare", "creation:" + stack + ":execute", "delete:" + stack + ":delete"))
        terminal = []
        require(document["functional_result"] == {"status": "failed"}
            and document["state"] in ("sealed", "deleting", "completed")
            and set(document["operations"]) == set(keys)
            and set(document["incarnations"]) == set(selected), "recovery-custody-unconfirmed")
        for other in self.plan["stack_order"][len(selected):]:
            require(self._missing("describe-stacks", StackName=other) is None, "recovery-application-stack-present")
        for stack in selected:
            arn = document["incarnations"][stack]
            current = self.provider("cloudformation", "describe-stacks", StackName=arn)
            require(not current.get("NextToken") and len(current.get("Stacks", [])) == 1
                and current["Stacks"][0].get("StackId") == arn
                and current["Stacks"][0].get("StackName") == stack
                and current["Stacks"][0].get("StackStatus") == "DELETE_COMPLETE", "recovery-review-unconfirmed")
            members = self.provider("cloudformation", "list-stack-resources", StackName=arn)
            rows = members.get("StackResourceSummaries")
            require(isinstance(rows, list) and len(rows) == document["base"]["cleanup_shapes"][stack]["resource_count"]
                and not members.get("NextToken") and all(isinstance(row, dict)
                    and (row.get("ResourceStatus") == "DELETE_COMPLETE" or finalize_cleanup
                        and row.get("ResourceStatus") == "CREATE_FAILED" and not row.get("PhysicalResourceId"))
                    for row in rows), "recovery-review-unconfirmed")
            events = self.provider("cloudformation", "describe-stack-events", StackName=arn)
            require(not events.get("NextToken"), "recovery-review-unconfirmed")
            creation = "creation:" + stack + ":execute"
            created = document["operation_outcomes"].get(creation, {}).get("status")
            require(created == "CREATE_COMPLETE" or finalize_cleanup and stack == selected[-1]
                and created == "CREATE_FAILED", "execution-unconfirmed")
            for key, status in ((creation, created), ("delete:" + stack + ":delete", "DELETE_COMPLETE")):
                reserved = document["operations"][key]
                outcome = document["operation_outcomes"].get(key)
                require(isinstance(outcome, dict) and outcome.get("status") == status
                    and outcome.get("request_sha256") == reserved["request_sha256"]
                    and any(row.get("ResourceStatus") == status and row.get("LogicalResourceId") == stack
                        and row.get("ResourceType") == "AWS::CloudFormation::Stack" for row in
                        OWNER.CHANGE_SETS.execution_events(events, reserved["operation_id"], arn)), "execution-unconfirmed")
                terminal.append((key, "failed" if status == "CREATE_FAILED" else "succeeded"))
        control_source = self.provider("cloudformation", "get-template", StackName=self.control["stack"],
            TemplateStage="Original").get("TemplateBody")
        control_source = OWNER.CF.template(control_source) if isinstance(control_source, str) else control_source
        original = self.original_creation["request"]
        require(hashlib.sha256(OWNER.RESERVATIONS.canonical(control_source)).hexdigest() == original["template_sha256"],
            "recovery-custody-unconfirmed")
        self._completed_gate(original, self.original_creation, len(control_source["Resources"]))
        qualified = NATIVE.NativeControl(root=self.root, configuration=self.configuration, binding=self.binding,
            control=self.control, owner=OWNER, provider=self.provider, _source=control_source,
            _original_fingerprint=document["base"]["provider_facts"]["qualified-session-control/v1"])
        require(qualified.parameters == original["parameters"] and self._source_artifact() == self.source_artifact,
            "recovery-custody-unconfirmed")
        if finalize_cleanup:
            qualified.activate("requester")
            require(self._builds_complete(qualified), "recovery-work-observation-unconfirmed")
            records = OWNER.RECORDS.SessionRecords(bucket=self.records.bucket, key=self.records.key,
                account=self.configuration["account"], region=self.configuration["region"], profile=self.configuration["profile"],
                environment=self.environment, binding=self.binding, guard=qualified.guard, clock=self.clock)
            qualified.records = records
            for key, status in terminal:
                reserved = document["operations"][key]
                qualified.observe_operation_completion({"binding": self.binding, "reservation": reserved, "request": reserved["request"],
                    "source_plan_sha256": document["base"]["source_plan_sha256"], "gate_facts": {"status": status}})
            def read(service, operation, **arguments):
                require(operation.startswith(("get-", "describe-", "list-", "batch-get-")), "recovery-operation-prohibited")
                return self.provider(service, operation, **arguments)
            operations = OWNER.SessionOperations(self.plan, records, provider=read, preflight=qualified.cleanup_record_preflight,
                source_root=self.root, approved_max_duration_seconds=7200,
                qualified_facts={"qualified-session-control/v1": qualified.fingerprint}, completion=qualified.observe_operation_completion)
            result = operations.complete_cleanup()
            require(result.get("status") == "completed", "cleanup-record-unconfirmed")
            return True
        # Use only the original foreground role's existing own-session metadata
        # rights. Temporary credentials remain in memory and are never reported.
        assumed = self.provider("sts", "assume-role", RoleArn=qualified.roles["ForegroundRole"],
            RoleSessionName="environment-session-completion-recovery", DurationSeconds=900)
        credentials = assumed.get("Credentials")
        require(isinstance(credentials, dict) and all(isinstance(credentials.get(name), str) and credentials[name]
            for name in ("AccessKeyId", "SecretAccessKey", "SessionToken")), "setup-authority-unconfirmed")
        environment = {**self.environment, "AWS_ACCESS_KEY_ID": credentials["AccessKeyId"],
            "AWS_SECRET_ACCESS_KEY": credentials["SecretAccessKey"], "AWS_SESSION_TOKEN": credentials["SessionToken"]}
        environment.pop("AWS_PROFILE", None)
        environment.pop("AWS_DEFAULT_PROFILE", None)
        provider = OWNER.SESSION_CLI.SessionProvider(profile=None, region=self.configuration["region"], environment=environment)
        qualified.activate("foreground", provider=provider)
        qualified.records = OWNER.RECORDS.SessionRecords(bucket=self.records.bucket, key=self.records.key,
            account=self.configuration["account"], region=self.configuration["region"], profile=None,
            environment=environment, binding=self.binding, guard=qualified.guard, clock=self.clock)
        for key in keys[1:]:
            reserved = document["operations"][key]
            qualified.complete_operation({"binding": self.binding, "reservation": reserved, "request": reserved["request"],
                "source_plan_sha256": document["base"]["source_plan_sha256"], "gate_facts": {"status": "succeeded"}})
        return True

    def _unarmed(self, records):
        require(getattr(self, "recovery_only", False), "recovery-not-selected")
        failed_expiry = getattr(self, "failed_expiry_fingerprint", None) is not None
        for name in (("cleanup-arm.json",) if failed_expiry else ("expiry-arm.json", "cleanup-arm.json")):
            path = self.store.root / name
            OWNER.RESERVATIONS.no_symlinks(path)
            require(not path.exists(), "recovery-admission-consumed")
        if getattr(self, "empty_review", False):
            self._review_state(records)
        else:
            require(records._read() is None, "recovery-application-record-present")
        for stack in self.plan["stack_order"]:
            if getattr(self, "empty_review", False) and stack == self.plan["stack_order"][0]:
                continue
            require(self._missing("describe-stacks", StackName=stack) is None, "recovery-application-stack-present")
        prefix = "s-" + self.binding["session_id"][:19]
        def read(service, operation, **arguments):
            try:
                result = self.provider(service, operation, **arguments)
                require(not getattr(self, "recovery_deleted", False), "recovery-control-resource-present")
                return result
            except OWNER.SESSION_CLI.SessionProviderFailure as failure:
                require(getattr(self, "recovery_deleted", False) and failure.code == "aws-resource-missing",
                    "recovery-work-observation-unconfirmed")
                return {"executions": [], "ids": []}
        executions = read("stepfunctions", "list-executions", stateMachineArn=
            "arn:aws:states:" + records.region + ":" + records.account + ":stateMachine:" + prefix + "-expiry")
        builds = read("codebuild", "list-builds-for-project", projectName=prefix + "-cleanup", sortOrder="ASCENDING")
        require(builds.get("ids") == [], "recovery-work-started-or-unknown")
        if failed_expiry and not getattr(self, "recovery_deleted", False):
            path = self.store.root / "expiry-arm.json"
            OWNER.RESERVATIONS.no_symlinks(path)
            require(path.is_file(), "recovery-expiry-unconfirmed")
            request = json.loads(path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)["request"]
            expected = "arn:aws:states:" + records.region + ":" + records.account + ":stateMachine:" + prefix + "-expiry:"
            version = request.get("stateMachineArn")
            require(set(request) == {"stage", "stateMachineArn", "name", "input"}
                and request.get("stage") == "expiry" and request.get("input") == "{}"
                and request.get("name") == "expiry-" + self.binding["session_id"]
                and isinstance(version, str) and version.startswith(expected)
                and re.fullmatch(r"[1-9][0-9]*", version[len(expected):])
                and self.store.read("arm", request) is not None, "recovery-expiry-unconfirmed")
            execution = version.rsplit(":", 1)[0].replace(":stateMachine:", ":execution:") + ":" + request["name"]
            rows = executions.get("executions")
            require(isinstance(rows, list) and len(rows) == 1 and isinstance(rows[0], dict)
                and rows[0].get("executionArn") == execution,
                "recovery-expiry-unconfirmed")
            observed = self.provider("stepfunctions", "describe-execution", executionArn=execution)
            require(observed.get("executionArn") == execution and observed.get("stateMachineVersionArn") == version
                and observed.get("input") == "{}" and observed.get("status") == rows[0].get("status"), "recovery-expiry-unconfirmed")
            status = observed.get("status")
            require(status == "FAILED" or self.stop_unused_expiry and status in ("RUNNING", "ABORTED"),
                "recovery-expiry-unconfirmed")
            if status == "ABORTED":
                stopped = self.store.read("stop", {"stage": "expiry", "execution": execution, "version": version})
                require(stopped is not None and observed.get("error") == "UnusedSetupRecovery"
                    and observed.get("cause") == stopped["operation_id"], "recovery-expiry-unconfirmed")
            self.failed_expiry_version = version
            self.unused_expiry_status = status
        else:
            require(executions.get("executions") == [], "recovery-work-started-or-unknown")
        return True

    def _review_state(self, records):
        """Prove original sealed failure and entirely unexecuted stack metadata."""
        observed = records.observe_existing()
        document, name = observed["document"], self.plan["stack_order"][0]
        key = "creation:" + name + ":prepare"
        require(document["binding"] == self.binding and document["state"] == "sealed"
            and document["functional_result"] == {"status": "failed"}
            and set(document["operations"]) == {key} and set(document["resolved"]) == {"creation:" + name}
            and not any(document[field] for field in ("incarnations", "creation_evidence", "creation_custody",
                "operation_outcomes", "physical_resources", "cleanup_completion"))
            and document["base"]["provider_facts"].get("qualified-session-control/v1") == self.failed_expiry_fingerprint,
            "recovery-review-unconfirmed")
        def read(service, operation, **arguments):
            require(operation.startswith(("describe-", "get-", "list-")), "recovery-operation-prohibited")
            return self.provider(service, operation, **arguments)
        operations = OWNER.SessionOperations(self.plan, records, provider=read,
            preflight=lambda _: require(False, "recovery-operation-prohibited"), source_root=self.root,
            approved_max_duration_seconds=7200,
            qualified_facts={"qualified-session-control/v1": self.failed_expiry_fingerprint})
        operations._base(document)
        base = {"stage": "empty-review", "control_fingerprint": self.failed_expiry_fingerprint,
            "original_setup_sha256": self.original_creation["request_sha256"],
            "record_version": observed["version_id"], "record_sha256": OWNER._digest(document),
            "application_prepare_sha256": document["operations"][key]["request_sha256"],
            "application_prepare_operation_id": document["operations"][key]["operation_id"]}
        current = self._missing("describe-stacks", StackName=name)
        rows = None if current is None else current.get("Stacks")
        require(current is None or isinstance(rows, list) and len(rows) == 1
            and rows[0].get("StackName") == name and not current.get("NextToken"), "recovery-review-unconfirmed")
        status = None if current is None else rows[0].get("StackStatus")
        if status == "REVIEW_IN_PROGRESS":
            stack_id, _, _, events, _, physical = operations._inspect_stack(name, document)
            require(all(value == "never-allocated" for value in physical["slots"]), "recovery-review-unconfirmed")
            request = {**base, "stack_id": stack_id}
        else:
            path = self.store.root / "empty-review-delete.json"
            OWNER.RESERVATIONS.no_symlinks(path)
            require(path.is_file(), "recovery-review-unconfirmed")
            retained = json.loads(path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)["request"]
            stack_id = retained.get("stack_id")
            request = {**base, "stack_id": stack_id}
            require(retained == request and self.store.read("delete", request) is not None
                and operations._stack_id(name, stack_id) and status in (None, "DELETE_IN_PROGRESS", "DELETE_COMPLETE")
                and (current is None or rows[0].get("StackId") == stack_id), "recovery-review-unconfirmed")
            members = read("cloudformation", "list-stack-resources", StackName=stack_id)
            require(members.get("StackResourceSummaries") == [] and not members.get("NextToken"), "recovery-review-unconfirmed")
            events = read("cloudformation", "describe-stack-events", StackName=stack_id)
        rows, reserved = events.get("StackEvents"), self.store.read("delete", request)
        require(isinstance(rows, list) and bool(rows) and not events.get("NextToken")
            and all(isinstance(row, dict) and row.get("StackId") == stack_id and row.get("PhysicalResourceId") == stack_id
                and row.get("ResourceType") == "AWS::CloudFormation::Stack" and row.get("LogicalResourceId") == name
                and (row.get("ResourceStatus") == "REVIEW_IN_PROGRESS" or reserved is not None
                    and row.get("ResourceStatus") in ("DELETE_IN_PROGRESS", "DELETE_COMPLETE")
                    and row.get("ClientRequestToken") == reserved["operation_id"]) for row in rows), "recovery-review-unconfirmed")
        self.review_request, self.review_stack = request, status
        if status in (None, "DELETE_COMPLETE"):
            require(any(row.get("ResourceStatus") == "DELETE_COMPLETE" for row in
                OWNER.CHANGE_SETS.execution_events(events, reserved["operation_id"], stack_id)), "recovery-review-unconfirmed")
            self._completed_gate(request, reserved, 1)
            self.review_stack = None

    def recover_unarmed(self):
        original = self.original_creation
        request = original["request"]
        observed = self._missing("describe-stacks", StackName=self.control["stack"])
        if observed is None:
            path = self.store.root / "retire-delete.json"
            OWNER.RESERVATIONS.no_symlinks(path)
            retained = json.loads(path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)["request"]
            reservation = self.store.read("delete", retained)
            require(reservation is not None and retained.get("original_setup_sha256") == original["request_sha256"],
                "recovery-custody-unconfirmed")
            self.recovery_deleted = True
            document = {"binding": self.binding, "base": {"provider_facts": {
                "qualified-session-control/v1": retained["control_fingerprint"]}}}
            completed = self.retire(self.records, document, unarmed=True)
            if completed and getattr(self, "empty_review", False):
                self._retain_recovered_setup()
            return completed
        rows = observed.get("Stacks")
        require(isinstance(rows, list) and len(rows) == 1 and rows[0].get("StackName") == self.control["stack"],
            "recovery-stack-unconfirmed")
        stack = rows[0]
        if stack.get("StackStatus") in ("DELETE_IN_PROGRESS", "DELETE_COMPLETE"):
            path = self.store.root / "retire-delete.json"
            OWNER.RESERVATIONS.no_symlinks(path)
            retained = json.loads(path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)["request"]
            require(self.store.read("delete", retained) is not None
                and retained.get("stack_id") == stack.get("StackId")
                and retained.get("original_setup_sha256") == original["request_sha256"], "recovery-custody-unconfirmed")
            return False
        self._unarmed(self.records)
        source = self.provider("cloudformation", "get-template", StackName=stack["StackId"], TemplateStage="Original").get("TemplateBody")
        require(stack.get("StackStatus") == "CREATE_COMPLETE" and not stack.get("RoleARN")
            and OWNER.CHANGE_SETS.parameter_values(stack.get("Parameters")) == request["parameters"]
            and hashlib.sha256(OWNER.RESERVATIONS.canonical(OWNER.CF.template(source))).hexdigest() == request["template_sha256"],
            "recovery-original-stack-changed")
        events = self.provider("cloudformation", "describe-stack-events", StackName=stack["StackId"])
        require(any(row.get("ResourceStatus") == "CREATE_COMPLETE" and row.get("ResourceType") == "AWS::CloudFormation::Stack"
            for row in OWNER.CHANGE_SETS.execution_events(events, original["operation_id"], stack["StackId"])),
            "recovery-original-execution-unconfirmed")
        historical = ({"_source": OWNER.CF.template(source), "_original_fingerprint": self.failed_expiry_fingerprint}
            if getattr(self, "failed_expiry_fingerprint", None) is not None else {})
        qualified = NATIVE.NativeControl(root=self.root, configuration=self.configuration, binding=self.binding,
            control=self.control, owner=OWNER, provider=self.provider, **historical)
        require(not historical or qualified.version == self.failed_expiry_version, "recovery-expiry-unconfirmed")
        self.recovery_qualified = qualified
        if getattr(self, "stop_unused_expiry", False) and self.unused_expiry_status in ("RUNNING", "ABORTED"):
            execution = qualified.version.rsplit(":", 1)[0].replace(":stateMachine:", ":execution:") + ":expiry-" + self.binding["session_id"]
            stop_request = {"stage": "expiry", "execution": execution, "version": qualified.version}
            if self.unused_expiry_status == "RUNNING":
                qualified.activate("requester")
                reserved, fresh = self.store.reserve("stop", stop_request)
                if fresh:
                    self._setup_gate(stop_request, reserved, stopping=qualified)
                    try:
                        self.provider("stepfunctions", "stop-execution", executionArn=execution,
                            error="UnusedSetupRecovery", cause=reserved["operation_id"])
                    except OWNER.SESSION_CLI.SessionProviderFailure:
                        pass
                return False
            self._completed_gate(stop_request, self.store.read("stop", stop_request), 1)
        document = {"binding": self.binding, "base": {"provider_facts": {"qualified-session-control/v1": qualified.fingerprint}}}
        if getattr(self, "empty_review", False) and self.review_stack is not None:
            if self.review_stack == "REVIEW_IN_PROGRESS":
                self._delete_setup(self.records, self.review_request, qualified, self.store, unused=True)
            return False
        return self.retire(self.records, document, unarmed=True)

    def _retain_recovered_setup(self):
        """Append closure evidence only after both original deletion gates."""
        observed = self.records.observe_existing()
        review = self.review_request
        path = self.store.root / "retire-delete.json"
        OWNER.RESERVATIONS.no_symlinks(path)
        control = json.loads(path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)["request"]
        require(review["record_version"] == observed["version_id"]
            and review["record_sha256"] == OWNER._digest(observed["document"])
            and control.get("original_setup_sha256") == self.original_creation["request_sha256"],
            "recovery-custody-unconfirmed")
        proof = {"record_version": observed["version_id"], "record_sha256": review["record_sha256"]}
        for label, request in (("review", review), ("control", control)):
            reserved = self.store.read("delete", request)
            require(reserved is not None, "recovery-custody-unconfirmed")
            self._completed_gate(request, reserved, **({"count": 1} if label == "review" else {}))
            proof[label] = {"stack_id": request["stack_id"], "operation_id": reserved["operation_id"]}
        NATIVE.require_recovered_setup_deleted(OWNER, self.provider, self.records, observed["document"], proof)
        self.records.recovered_setup(proof, retain=True)

    def _qualify_operator_source(self):
        publisher = module("session_registry_publication", self.root /
            "scripts/04.deploy/lifecycle/40-package/targets/kanbien-core-platform/environment-session-controller-package-custody/publication.py").PUBLISHER
        contract = self.preparation.read_document(self.root,
            "infra/04.deploy/03.product/image/environment-session-controller/image-contract.yml")
        paths = contract["source_paths"]
        publisher.run(["git", "diff", "--quiet", "HEAD", "--", *paths])
        require(not publisher.run(["git", "ls-files", "--others", "--exclude-standard", "--", *paths]), "source-uncommitted")
        names = publisher.run(["git", "ls-files", "-z", "--", *paths]).split("\0")
        self.source_files = tuple(self.root / name for name in names if name)
        self.source_artifact = self._source_artifact()
        # The ordinary private runner owns proof and trusted unchanged reuse.
        # No supplied receipt, fake image smoke or bootstrap publication cycle.
        try:
            result = subprocess.run(["bash", "scripts/repo/check-selection/script.sh", "--checks",
                "environment-session-controller", "environment-session-controller-package",
                "--execute-local", "--json"], cwd=self.root, env=self.environment,
                capture_output=True, timeout=180, check=False)
        except (OSError, subprocess.SubprocessError):
            raise SetupFailure("source-qualification-unconfirmed") from None
        require(result.returncode == 0 and self._source_artifact() == self.source_artifact,
            "source-qualification-unconfirmed")
        self.source_qualification, self.custody = self.source_artifact, None
        self.provider = OWNER.SESSION_CLI.SessionProvider(profile=self.configuration["profile"],
            region=self.configuration["region"], environment=self.environment)
        self.operator = NATIVE.operator_arn(self.provider, self.configuration["account"])

    def _setup_contract(self, retirement=False, stopping=False):
        contract = deepcopy(self.realization_contract)
        require(not (retirement and stopping), "operation-prohibited")
        if retirement:
            contract["id"] = "environment-session-control-retirement"
            contract["change_shape"].update(allowed_operation_classes=["delete"],
                forbidden_operation_classes=["create", "update", "replace", "broaden-permission"],
                temporary_session_cleanup={"phase": "delete", **{name: True for name in
                    ("explicit_temporary_discard_policy_required", "exact_session_binding_required",
                    "durable_positive_ownership_required", "creation_admission_closed_required",
                    "inflight_operations_reconciled_required", "explicit_execution_approval_required",
                    "protected_resources_excluded", "owned_teardown_changes_only")}})
        if stopping:
            contract["id"] = "environment-session-unused-expiry-stop"
            contract["change_shape"].update(allowed_operation_classes=["update"],
                forbidden_operation_classes=["create", "delete", "replace", "broaden-permission"])
        return contract

    def _setup_gate(self, request, reservation, *, reviewed=None, deleting=None, stopping=None, store=None):
        """Only observed setup facts; never certify a future cleanup worker."""
        require(self._source_artifact() == self.source_artifact
            and NATIVE.operator_arn(self.provider, self.configuration["account"]) == self.operator,
            "setup-authority-unconfirmed")
        if self.custody is None:
            require((type(self) is PublicationStartup or getattr(self, "recovery_only", False)
                or getattr(self, "retry_setup_execution", False))
                and self.source_qualification == self.source_artifact,
                "artifact-unconfirmed")
        else:
            receipt = self.custody["receipt"]
            require(receipt.get("verdict") == "qualified"
                and receipt.get("checks", {}).get("local_image_smoke") == "passed", "artifact-unconfirmed")
        store = self.store if store is None else store
        contract = self._setup_contract(deleting is not None, stopping is not None)
        if stopping is not None:
            require(getattr(self, "stop_unused_expiry", False) and reservation["phase"] == "stop"
                and request == {"stage": "expiry", "version": stopping.version,
                    "execution": stopping.version.rsplit(":", 1)[0].replace(":stateMachine:", ":execution:")
                        + ":expiry-" + self.binding["session_id"]}
                and stopping.fingerprint == self.failed_expiry_fingerprint and stopping.actor == "requester"
                and stopping.parameters["SetupOperatorArn"] == self.operator, "recovery-expiry-unconfirmed")
            self._unarmed(self.records)
            require(self.unused_expiry_status == "RUNNING", "recovery-expiry-unconfirmed")
        if deleting is not None:
            require(request["stage"] in ("retire", "empty-review") and reservation["phase"] == "delete"
                and (request["stage"] == "empty-review" or deleting.stack_id == request["stack_id"])
                and deleting.fingerprint == request["control_fingerprint"]
                and deleting.actor == "requester" and deleting.parameters["SetupOperatorArn"] == self.operator,
                "retirement-operation-prohibited")
            if getattr(self, "empty_review", False):
                self._unarmed(self.records)
                require(self.unused_expiry_status == "ABORTED"
                    and (request == self.review_request and self.review_stack == "REVIEW_IN_PROGRESS"
                        if request["stage"] == "empty-review" else self.review_stack is None), "recovery-review-unconfirmed")
            else:
                require(request["stage"] == "retire", "retirement-operation-prohibited")
        try:
            book = self.realization.GateBook(contract,
                {"infrastructure-controller-source": self.source_artifact},
                store.root / "realization" / hashlib.sha256(OWNER.RESERVATIONS.canonical(request)).hexdigest(),
                writer=OWNER.RESERVATIONS.write_exclusive,
                clock=lambda: datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                component_check_id="session-setup-components")
            expected = {"infrastructure-controller-source", "infrastructure-operator", "infrastructure-inputs",
                "control-state-connection", "intent-connection", "resource-control-state", "attempt-store",
                "infrastructure-safe-reports", "infrastructure-reconciliation", "infrastructure-controller"}
            require(set(book.known) == expected, "realization-components-unsupported")
            require(store.read(reservation["phase"], request) == reservation, "reservation-unconfirmed")
            for component in sorted(expected):
                book.component(component)
            book.bind_plan("sha256:" + hashlib.sha256(OWNER.RESERVATIONS.canonical({
                "request": request, "operation_id": reservation["operation_id"],
                "source": self.source_artifact, "operator": self.operator})).hexdigest())
            for gate in ("source", "artifact", "semantic-integration", "live-read"):
                book.gate(gate)
            book.validate("live-read")
            if reviewed is not None:
                changes = reviewed["Changes"]
                book.gate("change-set")
                book.validate("change-set", len(changes), operation_class="create")
                checked = self.provider("cloudformation", "validate-template", TemplateBody=reviewed["_template"])
                template = OWNER.CF.template(reviewed["_template"])
                capabilities = ["CAPABILITY_NAMED_IAM"] if any(
                    row["Type"].startswith("AWS::IAM::") for row in template["Resources"].values()) else []
                parameters = checked.get("Parameters", [])
                require(checked.get("Capabilities", []) == capabilities
                    and not checked.get("DeclaredTransforms")
                    and isinstance(parameters, list) and len(parameters) == len(request["parameters"])
                    and all(isinstance(row, dict) for row in parameters)
                    and {row.get("ParameterKey") for row in parameters}
                        == set(request["parameters"]), "execution-preflight-unconfirmed")
                self._permission_preflight(["cloudformation:CreateChangeSet", "cloudformation:ExecuteChangeSet"], reviewed["StackId"])
                book.gate("execution-preflight")
                book.validate("execution-preflight", len(changes), operation_class="create")
            if deleting is not None:
                book.gate("change-set")
                self._permission_preflight(["cloudformation:DeleteStack"], request["stack_id"])
                book.gate("execution-preflight")
                book.validate("execution-preflight", 1 if request["stage"] == "empty-review" else len(deleting.resources), operation_class="delete")
            if stopping is not None:
                book.gate("change-set")
                self._permission_preflight(["states:StopExecution"], request["execution"])
                book.gate("execution-preflight")
                book.validate("execution-preflight", 1, operation_class="update")
            return book
        except OWNER.RESERVATIONS.ReservationFailure:
            raise SetupFailure("realization-evidence-unavailable") from None
        except (self.realization.GATE.ContractFailure, self.realization.EvidenceFailure):
            raise SetupFailure("realization-unconfirmed") from None

    def _permission_preflight(self, actions, stack_id):
        simulated = self.provider("iam", "simulate-principal-policy", PolicySourceArn=self.operator,
            ActionNames=actions, ResourceArns=[stack_id])
        rows = simulated.get("EvaluationResults", [])
        require(simulated.get("IsTruncated", False) is False and not simulated.get("Marker")
            and isinstance(rows, list) and len(rows) == len(actions) and all(isinstance(row, dict) for row in rows)
            and {row.get("EvalActionName") for row in rows} == set(actions)
            and all(row.get("EvalDecision") == "allowed" and not row.get("MissingContextValues")
                and row.get("EvalResourceName") == stack_id for row in rows), "execution-preflight-unconfirmed")

    def _arm_expiry(self, qualified, request):
        self._require_setup_open()
        require(self._source_artifact() == self.source_artifact and qualified.actor == "requester"
            and NATIVE.operator_arn(self.provider, self.configuration["account"]) == self.operator,
            "setup-authority-unconfirmed")
        qualified.guard("arm-expiry", self.binding)
        reserved, fresh = self.store.reserve("arm", request)
        cache = self.store.root / "runtime" / reserved["operation_id"]
        def retain(path, value):
            return OWNER.RESERVATIONS.write_exclusive(cache / (value["facts"]["gate_evidence"][-1]["gate"] + ".json"), value)
        context = {"request": request, "reservation": reserved, "binding": self.binding,
            "source_plan_sha256": self.binding["source_inputs_sha256"],
            "gate_facts": {"operation_class": "create", "change_count": 1}}
        if fresh:
            self._permission_preflight(["states:StartExecution"], qualified.version)
            qualified._runtime_gate(context, writer=retain)
            try:
                self.provider("stepfunctions", "start-execution", **{key: value for key, value in request.items() if key != "stage"})
            except OWNER.SESSION_CLI.SessionProviderFailure:
                pass
        qualified.require_expiry()
        book = qualified._runtime_book(context, writer=retain)
        original_path = cache / "execution-preflight.json"
        OWNER.RESERVATIONS.no_symlinks(original_path)
        original = json.loads(original_path.read_text())
        completed_path = cache / "controlled-execution.json"
        OWNER.RESERVATIONS.no_symlinks(completed_path)
        if completed_path.exists():
            qualified.realization.validate_retained(book.contract, json.loads(completed_path.read_text()),
                book.plan_digest, qualified._gate_artifacts)
        else:
            require(retain(None, book.completed(original)), "execution-evidence-unconfirmed")

    def _missing(self, operation, **arguments):
        try:
            return self.provider("cloudformation", operation, **arguments)
        except OWNER.SESSION_CLI.SessionProviderFailure as failure:
            if failure.code == "aws-resource-missing":
                return None
            raise

    def _completed_gate(self, request, reservation, count=None, *, store=None):
        """Link terminal readback to the original admission, never recertify it."""
        store = self.store if store is None else store
        cache = store.root / "realization" / hashlib.sha256(OWNER.RESERVATIONS.canonical(request)).hexdigest()
        try:
            candidates = sorted(cache.glob("execution-preflight-*.json"))
            require(bool(candidates), "execution-admission-unconfirmed")
            OWNER.RESERVATIONS.no_symlinks(candidates[-1])
            admission = json.loads(candidates[-1].read_text())
            source = admission["facts"]["artifact_bindings"][0]["immutable_reference"]
            require(isinstance(source, str) and re.fullmatch(r"sha256:[a-f0-9]{64}", source),
                "execution-admission-unconfirmed")
            artifacts = {"infrastructure-controller-source": source}
            plan = "sha256:" + hashlib.sha256(OWNER.RESERVATIONS.canonical({"request": request,
                "operation_id": reservation["operation_id"], "source": source, "operator": self.operator})).hexdigest()
            self.realization.validate_retained(self._setup_contract(request["stage"] in ("retire", "empty-review"), reservation["phase"] == "stop"),
                admission, plan, artifacts, through="execution-preflight")
            complete = cache / "completed.json"
            OWNER.RESERVATIONS.no_symlinks(complete)
            if complete.exists():
                value = json.loads(complete.read_text())
                require(value.get("plan_sha256") == plan and value.get("operation_id") == reservation["operation_id"],
                    "execution-custody-unconfirmed")
                require(isinstance(value.get("evidence"), str) and re.fullmatch(
                    r"controlled-execution-[a-f0-9]{32}\.json", value["evidence"]), "execution-custody-unconfirmed")
                retained = cache / value["evidence"]
                OWNER.RESERVATIONS.no_symlinks(retained)
                require(hashlib.sha256(retained.read_bytes()).hexdigest() == value.get("evidence_sha256"),
                    "execution-custody-unconfirmed")
                self.realization.validate_retained(self._setup_contract(request["stage"] in ("retire", "empty-review"), reservation["phase"] == "stop"),
                    json.loads(retained.read_text()), plan, artifacts)
                return

            book = self.realization.GateBook(self._setup_contract(request["stage"] in ("retire", "empty-review"), reservation["phase"] == "stop"),
                artifacts, cache,
                writer=OWNER.RESERVATIONS.write_exclusive,
                clock=lambda: datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                component_check_id="session-setup-components")
            book.bind_plan(plan)
            if count is not None:
                require(sum(admission["change_summary"]["operation_counts"].values()) == count,
                    "execution-admission-unconfirmed")
            completed = book.completed(admission)
            evidence = cache / ("controlled-execution-" + uuid.uuid4().hex + ".json")
            require(OWNER.RESERVATIONS.write_exclusive(evidence, completed), "execution-custody-unconfirmed")
            require(OWNER.RESERVATIONS.write_exclusive(complete, {"plan_sha256": plan,
                "operation_id": reservation["operation_id"], "evidence": evidence.name,
                "evidence_sha256": hashlib.sha256(evidence.read_bytes()).hexdigest()}), "execution-custody-unconfirmed")
        except (OSError, ValueError, KeyError, TypeError, IndexError,
                OWNER.RESERVATIONS.ReservationFailure, self.realization.GATE.ContractFailure, self.realization.EvidenceFailure):
            raise SetupFailure("execution-evidence-unconfirmed") from None

    def _retry_review(self, reviewed):
        """Positive pre-application proof, not an inference of non-submission."""
        require(self.clock() < self.binding["expires_at"], "expired")
        change_id = reviewed.get("ChangeSetId")
        require(isinstance(change_id, str) and change_id.startswith("arn:aws:cloudformation:" +
            self.configuration["region"] + ":" + self.configuration["account"] + ":changeSet/" +
            self.control["stack"] + "-create/"), "change-set-unconfirmed")
        try:
            raw, _ = self.records._read_bytes()
        except OWNER.RECORDS.CLI.CliFailure as failure:
            require(failure.code == "aws-resource-missing", "recovery-application-record-present")
        else:
            previous = json.loads(raw, object_pairs_hook=OWNER.RECORDS._duplicate_safe)
            require(previous.get("binding", {}).get("session_id") != self.binding["session_id"],
                "recovery-application-record-present")
        for filename in ("expiry-arm.json", "cleanup-arm.json"):
            path = self.store.root / filename
            OWNER.RESERVATIONS.no_symlinks(path)
            require(not path.exists(), "setup-admission-closed")
        for name in self.plan["stack_order"]:
            require(self._missing("describe-stacks", StackName=name) is None, "recovery-application-stack-present")
        arn = reviewed["StackId"]
        current = self.provider("cloudformation", "describe-stacks", StackName=arn)
        rows = current.get("Stacks")
        require(not current.get("NextToken") and isinstance(rows, list) and len(rows) == 1
            and rows[0].get("StackId") == arn and rows[0].get("StackStatus") == "REVIEW_IN_PROGRESS",
            "change-set-unconfirmed")
        members = self.provider("cloudformation", "list-stack-resources", StackName=arn)
        require(members.get("StackResourceSummaries") == [] and not members.get("NextToken"), "change-set-effects-unconfirmed")
        events = self.provider("cloudformation", "describe-stack-events", StackName=arn)
        rows = events.get("StackEvents")
        require(isinstance(rows, list) and bool(rows) and not events.get("NextToken")
            and all(isinstance(row, dict) and row.get("StackId") == arn
                and row.get("PhysicalResourceId") == arn and row.get("ResourceType") == "AWS::CloudFormation::Stack"
                and row.get("LogicalResourceId") == self.control["stack"]
                and row.get("ResourceStatus") == "REVIEW_IN_PROGRESS" for row in rows), "change-set-effects-unconfirmed")

    def _stack(self, stage, name, reference, parameters):
        """Only exact source-derived CREATE; never update or delete a stack."""
        self._require_setup_open()
        require((stage, name, reference) in (
            ("records", self.control["records_stack"], self.control["records_template"]),
            ("control", self.control["stack"], self.control["template"])), "stack-selection-invalid")
        require(self.clock() < self.binding["expires_at"] and
            NATIVE.operator_arn(self.provider, self.configuration["account"]) == self.operator, "setup-authority-unconfirmed")
        source = OWNER.CF.template((self.root / reference).read_text())
        require(set(parameters) == set(source.get("Parameters", {}))
            and all(type(value) is str for value in parameters.values()), "parameters-invalid")
        template = OWNER.RESERVATIONS.canonical(source).decode()
        rows = [{"ParameterKey": key, "ParameterValue": value} for key, value in sorted(parameters.items())]
        request = {"stage": stage, "stack": name, "template_sha256": hashlib.sha256(template.encode()).hexdigest(),
                   "parameters": parameters, "source_artifact": self.source_artifact,
                   "realization_sha256": hashlib.sha256(OWNER.RESERVATIONS.canonical(self.realization_contract)).hexdigest()}
        retry = stage == "control" and getattr(self, "retry_setup_execution", False)
        if retry:
            path = self.store.root / "control-prepare.json"
            OWNER.RESERVATIONS.no_symlinks(path)
            original = json.loads(path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)["request"]
            require({key: value for key, value in original.items() if key != "source_artifact"} ==
                {key: value for key, value in request.items() if key != "source_artifact"}
                and self.store.read("prepare", original) is not None
                and self.store.read("execute", original) is not None, "predecessor-inputs-changed")
            request = original
        original_preparation = getattr(self, "original_preparation", None)
        if original_preparation is not None:
            previous = original_preparation["request"]
            require({key: value for key, value in previous.items() if key != "source_artifact"} ==
                {key: value for key, value in request.items() if key != "source_artifact"}, "predecessor-inputs-changed")
            request["predecessor_operation_id"] = self.predecessor_operation_id
        def preparation_reservation():
            return original_preparation or self.store.read("prepare", request)
        change = name + "-create"
        def observe_stack(reservation):
            response = self._missing("describe-stacks", StackName=name)
            if response is None:
                return None
            stacks = response.get("Stacks")
            require(isinstance(stacks, list) and len(stacks) == 1, "stack-unconfirmed")
            stack = stacks[0]
            arn = stack.get("StackId")
            require(stack.get("StackName") == name and isinstance(arn, str) and
                arn.startswith("arn:aws:cloudformation:" + self.configuration["region"] + ":" +
                    self.configuration["account"] + ":stack/" + name + "/"), "stack-unconfirmed")
            if stack.get("StackStatus") in ("REVIEW_IN_PROGRESS", "CREATE_IN_PROGRESS"):
                return None
            require(stack.get("StackStatus") == "CREATE_COMPLETE"
                and OWNER.CHANGE_SETS.parameter_values(stack.get("Parameters")) == parameters, "stack-not-ready")
            actual = self.provider("cloudformation", "get-template", StackName=arn, TemplateStage="Original")
            require(OWNER.CF.templates_equal(source, actual.get("TemplateBody")), "stack-source-mismatch")
            if reservation is not None:
                events = self.provider("cloudformation", "describe-stack-events", StackName=arn)
                require(any(row.get("ResourceStatus") == "CREATE_COMPLETE" and
                    row.get("ResourceType") == "AWS::CloudFormation::Stack" for row in
                    OWNER.CHANGE_SETS.execution_events(events, reservation["operation_id"], arn)), "execution-unconfirmed")
                self._completed_gate(request, reservation, len(source["Resources"]))
            return stack
        executed = self.store.read("execute", request)
        current = observe_stack(executed)
        if current is not None:
            require(stage == "records" or executed is not None, "control-custody-unconfirmed")
            return current
        def observe_preparation(reservation):
            result = self._missing("describe-change-set", StackName=name, ChangeSetName=change)
            if result is None or result.get("Status") in ("CREATE_PENDING", "CREATE_IN_PROGRESS"):
                return None
            require(result.get("Status") == "CREATE_COMPLETE"
                and not result.get("NextToken") and (result.get("ImportExistingResources") is None
                    or result.get("ImportExistingResources") is False)
                and result.get("OnStackFailure") is None
                and result.get("ChangeSetName") == change
                and result.get("StackName") == name and result.get("Description") == reservation["operation_id"]
                and OWNER.CHANGE_SETS.parameter_values(result.get("Parameters")) == parameters
                and result.get("Capabilities") == ["CAPABILITY_NAMED_IAM"], "change-set-unconfirmed")
            require(isinstance(result.get("StackId"), str) and result["StackId"].startswith(
                "arn:aws:cloudformation:" + self.configuration["region"] + ":" + self.configuration["account"]
                    + ":stack/" + name + "/"), "change-set-unconfirmed")
            changes = result.get("Changes")
            require(isinstance(changes, list) and len(changes) == len(source["Resources"])
                and {row.get("ResourceChange", {}).get("LogicalResourceId") for row in changes} == set(source["Resources"])
                and all(row.get("Type") == "Resource" and row["ResourceChange"].get("Action") == "Add"
                    and row["ResourceChange"].get("ResourceType") == source["Resources"][row["ResourceChange"]["LogicalResourceId"]]["Type"]
                    for row in changes), "change-set-effects-unconfirmed")
            actual = self.provider("cloudformation", "get-template", StackName=name, ChangeSetName=change, TemplateStage="Original")
            require(OWNER.CF.templates_equal(source, actual.get("TemplateBody")), "change-set-source-mismatch")
            return result
        def setup_send(service, operation, **arguments):
            # This private sender is not a generic optional-RoleARN API. Its
            # complete argument set must equal this source-bound operation.
            require(service == "cloudformation", "operation-prohibited")
            if operation == "create-change-set":
                expected = {"StackName": name, "ChangeSetName": change, "ChangeSetType": "CREATE",
                    "TemplateBody": template, "Parameters": rows, "Capabilities": ["CAPABILITY_NAMED_IAM"]}
                reserved = self.store.read("prepare", request)
                require(reserved is not None and arguments == {**expected,
                    "ClientToken": reserved["operation_id"], "Description": reserved["operation_id"]}, "operation-prohibited")
                self._setup_gate(request, reserved)
                # No secrets in the template/parameters; canonical operator was
                # proved above. Reuse the existing one-shot CLI invocation.
                parts = ["cloudformation", operation]
                for key, value in arguments.items():
                    flag = re.sub(r"(?<!^)(?=[A-Z][a-z])", "-", key).lower()
                    parts.extend(["--" + flag, json.dumps(value) if isinstance(value, list) else value])
                env = {**self.environment, "AWS_MAX_ATTEMPTS": "1", "AWS_PAGER": "", "AWS_CLI_AUTO_PROMPT": "off",
                    "AWS_IGNORE_CONFIGURED_ENDPOINT_URLS": "true"}
                return OWNER.SESSION_CLI.CLI.invoke_json(["aws", *parts, "--profile", self.configuration["profile"],
                    "--region", self.configuration["region"], "--output", "json", "--no-cli-pager",
                    "--no-cli-auto-prompt", "--cli-connect-timeout", "10", "--cli-read-timeout", "20"],
                    timeout=35, empty_body="reject", object_only=True, environment=env)
            require(operation == "execute-change-set" and arguments == {"StackName": name,
                "ChangeSetName": change, "DisableRollback": True,
                "ClientRequestToken": self.store.read("execute", request)["operation_id"]}, "operation-prohibited")
            reviewed = observe_preparation(preparation_reservation())
            require(reviewed is not None and reviewed.get("ExecutionStatus") == "AVAILABLE", "change-set-unconfirmed")
            reserved = self.store.read("execute", request)
            if retry:
                self._retry_review(reviewed)
            try:
                self._setup_gate(request, reserved, reviewed={**reviewed, "_template": template})
            except SetupFailure as failure:
                OWNER.RESERVATIONS.write_exclusive(self.store.root / "control-execution-not-submitted.json", {
                    "schema": "deploy/environment-session-setup-non-submission/v1", "effect": "not-submitted",
                    "operation_id": reserved["operation_id"], "request_sha256": reserved["request_sha256"],
                    "source_artifact": request["source_artifact"], "reason": failure.code,
                    "observed_at": datetime.now(timezone.utc).isoformat(),
                    "origin": "setup-pre-provider-guard"})
                raise
            if retry:
                marker = self.store.root / "control-execution-retry-dispatch.json"
                OWNER.RESERVATIONS.no_symlinks(marker)
                require(self.clock() < self.binding["expires_at"], "expired")
                if not OWNER.RESERVATIONS.write_exclusive(marker, {"operation_id": reserved["operation_id"],
                    "request_sha256": reserved["request_sha256"], "source_artifact": self.source_artifact,
                    "original_source_artifact": request["source_artifact"], "stack_id": reviewed["StackId"],
                    "change_set_id": reviewed["ChangeSetId"],
                    "expires_at": self.binding["expires_at"]}):
                    return None
                arguments = {**arguments, "StackName": reviewed["StackId"], "ChangeSetName": reviewed["ChangeSetId"]}
            return self.provider(service, operation, **arguments)
        prepared = (observe_preparation(original_preparation) if original_preparation is not None else
            OWNER.CHANGE_SETS.prepare(setup_send, self.store, phase="prepare", request=request,
            arguments={"StackName": name, "ChangeSetName": change, "ChangeSetType": "CREATE", "TemplateBody": template,
                "Parameters": rows, "Capabilities": ["CAPABILITY_NAMED_IAM"]},
            precondition=lambda _: require(self._missing("describe-stacks", StackName=name) is None, "stack-already-exists"),
            observe=observe_preparation, passthrough=(SetupFailure,)))
        if prepared is None:
            return None
        if retry and executed is not None:
            marker = self.store.root / "control-execution-retry-dispatch.json"
            OWNER.RESERVATIONS.no_symlinks(marker)
            if not marker.exists():
                try:
                    setup_send("cloudformation", "execute-change-set", StackName=name, ChangeSetName=change,
                        DisableRollback=True, ClientRequestToken=executed["operation_id"])
                except SetupFailure:
                    raise
                except Exception as failure:
                    raise OWNER.CHANGE_SETS.ChangeSetFailure("execute-change-set-submission-uncertain") from failure
            return observe_stack(executed)
        return OWNER.CHANGE_SETS.execute(setup_send, self.store, phase="execute", request=request,
            arguments={"StackName": name, "ChangeSetName": change, "DisableRollback": True},
            precondition=lambda _: require(observe_preparation(preparation_reservation()).get("ExecutionStatus") == "AVAILABLE", "change-set-unconfirmed"),
            observe=observe_stack, passthrough=(SetupFailure,))

    def advance(self):
        if self.ready is not None:
            return self.ready
        require(self.clock() < self.binding["expires_at"], "expired")
        if self._stack("records", self.control["records_stack"], self.control["records_template"],
                {"SetupOperatorArn": self.operator}) is None:
            return None
        storage = NATIVE.storage_snapshot(root=self.root, control=self.control, owner=OWNER, provider=self.provider,
            configuration=self.configuration, setup_operator=self.operator)
        records = OWNER.RECORDS.SessionRecords(bucket=storage["bucket"], key=self.control["record_key"],
            account=self.configuration["account"], region=self.configuration["region"], profile=self.configuration["profile"],
            environment=self.environment, binding=self.binding, clock=self.clock,
            guard=lambda action, binding: require(binding == self.binding and action in ("read", "read-child"), "storage-action-prohibited"))
        if not self.retire_predecessor(records):
            return None
        stream = io.BytesIO()
        with zipfile.ZipFile(stream, "w", compression=zipfile.ZIP_STORED) as archive:
            info = zipfile.ZipInfo("session-input.json", date_time=(1980, 1, 1, 0, 0, 0))
            info.external_attr = 0o100600 << 16
            archive.writestr(info, OWNER.RESERVATIONS.canonical(self.command))
        raw = stream.getvalue()
        key = "sources/" + hashlib.sha256(raw).hexdigest() + ".zip"
        _, fresh = self.store.reserve("upload", {"stage": "source", "key": key, "bytes": len(raw)})
        if fresh:
            require(NATIVE.operator_arn(self.provider, self.configuration["account"]) == self.operator, "setup-authority-unconfirmed")
            try:
                records._write_bytes(raw, key=key, child=True)
            except OWNER.RECORDS.CLI.CliFailure:
                pass
        try:
            actual, metadata = records._read_bytes(key=key)
        except OWNER.RECORDS.CLI.CliFailure as failure:
            if failure.code == "aws-resource-missing":
                return None
            raise
        require(actual == raw, "source-upload-unconfirmed")
        parameters = {"SessionId": self.binding["session_id"], "ResourceNamePrefix": "s-" + self.binding["session_id"][:19],
            "WorkerReady": "true", "SetupOperatorArn": self.operator, "Records": storage["bucket"],
            "SourceKey": key, "SourceVersion": metadata["VersionId"], "WorkerImage": self.worker_image,
            "ExpiresAt": datetime.fromtimestamp(self.binding["expires_at"], timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")}
        self.records = records
        if self._stack("control", self.control["stack"], self.control["template"], parameters) is None:
            return None
        qualified = NATIVE.NativeControl(root=self.root, configuration=self.configuration, binding=self.binding,
            control=self.control, owner=OWNER, provider=self.provider)
        qualified.activate("requester")
        name = "expiry-" + self.binding["session_id"]
        request = {"stage": "expiry", "stateMachineArn": qualified.version, "name": name, "input": "{}"}
        self._arm_expiry(qualified, request)
        self.qualified = qualified
        self.records = records
        self.ready = NATIVE.new_assembly(root=self.root, document=self.command, environment=self.environment)
        return self.ready

    def finish(self):
        # Keep the setup identity, not a foreground role being deleted. The
        # permanent versioned records survive control-stack retirement.
        return self.retire(self.records, self.records.observe_existing()["document"])

    def retire_predecessor(self, records):
        """Close only a completed original controller before successor admission."""
        try:
            raw, _ = records._read_bytes()
        except OWNER.RECORDS.CLI.CliFailure as failure:
            if failure.code == "aws-resource-missing":
                return True
            raise
        document = json.loads(raw, object_pairs_hook=OWNER.RECORDS._duplicate_safe)
        if document.get("binding") == self.binding:
            return True
        require(isinstance(document.get("binding"), dict)
            and document["binding"].get("target") == self.binding["target"]
            and document["binding"].get("session_id", "")[:19] != self.binding["session_id"][:19], "predecessor-binding-invalid")
        old_binding = document["binding"]
        old = OWNER.RECORDS.SessionRecords(bucket=records.bucket, key=records.key,
            account=records.account, region=records.region, profile=records.profile, environment=self.environment,
            binding=old_binding, clock=self.clock,
            guard=lambda action, binding: require(binding == old_binding and action in ("read", "read-child"), "storage-action-prohibited"))
        checked = old.observe_existing()["document"]
        require(checked == document, "predecessor-not-completed")
        if old.observe_cleanup_completion() is None:
            NATIVE.require_recovered_setup_deleted(OWNER, self.provider, old, checked)
            return True
        return self.retire(old, checked)

    def _require_setup_open(self):
        require(not getattr(self, "recovery_only", False), "setup-admission-closed")
        for name in ("expiry-stop.json", "retire-delete.json"):
            path = self.store.root / name
            OWNER.RESERVATIONS.no_symlinks(path)
            require(not path.exists(), "setup-admission-closed")

    def retire(self, records, document, *, unarmed=False):
        """Source-qualified operator closes old execution and deletes exact control."""
        require(self._unarmed(records) if unarmed else document == records.observe_existing()["document"]
            and records.observe_cleanup_completion() is not None, "cleanup-not-completed")
        prefix = "s-" + document["binding"]["session_id"][:19]
        control = {**self.control, "stack": prefix + "-session-control"}
        store = self.store if unarmed else SetupStore(self.root / ".cache/environment-session-setup" / document["binding"]["session_id"])
        stack = self._missing("describe-stacks", StackName=control["stack"])
        if stack is None:
            for suffix in ("foreground", "cleanup-worker", "cfn-create", "cfn-cleanup", "expiry-role"):
                try:
                    self.provider("iam", "get-role", RoleName=prefix + "-" + suffix)
                except OWNER.SESSION_CLI.SessionProviderFailure as failure:
                    require(failure.code == "aws-resource-missing", "retirement-observation-unconfirmed")
                    continue
                return False
            # Physical absence is distinct from claiming an operation of ours.
            # Link completion only when this process retained its original intent.
            intent = store.root / "retire-delete.json"
            OWNER.RESERVATIONS.no_symlinks(intent)
            if intent.exists():
                request = json.loads(intent.read_text())["request"]
                reserved = store.read("delete", request)
                require(reserved is not None and request.get("stage") == "retire"
                    and request.get("control_fingerprint") == document["base"]["provider_facts"]["qualified-session-control/v1"]
                    and request.get("stack_id", "").startswith("arn:aws:cloudformation:" + records.region + ":" + records.account
                        + ":stack/" + control["stack"] + "/"), "retirement-custody-unconfirmed")
                self._completed_gate(request, reserved, store=store)
            return True
        rows = stack.get("Stacks", [])
        require(len(rows) == 1 and rows[0].get("StackName") == control["stack"], "retirement-stack-unconfirmed")
        stack_id = rows[0].get("StackId")
        require(isinstance(stack_id, str) and stack_id.startswith("arn:aws:cloudformation:" + records.region + ":" + records.account
            + ":stack/" + control["stack"] + "/"), "retirement-stack-unconfirmed")
        request = {"stage": "retire", "stack_id": stack_id,
            "control_fingerprint": document["base"]["provider_facts"]["qualified-session-control/v1"]}
        if unarmed:
            request["original_setup_sha256"] = self.original_creation["request_sha256"]
        reserved = store.read("delete", request)
        if rows[0].get("StackStatus") in ("DELETE_IN_PROGRESS", "DELETE_COMPLETE"):
            require(reserved is not None, "retirement-custody-unconfirmed")
            return False
        source = self.provider("cloudformation", "get-template", StackName=stack_id, TemplateStage="Original").get("TemplateBody")
        qualified = self.recovery_qualified if unarmed else NATIVE.NativeControl(root=self.root, configuration=self.configuration, binding=document["binding"],
            control=control, owner=OWNER, provider=self.provider, _source=OWNER.CF.template(source),
            _original_fingerprint=request["control_fingerprint"])
        qualified.activate("requester")
        qualified.setup_provider = self.provider
        if not unarmed:
            qualified.require_predecessor_stacks_deleted(document)
        for stage, value in (() if unarmed else (("expiry", "{}"), ("cleanup", '{"cleanup_now":true}'))):
            execution = qualified.version.rsplit(":", 1)[0].replace(":stateMachine:", ":execution:") + ":" + stage + "-" + document["binding"]["session_id"]
            try:
                observed = self.provider("stepfunctions", "describe-execution", executionArn=execution)
            except OWNER.SESSION_CLI.SessionProviderFailure as failure:
                require(failure.code == "aws-resource-missing" and stage == "cleanup", "execution-unconfirmed")
                continue
            require(observed.get("executionArn") == execution and observed.get("stateMachineVersionArn") == qualified.version
                and observed.get("input") == value and observed.get("status") in
                    ("RUNNING", "SUCCEEDED", "FAILED", "TIMED_OUT", "ABORTED"), "execution-unconfirmed")
            if observed["status"] == "RUNNING":
                _, fresh = store.reserve("stop", {"stage": stage, "execution": execution, "version": qualified.version})
                if fresh:
                    try:
                        self.provider("stepfunctions", "stop-execution", executionArn=execution,
                            error="SessionCleanupCompleted", cause="Application cleanup is retained and complete.")
                    except OWNER.SESSION_CLI.SessionProviderFailure:
                        pass
                return False
        if not self._builds_complete(qualified):
            return False
        return self._delete_setup(records, request, qualified, store, unused=unarmed)

    def _builds_complete(self, qualified):
        builds = self.provider("codebuild", "list-builds-for-project", projectName=qualified.project["name"], sortOrder="ASCENDING")
        ids = builds.get("ids")
        require(isinstance(ids, list) and not builds.get("nextToken") and all(isinstance(value, str)
            and value.startswith(qualified.project["name"] + ":") for value in ids)
            and len(set(ids)) == len(ids), "builds-unconfirmed")
        for offset in range(0, len(ids), 100):
            selected = ids[offset:offset + 100]
            result = self.provider("codebuild", "batch-get-builds", ids=selected)
            builds = result.get("builds")
            require(result.get("buildsNotFound", []) == [] and isinstance(builds, list)
                and len(builds) == len(selected) and {row.get("id") for row in builds} == set(selected)
                and all(row.get("projectName") == qualified.project["name"] for row in builds), "builds-unconfirmed")
            if not all(row.get("buildComplete") is True for row in builds):
                return False
        return True

    def _delete_setup(self, records, request, qualified, store, *, unused):
        """One original gated sender for the exact owned setup metadata ARN."""
        if qualified.actor != "requester":
            qualified.activate("requester")
        witness_path = store.root / (request["stage"] + "-delete-not-submitted.json")
        dispatch_path = store.root / (request["stage"] + "-delete-dispatch.json")
        OWNER.RESERVATIONS.no_symlinks(witness_path)
        OWNER.RESERVATIONS.no_symlinks(dispatch_path)
        witness = None
        if witness_path.exists():
            retained = store.read("delete", request)
            witness = json.loads(witness_path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)
            require(unused and getattr(self, "empty_review", False) and request["stage"] == "empty-review"
                and retained is not None and witness.get("schema") == "deploy/environment-session-setup-non-submission/v1"
                and witness.get("effect") == "not-submitted" and witness.get("operation_id") == retained["operation_id"]
                and witness.get("request_sha256") == retained["request_sha256"]
                and witness.get("origin") == "operator-witnessed-command-result"
                and witness.get("reason") == "environment-session-setup-retirement-operation-prohibited"
                and isinstance(witness.get("source_artifact"), str)
                and re.fullmatch(r"sha256:[a-f0-9]{64}", witness["source_artifact"])
                and isinstance(witness.get("source_revision"), str)
                and re.fullmatch(r"[a-f0-9]{40}", witness["source_revision"]), "predecessor-non-submission-unconfirmed")
            OWNER.RECORDS.checked_time(witness.get("observed_at"))
            if dispatch_path.exists():
                dispatched = json.loads(dispatch_path.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)
                require(dispatched.get("operation_id") == retained["operation_id"]
                    and dispatched.get("request_sha256") == retained["request_sha256"]
                    and dispatched.get("not_submitted_sha256") == OWNER._digest(witness), "execution-custody-unconfirmed")
                return False
            cache = store.root / "realization" / OWNER._digest(request)
            require(not list(cache.glob("execution-preflight-*.json")), "predecessor-non-submission-unconfirmed")
        def send(service, operation, **arguments):
            retained = store.read("delete", request)
            require(service == "cloudformation" and operation == "delete-stack" and retained is not None
                and arguments == {"StackName": request["stack_id"], "ClientRequestToken": retained["operation_id"]}
                and self.operator == qualified.parameters["SetupOperatorArn"], "retirement-operation-prohibited")
            self._setup_gate(request, retained, deleting=qualified, store=store)
            if witness is not None:
                require(OWNER.RESERVATIONS.write_exclusive(dispatch_path, {"operation_id": retained["operation_id"],
                    "request_sha256": retained["request_sha256"], "source_artifact": self.source_artifact,
                    "not_submitted_sha256": OWNER._digest(witness)}), "execution-custody-unconfirmed")
            return OWNER.SESSION_CLI.CLI.invoke_json(["aws", "cloudformation", "delete-stack", "--stack-name", request["stack_id"],
                "--client-request-token", retained["operation_id"], "--profile", self.configuration["profile"],
                "--region", records.region, "--output", "json", "--no-cli-pager", "--no-cli-auto-prompt",
                "--cli-connect-timeout", "10", "--cli-read-timeout", "20"], timeout=35,
                empty_body="empty-string", object_only=True,
                environment={**self.environment, "AWS_MAX_ATTEMPTS": "1", "AWS_PAGER": "",
                    "AWS_CLI_AUTO_PROMPT": "off", "AWS_IGNORE_CONFIGURED_ENDPOINT_URLS": "true"})
        if witness is not None:
            self._unarmed(records)
            retained = store.read("delete", request)
            send("cloudformation", "delete-stack", StackName=request["stack_id"], ClientRequestToken=retained["operation_id"])
            return False
        OWNER.CHANGE_SETS.delete(send, store, phase="delete", request=request,
            arguments={"StackName": request["stack_id"]},
            precondition=lambda _: self._unarmed(records) if unused else require(records.observe_cleanup_completion() is not None, "cleanup-not-completed"),
            observe=lambda _: None, passthrough=(SetupFailure,))
        return False


class PublicationStartup(Startup):
    """Source-qualified registry bootstrap; never admits an application worker."""
    def __init__(self, *, root, environment):
        self.root, self.environment = Path(root), dict(environment)
        require(not self.environment.get("CODEBUILD_BUILD_ARN"), "target-invalid")
        self.preparation = module("session_publication_preparation", self.root /
            "scripts/04.deploy/lifecycle/00-target-alignment/provider-adapters/aws/preparation-inputs.py")
        self.configuration = self.preparation.load(self.root, "kanbien-core-platform", "entity-smoke")
        self.realization = module("session_publication_realization", self.root /
            "scripts/04.deploy/operational-realization-gate/evidence.py")
        self.realization_contract = self.preparation.read_document(self.root,
            "infra/04.deploy/03.product/image/environment-session-controller/setup-realization-contract.v2.yml")
        require(self.realization.GATE.validate_contract(self.realization_contract) ==
            "environment-session-setup-control", "realization-contract-unconfirmed")
        self.control = {"stack": "kanbien-environment-session-controller-publication", "template":
            "infra/04.deploy/03.product/targets/kanbien-core-platform/30-provider-realization/aws/cloudformation/environment-session-controller-publication.yml"}
        # Both pair slots deliberately name this one fixed stack; inherited
        # application/records entry points cannot select a different resource.
        self.control.update(records_stack=self.control["stack"], records_template=self.control["template"])
        previous_store = SetupStore(self.root / ".cache/environment-session-setup/publication")
        self.clock = lambda: int(datetime.now(timezone.utc).timestamp())
        self.binding = {"expires_at": self.clock() + 900}
        self._qualify_operator_source()
        self.store = SetupStore(previous_store.root / self.source_artifact.removeprefix("sha256:"))
        original = previous_store.root / "control-prepare.json"
        OWNER.RESERVATIONS.no_symlinks(original)
        if original.exists():
            self._read_predecessor(previous_store)

    def _read_predecessor(self, previous_store):
        try:
            previous = json.loads((previous_store.root / "control-prepare.json").read_text())["request"]
            prepared = previous_store.read("prepare", previous)
            execution = previous_store.read("execute", previous)
            require(prepared is not None and execution is not None, "predecessor-execution-unconfirmed")
            path = previous_store.root / "control-execution-not-submitted.json"
            OWNER.RESERVATIONS.no_symlinks(path)
            witness = json.loads(path.read_text())
            require(witness.get("schema") == "deploy/environment-session-setup-non-submission/v1"
                and witness.get("effect") == "not-submitted"
                and witness.get("operation_id") == execution["operation_id"]
                and witness.get("request_sha256") == execution["request_sha256"]
                and witness.get("source_artifact") == previous["source_artifact"]
                and witness.get("origin") in ("setup-pre-provider-guard", "operator-witnessed-command-result")
                and re.fullmatch(r"environment-session-setup-[a-z-]+", str(witness.get("reason"))),
                "predecessor-non-submission-unconfirmed")
            OWNER.RECORDS.checked_time(witness.get("observed_at"))
            self.original_preparation, self.predecessor_operation_id = prepared, execution["operation_id"]
        except (OSError, ValueError, KeyError, TypeError, OWNER.RESERVATIONS.ReservationFailure):
            raise SetupFailure("predecessor-custody-unconfirmed") from None

    def advance(self):
        return self._stack("control", self.control["stack"], self.control["template"],
            {"ExistingGitHubOidcProviderArn": "arn:aws:iam::337159794548:oidc-provider/token.actions.githubusercontent.com"})


if __name__ == "__main__":
    import argparse
    import os
    parser = argparse.ArgumentParser(description="Set up controller publication or recover explicitly approved original session metadata.")
    parser.add_argument("operation", choices=("publication", "recover-setup", "recover-completions", "recover-cleanup"))
    parser.add_argument("--input", type=Path)
    parser.add_argument("--failed-expiry-control-fingerprint")
    parser.add_argument("--stop-unused-expiry", action="store_true")
    parser.add_argument("--empty-review", action="store_true")
    args = parser.parse_args()
    try:
        if args.operation == "publication":
            require(args.failed_expiry_control_fingerprint is None and not args.stop_unused_expiry and not args.empty_review, "input-invalid")
            startup = PublicationStartup(root=ROOT, environment=dict(os.environ))
            advance = startup.advance
        else:
            if args.operation in {"recover-completions", "recover-cleanup"}:
                require(args.failed_expiry_control_fingerprint is None and not args.stop_unused_expiry
                    and not args.empty_review, "input-invalid")
            require(args.input is not None and args.input.stat().st_size <= 131072, "input-invalid")
            document = json.loads(args.input.read_text(), object_pairs_hook=OWNER.RECORDS._duplicate_safe)
            startup = Startup.recovery(root=ROOT, document=document, environment=dict(os.environ),
                failed_expiry_fingerprint=args.failed_expiry_control_fingerprint, stop_unused_expiry=args.stop_unused_expiry, empty_review=args.empty_review)
            advance = (lambda: startup.recover_completion_records(finalize_cleanup=args.operation == "recover-cleanup")) if args.operation in {"recover-completions", "recover-cleanup"} else (
                lambda: True if startup.recover_unarmed() else None)
        deadline = time.monotonic() + 600
        while advance() is None:
            if time.monotonic() >= deadline:
                print(json.dumps({"status": "pending", "reason": "environment-session-" +
                    ("publication-pending" if args.operation == "publication" else "setup-recovery-pending")}))
                raise SystemExit(2)
            time.sleep(5)
        print(json.dumps({"status": "completed", "stage": "publication-infrastructure" if args.operation == "publication"
            else "completion-record-recovery" if args.operation == "recover-completions"
            else "cleanup-record-recovery" if args.operation == "recover-cleanup"
            else "empty-review-setup-recovery" if args.empty_review
            else "pre-application-setup-recovery" if args.stop_unused_expiry else "unarmed-setup-recovery"}))
    except Exception as failure:
        fallback = "environment-session-" + ("publication-unconfirmed" if args.operation == "publication" else "setup-recovery-unconfirmed")
        code = getattr(failure, "code", fallback)
        safe = code if re.fullmatch(r"[a-z][a-z0-9-]{1,100}", str(code)) else fallback
        print(json.dumps({"status": "blocked", "reason": safe}))
        raise SystemExit(1)
