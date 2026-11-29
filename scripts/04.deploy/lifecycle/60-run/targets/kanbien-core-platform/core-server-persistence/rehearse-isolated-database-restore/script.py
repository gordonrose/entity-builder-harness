#!/usr/bin/env python3
"""Govern one fixed isolated native PostgreSQL restore proof."""
from __future__ import annotations
import argparse, hashlib, importlib.util, json, re, subprocess, time
try:import fcntl
except ImportError:fcntl=None
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any
ROOT=Path(__file__).resolve().parents[8]
REGION="eu-west-1"; DATABASE="kanbien-core-platform-persistence"; CLUSTER="kanbien-core-platform"; SERVICE="kanbien-core-platform-core-server-persistence"; STACK="kanbien-core-platform-core-server-persistence"; FOUNDATION="kanbien-core-platform-foundation"; LOG_GROUP="/aws/ecs/kanbien-core-platform"
EVIDENCE_CLASS="live"  # Only isolated imported test harnesses may change this; no CLI bypass.
SNAPSHOT=re.compile(r"^kanbien-core-platform-persistence-recovery-(?P<day>[0-9]{8})(?P<suffix>-[a-z0-9]{1,8})?$"); RECORD_ID="core-persistence-acceptance-v1"; FACT_DIGEST=hashlib.sha256(b"kanbien-core-persistence-acceptance-v1").hexdigest(); DEADLINE=120
RESTORE_ACCEPTED_RESULT="KANBIEN_CORE_PERSISTENCE_RESTORED_RECORD_RETRIEVED"
OPERATION_DIAGNOSTICS=ROOT/"infra/04.deploy/03.product/targets/kanbien-core-platform/20-scopes/core-server-persistence/30-release-evidence/operation-diagnostics"
# IAM policy observation confirms the target binding, but RDS IAM database
# authentication is separately eventually consistent.  This is a bounded
# *pre-launch stabilization wait*, not an automatic retry of a verifier that
# has already started or completed.
RESTORATION_IDENTITY_STABILIZATION_SECONDS=60
# IAM is global.  CloudTrail Event History records its management events in
# the global-event region rather than this target's regional RDS control plane.
IAM_CLOUDTRAIL_REGION="us-east-1"
# RDS exports server logs asynchronously.  The controller makes one bounded
# *read-only* observation for a completed verifier task and never retains the
# raw events, log-stream names, endpoint, or any provider text.  A later
# reconciliation may make the same read-only observation if delivery lagged.
RESTORE_SERVER_LOG_LOOKBACK_SECONDS=30
RESTORE_SERVER_LOG_TAIL_SECONDS=300
RESTORE_SERVER_LOG_EVENT_LIMIT=100
LOG_READ_LIMIT=3
DIAGNOSTIC_RESULT="KANBIEN_CORE_PERSISTENCE_CONNECTION_DIAGNOSED"
DIAGNOSTIC_COMPLETION_SCHEMA="deploy/persistence-connection-diagnostic-completion/v1"
RESTORE_REJECTED_RESULTS={
 "PERSISTENCE_RESTORE_VERIFICATION_CONFIGURATION_INVALID",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_RECORD_MISMATCH",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_AUTHENTICATION_REJECTED",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_IAM_TOKEN_UNAVAILABLE",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_IAM_TOKEN_MATERIAL_INVALID",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_PERMISSION_DENIED",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_CONTENT_UNAVAILABLE",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_CONNECTION_UNAVAILABLE",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_TRANSPORT_UNAVAILABLE",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_TLS_NEGOTIATION_UNAVAILABLE",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_DATABASE_HANDSHAKE_UNAVAILABLE",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_QUERY_UNAVAILABLE",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_TLS_TRUST_INVALID",
 "KANBIEN_CORE_PERSISTENCE_RESTORE_VERIFICATION_UNAVAILABLE",
}
def load():
 p=ROOT/"scripts/04.deploy/lifecycle/50-deploy/targets/kanbien-core-platform/core-server-persistence/prepare-candidate/script.py"; s=importlib.util.spec_from_file_location("prepare",p); m=importlib.util.module_from_spec(s); assert s and s.loader; s.loader.exec_module(m); return m
def proof_receipts():
 p=Path(__file__).resolve().parents[8]/"scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/core-server-persistence/proof-receipts.py"; s=importlib.util.spec_from_file_location("persistence_proof_receipts",p); m=importlib.util.module_from_spec(s); assert s and s.loader; s.loader.exec_module(m); return m
def task_evidence():
    path = Path(__file__).resolve().parents[1] / "ecs-task-evidence.py"
    spec = importlib.util.spec_from_file_location("persistence_ecs_task_evidence", path)
    module = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    spec.loader.exec_module(module)
    return module


def task_operations():
    path=Path(__file__).resolve().parents[8]/"scripts/04.deploy/shared/provider-adapters/aws/tasks.py"
    spec=importlib.util.spec_from_file_location("persistence_restore_task_observation",path)
    module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
    return module


def native_task_owner():
 path=Path(__file__).resolve().parents[1]/"task-operations.py"
 spec=importlib.util.spec_from_file_location("restore_native_task_owner",path)
 owner=importlib.util.module_from_spec(spec);spec.loader.exec_module(owner);return owner

RESOURCE_OPERATIONS=native_task_owner().module("restore_resource_originals",Path(__file__).resolve().parents[1]/"snapshot-operations.py")


class RestoreResourceStore(RESOURCE_OPERATIONS.RESERVATIONS.ImmutableReservationStore):
 schema="deploy/persistence-restore-reservation/v1"
 operation_prefix="kp-"
 failure=staticmethod(lambda code:RESOURCE_OPERATIONS.OperationFailure("persistence-restore-"+code))
 validate_time=staticmethod(RESOURCE_OPERATIONS.timestamp)
 def path_for(self,phase,request):
  required={"database","snapshot","source_resource_id","record_proof_sha256","instance_class","subnet_group","security_group"}
  if (phase!="restore-database" or not isinstance(request,dict) or set(request)!=required
      or not isinstance(request["snapshot"],str) or SNAPSHOT.fullmatch(request["snapshot"]) is None
      or request["database"]!=restore_id(request["snapshot"])
      or not isinstance(request["source_resource_id"],str) or re.fullmatch(r"db-[A-Za-z0-9]+",request["source_resource_id"]) is None
      or not isinstance(request["record_proof_sha256"],str) or re.fullmatch(r"[a-f0-9]{64}",request["record_proof_sha256"]) is None
      or not isinstance(request["instance_class"],str) or re.fullmatch(r"db\.[a-z0-9]+\.[a-z0-9]+",request["instance_class"]) is None
      or not isinstance(request["subnet_group"],str) or re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]{0,254}",request["subnet_group"]) is None
      or not isinstance(request["security_group"],str) or re.fullmatch(r"sg-(?:[a-f0-9]{8}|[a-f0-9]{17})",request["security_group"]) is None):raise self.failure("resource-request-invalid")
  return self.root/(request["database"]+".json")


def restore_resource_store():
 return RestoreResourceStore(RESOURCE_OPERATIONS.store(ROOT).root.parent/"persistence-restores")


def scheduling_resource_census():
 return restore_resource_store().records()


class RestoreCleanupStore(RESOURCE_OPERATIONS.RESERVATIONS.ImmutableReservationStore):
 schema="deploy/persistence-restore-cleanup-reservation/v1"
 operation_prefix="kp-"
 failure=staticmethod(lambda code:RESOURCE_OPERATIONS.OperationFailure("persistence-restore-cleanup-"+code))
 validate_time=staticmethod(RESOURCE_OPERATIONS.timestamp)
 def path_for(self,phase,request):
  if phase!="delete-restored-database" or not isinstance(request,dict) or set(request) not in ({"creation","resource_id","terminal"},{"creation","resource_id","terminal","database_facts"}):raise self.failure("request-invalid")
  if "database_facts" in request and (not RESOURCE_OPERATIONS.SNAPSHOTS.valid_database_facts(request["database_facts"]) or request["database_facts"]["resource_id"]!=request["resource_id"]):raise self.failure("request-invalid")
  creation=request["creation"]
  if not isinstance(creation,dict):raise self.failure("request-invalid")
  source=creation.get("request")
  restore_resource_store().path_for("restore-database",source)
  RestoreResourceStore.validate_record("restore-database",source,creation,validate_time=RESOURCE_OPERATIONS.timestamp)
  if not isinstance(request["resource_id"],str) or re.fullmatch(r"db-[A-Za-z0-9]+",request["resource_id"]) is None:raise self.failure("request-invalid")
  terminal=request["terminal"]
  if (not isinstance(terminal,dict) or set(terminal)!={"outcome","tasks"}
      or terminal["outcome"] not in {"proof-completed","proof-failed","restore-failed"}
      or not isinstance(terminal["tasks"],list) or len(terminal["tasks"])>100):raise self.failure("terminal-invalid")
  for task in terminal["tasks"]:
   if (not isinstance(task,dict) or set(task)!={"arn","definition","operation_id","stopped_at","exit_code"}
       or re.fullmatch(r"arn:aws:ecs:eu-west-1:337159794548:task/kanbien-core-platform/[a-f0-9]{32}",str(task["arn"])) is None
       or re.fullmatch(r"arn:aws:ecs:eu-west-1:337159794548:task-definition/kanbien-core-platform-persistence-restoration-verifier:[1-9][0-9]*",str(task["definition"])) is None
       or re.fullmatch(r"kanbien-(?:restore|connect)-[a-f0-9]{16}",str(task["operation_id"])) is None
       or parsed_time(task["stopped_at"]) is None or type(task["exit_code"]) is not int):raise self.failure("terminal-invalid")
  return self.root/(source["database"]+".json")


def restore_cleanup_store():
 return RestoreCleanupStore(restore_resource_store().root.parent/"persistence-restore-cleanup")


def original_restore_resource(rid):
 values=[value for value in restore_resource_store().records() if value["request"]["database"]==rid]
 if len(values)>1:raise ValueError()
 return values[0] if values else None


def scheduling_resource_cleanup(original):
 """Validate retained native absence custody; callers still reobserve AWS."""
 request=original.get("request") if isinstance(original,dict) else None
 restore_resource_store().path_for("restore-database",request)
 if restore_resource_store().read("restore-database",request)!=original:raise ValueError()
 path=restore_cleanup_store().root/"completed"/(request["database"]+".json")
 RESOURCE_OPERATIONS.RESERVATIONS.no_symlinks(path)
 if not path.exists():return None
 with path.open("rb") as stream:raw=stream.read(65537)
 if len(raw)>65536:raise ValueError()
 receipt=json.loads(raw)
 fields={"schema","creation","deletion","database","temporary_authority","verifier_tasks","observed_at"}
 if (not isinstance(receipt,dict) or set(receipt)!=fields or receipt["schema"]!="deploy/persistence-restore-resource-cleanup/v1"
     or receipt["creation"]!=original or receipt["database"]!="absent" or receipt["temporary_authority"]!="absent"
     or receipt["verifier_tasks"]!="none-active"):raise ValueError()
 deletion=receipt["deletion"]
 if not isinstance(deletion,dict) or deletion.get("request",{}).get("creation")!=original:raise ValueError()
 if restore_cleanup_store().read("delete-restored-database",deletion["request"])!=deletion:raise ValueError()
 if RESOURCE_OPERATIONS.timestamp(receipt["observed_at"])<RESOURCE_OPERATIONS.timestamp(deletion["reserved_at"]):raise ValueError()
 return receipt


def scheduling_resource_facts(original):
 """Read sizing from the retained original deletion request after absence."""
 if restore_resource_store().read("restore-database",original["request"])!=original:raise ValueError()
 values=[value for value in restore_cleanup_store().records() if value["request"]["creation"]==original]
 if len(values)>1:raise ValueError()
 return values[0]["request"].get("database_facts") if values else None


def checked_clone_cleanup(original,restored,listed,definition):
 """Actual terminal facts authorize cleanup only, never successful recovery."""
 request=original["request"]
 expected={"Target":CLUSTER,"Purpose":"isolated-persistence-restore-rehearsal",
  "RecoverySnapshot":request["snapshot"],"SourceDatabaseResourceId":request["source_resource_id"],
  "RetainedRecordId":RECORD_ID,"RecordProofDigest":"sha256:"+request["record_proof_sha256"],"ResourceOperation":original["operation_id"]}
 if existing_restore_binding(restored,request["database"],expected)!="ok":raise ValueError()
 selected=[]
 for task in listed:
  containers=task.get("containers")
  if task.get("taskDefinitionArn")!=definition or task.get("lastStatus")!="STOPPED" or not isinstance(containers,list) or len(containers)!=1 or type(containers[0].get("exitCode")) is not int:raise ValueError()
  selected.append({"arn":task["taskArn"],"definition":definition,"operation_id":task.get("startedBy"),
   "stopped_at":task.get("stoppedAt"),"exit_code":containers[0]["exitCode"]})
 own=[task for task in selected if task["operation_id"]==restore_run_identity(restored)]
 if restored.get("DBInstanceStatus") in {"failed","incompatible-restore","inaccessible-encryption-credentials","storage-full"}:outcome="restore-failed"
 elif len(own)==1 and own[0]["exit_code"]!=0:outcome="proof-failed"
 else:
  path=restore_reservation_path(restore_run_identity(restored))
  task_original=read_restore_reservation(path) if path.exists() else None
  if task_original is None or restore_completion(task_original) is None:raise ValueError()
  outcome="proof-completed"
 value={"creation":original,"resource_id":restored.get("DbiResourceId"),"terminal":{"outcome":outcome,"tasks":selected}}
 observed=RESOURCE_OPERATIONS.SNAPSHOTS.database_facts(restored)
 if observed is not None:value["database_facts"]=observed
 restore_cleanup_store().path_for("delete-restored-database",value)
 return value


def restore_resource_request(src,sid,rid,proof,ctl):
 digest=proof["integrity"]["payload_sha256"]
 if not isinstance(digest,str) or re.fullmatch(r"sha256:[a-f0-9]{64}",digest) is None:raise ValueError("restore-record-proof-digest-invalid")
 request={"database":rid,"snapshot":sid,"source_resource_id":src.get("DbiResourceId"),
  "record_proof_sha256":digest.removeprefix("sha256:"),"instance_class":src.get("DBInstanceClass"),
  "subnet_group":src.get("DBSubnetGroup",{}).get("DBSubnetGroupName"),"security_group":ctl["PersistenceRestoredDatabaseSecurityGroupId"]}
 restore_resource_store().path_for("restore-database",request)
 return request

def restore_reservation_path(operation):
 if re.fullmatch(r"kanbien-restore-[a-f0-9]{16}",str(operation)) is None:raise ValueError()
 git=subprocess.run(["git","-C",str(ROOT),"rev-parse","--absolute-git-dir"],check=True,capture_output=True,text=True).stdout.strip()
 return Path(git)/"persistence-restoration-verifier"/(operation+".json")

def read_restore_reservation(path,mode="verify"):
 owner=native_task_owner();value=owner.JOURNAL.read(path)
 fields={"schema","mode","operation_id","predecessor","request","task_arn","proof_receipt","proof_sha256","integrity"}
 if not isinstance(value,dict) or set(value) not in (fields,fields|{"reserved_at"}) or value["schema"]!="deploy/persistence-restoration-verifier-operation/v1" or value["mode"]!=mode or mode!="verify":raise ValueError()
 if "reserved_at" in value and parsed_time(value["reserved_at"]) is None:raise ValueError()
 if re.fullmatch(r"kanbien-restore-[a-f0-9]{16}",str(value["operation_id"])) is None or value["predecessor"] is not None:raise ValueError()
 if (value["proof_receipt"] is None)!=(value["proof_sha256"] is None):raise ValueError()
 if value["proof_receipt"] is not None and (not isinstance(value["proof_receipt"],str) or Path(value["proof_receipt"]).is_absolute() or ".." in Path(value["proof_receipt"]).parts or re.fullmatch(r"[a-f0-9]{64}",str(value["proof_sha256"])) is None):raise ValueError()
 request=value["request"]
 if not isinstance(request,dict) or set(request)!={"task_definition","network","overrides","deadline_seconds","snapshot","restored_database","database_resource_id"}:raise ValueError()
 if re.fullmatch(r"arn:aws:ecs:eu-west-1:337159794548:task-definition/kanbien-core-platform-persistence-restoration-verifier:[1-9][0-9]*",str(request["task_definition"])) is None or not isinstance(request["network"],str) or not request["network"] or request["deadline_seconds"]!=DEADLINE:raise ValueError()
 if SNAPSHOT.fullmatch(str(request["snapshot"])) is None or request["restored_database"]!=request["snapshot"].replace("-recovery-","-restore-",1) or re.fullmatch(r"db-[A-Za-z0-9-]+",str(request["database_resource_id"])) is None or value["operation_id"]!=restore_run_identity({"DbiResourceId":request["database_resource_id"]}):raise ValueError()
 rows=request["overrides"]
 if not isinstance(rows,dict) or set(rows)!={"containerOverrides"} or not isinstance(rows["containerOverrides"],list) or len(rows["containerOverrides"])!=1:raise ValueError()
 container=rows["containerOverrides"][0]
 if not isinstance(container,dict) or set(container)!={"name","environment"} or container["name"]!="persistence-restoration-verifier":raise ValueError()
 environment=container["environment"]
 if not isinstance(environment,list) or any(not isinstance(row,dict) or set(row)!={"name","value"} or not isinstance(row["name"],str) or not isinstance(row["value"],str) for row in environment):raise ValueError()
 checked={row["name"]:row["value"] for row in environment}
 if len(checked)!=len(environment) or set(checked)!={"PERSISTENCE_POSTGRES_HOST","PERSISTENCE_POSTGRES_IAM_AUTHENTICATION_REFERENCE","PERSISTENCE_ACCEPTANCE_RECORD_ID","PERSISTENCE_ACCEPTANCE_FACT_DIGEST"} or not checked["PERSISTENCE_POSTGRES_HOST"] or checked["PERSISTENCE_POSTGRES_IAM_AUTHENTICATION_REFERENCE"]!=restore_identity_resource({"DbiResourceId":request["database_resource_id"]}) or checked["PERSISTENCE_ACCEPTANCE_RECORD_ID"]!=RECORD_ID or checked["PERSISTENCE_ACCEPTANCE_FACT_DIGEST"]!=FACT_DIGEST:raise ValueError()
 if value["task_arn"] is not None and re.fullmatch(r"arn:aws:ecs:eu-west-1:337159794548:task/kanbien-core-platform/[a-f0-9]{32}",str(value["task_arn"])) is None:raise ValueError()
 if value["integrity"]!=hashlib.sha256(owner.JOURNAL.canonical({key:item for key,item in value.items() if key!="integrity"})).hexdigest():raise ValueError()
 return value

def restore_completion(value):
 if value["proof_receipt"] is None:return None
 path=ROOT/value["proof_receipt"]
 if any(item.is_symlink() for item in (path,*path.parents)) or not path.resolve().is_relative_to(ROOT.resolve()) or hashlib.sha256(path.read_bytes()).hexdigest()!=value["proof_sha256"]:raise ValueError()
 receipt=proof_receipts().validate(json.loads(path.read_text()))
 if receipt["proof_type"]!="restore" or receipt["operation"]!="isolated-restore" or receipt["task"]["arn"]!=value["task_arn"] or receipt["task"]["definition"]!=value["request"]["task_definition"] or receipt["task"]["exit_code"]!=0 or receipt["task"]["result_code"]!=RESTORE_ACCEPTED_RESULT or receipt["context"]["snapshot"]!=value["request"]["snapshot"] or receipt["context"]["restored_database"]!=value["request"]["restored_database"]:raise ValueError()
 return receipt

def scheduling_reservation_census(task_definition_arns=None):
 owner=native_task_owner()
 return owner.reservation_census(ROOT,"persistence-restoration-verifier",{"verify"},read_restore_reservation,task_definition_arns)

def reserve_restore_verifier(operation,request):
 owner=native_task_owner();journal=owner.JOURNAL;path=restore_reservation_path(operation)
 journal.directory(path.parent.parent,path.parent.name)
 marker=b"persistence-restoration-verifier-operation/v1\n"
 with journal.locked(path,path.with_suffix(".lock"),marker,read_restore_reservation) as (path,descriptor,value):
  def reserve():return journal.reserve(path,descriptor,value,schema="deploy/persistence-restoration-verifier-operation/v1",marker=marker,mode="verify",request=request,new_operation=False,expected=None,completed=lambda _:None,operation_id=operation)
  return reserve()


def emit(verdict,*codes,facts=None):
 v={"schema":"deploy/isolated-persistence-restore-rehearsal-report/v1","target":"kanbien-core-platform","scope":"core-server-persistence","verdict":verdict,"findings":[{"code":c} for c in codes]};
 if facts:v["facts"]=facts
 print(json.dumps(v,sort_keys=True)); return 0 if verdict in {"restored","accepted","cleaned-up","diagnosed"} else 1
def restored_postgresql_log_group(restored_database):
 """Return the PostgreSQL group for compatibility with existing callers."""
 return f"/aws/rds/instance/{restored_database}/postgresql" if restored_database==restore_id_from_database(restored_database) else None

def restored_log_groups(restored_database):
 """Return only the two target-owned exports needed for IAM DB diagnosis."""
 if restored_database!=restore_id_from_database(restored_database):return ()
 prefix=f"/aws/rds/instance/{restored_database}/"
 return (prefix+"postgresql",prefix+"iam-db-auth-error")

def restore_id_from_database(restored_database):
 """Validate the deterministic restored identifier without accepting free text."""
 prefix="kanbien-core-platform-persistence-restore-"
 if not isinstance(restored_database,str) or not restored_database.startswith(prefix): return None
 suffix=restored_database[len(prefix):]
 return restored_database if re.fullmatch(r"[0-9]{8}(?:-[a-z0-9]{1,8})?",suffix) else None

def diagnostics():
 spec=importlib.util.spec_from_file_location("deployment_operation_diagnostics",Path(__file__).resolve().parents[8]/"scripts/04.deploy/shared/deployment-operation-diagnostics.py")
 module=importlib.util.module_from_spec(spec); assert spec and spec.loader; spec.loader.exec_module(module); return module

def persistence_diagnostics():
 spec=importlib.util.spec_from_file_location("persistence_deployment_diagnostics",Path(__file__).resolve().parents[8]/"scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/core-server-persistence/deployment-diagnostics/binding.py")
 module=importlib.util.module_from_spec(spec); assert spec and spec.loader; spec.loader.exec_module(module); return module

def classify_restored_postgresql_log_events(events):
 """Closed observations only; provider text never crosses this boundary."""
 if not isinstance(events,list) or any(not isinstance(event,dict) or not isinstance(event.get("message"),str) for event in events):return "persistence-restore-server-log-observation-invalid"
 if not events:return "persistence-restore-server-log-empty"
 for event in events[:RESTORE_SERVER_LOG_EVENT_LIMIT*LOG_READ_LIMIT]:
  text=event["message"].lower()
  if "password authentication failed" in text or "pam authentication failed" in text:return "persistence-restore-server-log-authentication-rejected"
  if "no pg_hba.conf entry" in text:return "persistence-restore-server-log-client-authentication-policy-rejected"
  if "role " in text and " does not exist" in text:return "persistence-restore-server-log-role-state-invalid"
 return "persistence-restore-server-log-no-classified-event"

def collect_log_group(m, group, start, end):
 """Read one allowlisted group and reduce it to bounded diagnostic facts."""
 events=[]; token=None; observation="incomplete"
 for attempt in range(1,LOG_READ_LIMIT+1):
  args=("--next-token",token) if token else ()
  ok,value,code=m.aws("logs","filter-log-events","--log-group-name",group,"--start-time",str(start),"--end-time",str(end),"--limit",str(RESTORE_SERVER_LOG_EVENT_LIMIT),"--no-paginate",*args)
  if not ok:
   unavailable=code=="aws-resource-missing"
   return {"classification":"persistence-restore-server-log-export-unavailable" if unavailable else "persistence-restore-server-log-observation-unavailable","status":"unavailable" if unavailable else "failed","observation":"unavailable" if unavailable else "failed","attempts":attempt}
  page=value.get("events") if isinstance(value,dict) else None
  if not isinstance(page,list) or len(page)>RESTORE_SERVER_LOG_EVENT_LIMIT or any(not isinstance(event,dict) or not isinstance(event.get("message"),str) or len(event["message"])>65536 for event in page):return {"classification":"persistence-restore-server-log-observation-invalid","status":"collected","observation":"malformed","attempts":attempt}
  events.extend(page)
  next_token=value.get("nextToken")
  if next_token is not None and (not isinstance(next_token,str) or not next_token):return {"classification":"persistence-restore-server-log-observation-invalid","status":"collected","observation":"malformed","attempts":attempt}
  if not next_token:
   observation="incomplete" if len(page)>=RESTORE_SERVER_LOG_EVENT_LIMIT else "complete"
   break
  if next_token==token:break
  token=next_token
 classification=classify_restored_postgresql_log_events(events)
 if observation=="complete":observation="empty" if not events else "unrecognized" if classification.endswith("no-classified-event") else "complete"
 return {"classification":classification,"status":"collected","observation":observation,"attempts":attempt}

def collect_server_logs(m, restored_database, task):
 groups=restored_log_groups(restored_database)
 started=parsed_time(task.get("startedAt")) if isinstance(task,dict) else None
 stopped=parsed_time(task.get("stoppedAt")) if isinstance(task,dict) else None
 if not groups or started is None or stopped is None or stopped<started:return {"classification":"persistence-restore-server-log-time-invalid","status":"failed","observation":"malformed","attempts":1}
 start=int((started-timedelta(seconds=RESTORE_SERVER_LOG_LOOKBACK_SECONDS)).timestamp()*1000)
 end=int((stopped+timedelta(seconds=RESTORE_SERVER_LOG_TAIL_SECONDS)).timestamp()*1000)
 observations=[collect_log_group(m,group,start,end) for group in groups]
 for value in observations:
  if value["status"]!="collected":return value
 classifications=[value["classification"] for value in observations]
 known=[value for value in classifications if value not in {"persistence-restore-server-log-empty","persistence-restore-server-log-no-classified-event"}]
 classification=known[0] if known else "persistence-restore-server-log-empty" if all(value=="persistence-restore-server-log-empty" for value in classifications) else "persistence-restore-server-log-no-classified-event"
 values=[value["observation"] for value in observations]
 observation="malformed" if "malformed" in values else "incomplete" if "incomplete" in values else "unrecognized" if "unrecognized" in values else "empty" if all(value=="empty" for value in values) else "complete"
 # The tail window is still open; export completion cannot be claimed yet.
 if stopped+timedelta(seconds=RESTORE_SERVER_LOG_TAIL_SECONDS)>datetime.now(timezone.utc) and observation=="complete":observation="incomplete"
 return {"classification":classification,"status":"collected","observation":observation,"attempts":max(value["attempts"] for value in observations)}

def collect_restored_postgresql_log_classification(m, restored_database, task):
 value=collect_server_logs(m,restored_database,task); return value["classification"],value["status"]

def persist_observation(module, report):
 encoded=json.dumps(report,sort_keys=True,separators=(",",":")); digest=hashlib.sha256(encoded.encode()).hexdigest()[:24]
 path=OPERATION_DIAGNOSTICS/f"{report['operation_id']}-{digest}.json"
 try:module.write_report(path,report,exclusive=True)
 except FileExistsError:
  if json.loads(path.read_text(encoding="utf-8"))!=report:raise ValueError("diagnostic-observation-collision")
 return path

def diagnostic_completion_path(operation):
 return OPERATION_DIAGNOSTICS/f"{operation}-completion.json"

def persist_diagnostic_completion(operation, restored_database, task):
 """Retain a terminal, allowlisted completion fact for cleanup reconciliation.

 This is deliberately not acceptance evidence: it only establishes that the
 owned one-shot diagnostic finished successfully, so a later ECS retention
 expiry cannot make cleanup permanently impossible.
 """
 containers=task.get("containers") if isinstance(task,dict) else None
 container=containers[0] if isinstance(containers,list) and len(containers)==1 and isinstance(containers[0],dict) else None
 task_arn=task.get("taskArn") if isinstance(task,dict) else None
 digest=container.get("imageDigest") if isinstance(container,dict) else None
 if not isinstance(operation,str) or not re.fullmatch(r"kanbien-connect-[a-f0-9]{16}",operation) or restore_id_from_database(restored_database)!=restored_database or not isinstance(task_arn,str) or re.fullmatch(rf"arn:aws:ecs:{re.escape(REGION)}:[0-9]{{12}}:task/{re.escape(CLUSTER)}/[a-f0-9]{{32}}",task_arn) is None or not isinstance(digest,str) or re.fullmatch(r"sha256:[a-f0-9]{64}",digest) is None:
  raise ValueError("diagnostic-completion-input-invalid")
 value={"schema":DIAGNOSTIC_COMPLETION_SCHEMA,"target":"kanbien-core-platform","scope":"core-server-persistence","operation_id":operation,"resource_logical_id":restored_database,"task_id":task_arn.rsplit("/",1)[-1],"artifact_identity":digest,"result_code":DIAGNOSTIC_RESULT}
 path=diagnostic_completion_path(operation)
 encoded=json.dumps(value,sort_keys=True,separators=(",",":"))
 if path.exists():
  if path.is_symlink() or path.stat().st_size>65536 or path.read_text(encoding="utf-8")!=encoded:raise ValueError("diagnostic-completion-conflict")
  return path
 path.parent.mkdir(parents=True,exist_ok=True)
 temporary=path.with_name("."+path.name+".pending")
 try:
  temporary.write_text(encoded,encoding="utf-8")
  temporary.replace(path)
 finally:temporary.unlink(missing_ok=True)
 return path

def diagnostic_completion_resolves(operation, restored_database):
 """Read only retained, closed facts; launch reservations never resolve themselves."""
 if not isinstance(operation,str) or restore_id_from_database(restored_database)!=restored_database:return False
 completion=diagnostic_completion_path(operation)
 try:
  if completion.is_file() and not completion.is_symlink() and completion.stat().st_size<=65536:
   value=json.loads(completion.read_text(encoding="utf-8"))
   if isinstance(value,dict) and set(value)=={"schema","target","scope","operation_id","resource_logical_id","task_id","artifact_identity","result_code"} and value.get("schema")==DIAGNOSTIC_COMPLETION_SCHEMA and value.get("target")=="kanbien-core-platform" and value.get("scope")=="core-server-persistence" and value.get("operation_id")==operation and value.get("resource_logical_id")==restored_database and value.get("result_code")==DIAGNOSTIC_RESULT and isinstance(value.get("task_id"),str) and re.fullmatch(r"[a-f0-9]{32}",value["task_id"]) and isinstance(value.get("artifact_identity"),str) and re.fullmatch(r"sha256:[a-f0-9]{64}",value["artifact_identity"]):return True
  # Older completed diagnostics predate the compact completion receipt. Their
  # already-validated terminal diagnostic reports are equivalent evidence;
  # an unknown launch reservation remains explicitly unresolved.
  for path in OPERATION_DIAGNOSTICS.glob(f"{operation}-*.json"):
   if path.name in {f"{operation}-launch.json",f"{operation}-completion.json"} or path.is_symlink() or path.stat().st_size>65536:continue
   report=diagnostics().validate(json.loads(path.read_text(encoding="utf-8")))
   if report.get("target")=="kanbien-core-platform" and report.get("scope")=="core-server-persistence" and report.get("operation_id")==operation and report.get("operation_outcome") in {"failed","rejected"} and report.get("facts",{}).get("resource_logical_id")==restored_database and report.get("evidence",{}).get("reference","").startswith(f"provider-operation:{operation}/"):return True
 except Exception:return False
 return False

def retain_verifier_rejection(m, operation, result, restored_database, task, execution=None, task_observation=None):
 """Report collection independently; never erase the safe operation failure."""
 if result not in RESTORE_REJECTED_RESULTS|{"persistence-restoration-verifier-completion-invalid"}:return ("persistence-diagnostic-original-result-invalid",)
 try:
  module=diagnostics()
  try:observation=collect_server_logs(m,restored_database,task)
  except Exception:observation={"classification":"persistence-restore-server-log-collection-failed","status":"failed","observation":"failed","attempts":1}
  containers=task.get("containers",[]); container=containers[0] if isinstance(containers,list) and len(containers)==1 and isinstance(containers[0],dict) else {}
  exit_status=container.get("exitCode"); exit_status=exit_status if type(exit_status) is int and 1<=exit_status<=255 else 1
  facts={"resource_logical_id":restored_database}
  artifact=container.get("imageDigest")
  if isinstance(artifact,str) and re.fullmatch(r"sha256:[a-f0-9]{64}",artifact):facts["artifact_identity"]=artifact
  task_id=task.get("taskArn","").rsplit("/",1)[-1] if isinstance(task.get("taskArn"),str) else ""
  evidence_reference=f"provider-operation:{operation}"+(f"/{task_id}" if re.fullmatch(r"[a-f0-9]{32}",task_id) else "")
  report=module.build_report(target="kanbien-core-platform",scope="core-server-persistence",operation_id=operation,stage="run",original_code=result,exit_status=exit_status,outcome="failed",classification=observation["classification"],evidence_reference=evidence_reference,next_decision="inspect-retained-evidence",collection_status=observation["status"],collection_observation=observation["observation"],collection_attempts=observation["attempts"],execution=execution,facts=facts,diagnostic=task_observation.get("diagnostic") if task_observation else None,related_diagnostics=task_observation.get("related_diagnostics") if task_observation else None,task_observation=("complete" if task_observation["status"] in {"accepted","rejected","diagnosed","diagnostic-failed"} else task_observation["status"]) if task_observation else None,task_attempts=task_observation["attempts"] if task_observation else None)
  persist_observation(module,report)
  findings=[]
  if observation["status"]!="collected":findings.append("persistence-diagnostic-collection-"+observation["status"])
  if task_observation and task_observation["status"] in {"failed","unavailable"}:findings.append("persistence-verifier-log-collection-"+task_observation["status"])
  return tuple(findings)
 except Exception:return ("persistence-diagnostic-report-write-failed",)

def outputs(m,name):
 ok,d,c=m.aws("cloudformation","describe-stacks","--stack-name",name); xs=d.get("Stacks") if ok and isinstance(d,dict) else None
 return ({x.get("OutputKey"):x.get("OutputValue") for x in xs[0].get("Outputs",[]) if isinstance(x,dict) and isinstance(x.get("OutputKey"),str) and isinstance(x.get("OutputValue"),str)},"ok") if isinstance(xs,list) and len(xs)==1 and isinstance(xs[0],dict) else (None,c if not ok else "persistence-restore-stack-outputs-unavailable")
def db(m,identifier):
 ok,d,c=m.aws("rds","describe-db-instances","--db-instance-identifier",identifier); xs=d.get("DBInstances") if ok and isinstance(d,dict) else None
 return (xs[0],"ok") if isinstance(xs,list) and len(xs)==1 and isinstance(xs[0],dict) else (None,c if not ok else "persistence-restore-database-unavailable")
def snapshot(m,identifier):
 ok,d,c=m.aws("rds","describe-db-snapshots","--db-snapshot-identifier",identifier); xs=d.get("DBSnapshots") if ok and isinstance(d,dict) else None
 return (xs[0],"ok") if isinstance(xs,list) and len(xs)==1 and isinstance(xs[0],dict) else (None,c if not ok else "persistence-recovery-point-unavailable")
def restore_id(snapshot_id):
 x=SNAPSHOT.fullmatch(snapshot_id); return f"kanbien-core-platform-persistence-restore-{x.group('day')}{x.group('suffix') or ''}" if x else None
def source(m):
 if not m.live_budget()[0]:return None,"target-budget-live-configuration-invalid"
 v,c=db(m,DATABASE)
 if not isinstance(v,dict) or v.get("DBInstanceStatus")!="available" or v.get("PubliclyAccessible") is not False or v.get("StorageEncrypted") is not True:return None,c if v is None else "persistence-restore-source-not-healthy"
 ok,d,c=m.aws("ecs","describe-services","--cluster",CLUSTER,"--services",SERVICE); xs=d.get("services") if ok and isinstance(d,dict) else None; s=xs[0] if isinstance(xs,list) and len(xs)==1 and isinstance(xs[0],dict) else None
 return (v,"ok") if isinstance(s,dict) and s.get("desiredCount")==1 and s.get("runningCount")==1 else (None,c if not ok else "persistence-restore-source-service-not-healthy")
def controls(m):
 s,c=outputs(m,STACK); f,_=outputs(m,FOUNDATION)
 needed={"CoreServerPersistenceRestorationVerifierTaskDefinitionArn","PersistenceRestorationVerifierSecurityGroupId","PersistenceRestoredDatabaseSecurityGroupId","PersistenceRestorationVerifierTaskRoleName"}
 if not isinstance(s,dict) or not needed<=s.keys() or any(not s[k] for k in needed):return None,"persistence-restore-control-surface-unavailable"
 if not isinstance(f,dict) or not isinstance(f.get("PrivateSubnetIds"),str) or not f["PrivateSubnetIds"]:return None,"persistence-restore-private-network-unavailable"
 s["PrivateSubnetIds"]=f["PrivateSubnetIds"];return s,"ok"
def correct(restored,src,group):
 attached=[x.get("VpcSecurityGroupId") for x in restored.get("VpcSecurityGroups",[]) if isinstance(x,dict)]; a=src.get("DBSubnetGroup",{}).get("DBSubnetGroupName") if isinstance(src.get("DBSubnetGroup"),dict) else None; b=restored.get("DBSubnetGroup",{}).get("DBSubnetGroupName") if isinstance(restored.get("DBSubnetGroup"),dict) else None
 exports=restored.get("EnabledCloudwatchLogsExports")
 return restored.get("DBInstanceStatus")=="available" and restored.get("PubliclyAccessible") is False and restored.get("StorageEncrypted") is True and restored.get("IAMDatabaseAuthenticationEnabled") is True and restored.get("Engine")=="postgres" and attached==[group] and isinstance(a,str) and a==b and isinstance(exports,list) and set(exports)=={"postgresql","iam-db-auth-error"}
def parsed_time(value):
 if not isinstance(value,str):return None
 try:
  parsed=datetime.fromisoformat(value.replace("Z","+00:00"))
  return parsed.astimezone(timezone.utc) if parsed.tzinfo is not None else None
 except (ValueError,TypeError,OverflowError):return None

def read_record_proof(path):
 """A retained successful create/read proves this fixed record existed by stop."""
 try:
  receipt=proof_receipts().validate(json.loads(Path(path).read_text(encoding="utf-8")))
 except (OSError,UnicodeError,ValueError,TypeError,KeyError):return None,"persistence-restore-record-proof-invalid"
 task=receipt["task"]; context=receipt["context"]; provenance=receipt["provenance"]
 results={"create":"KANBIEN_CORE_PERSISTENCE_RECORD_ACCEPTED","read":"KANBIEN_CORE_PERSISTENCE_RECORD_RETRIEVED"}
 operation=receipt.get("operation")
 if receipt.get("proof_type")!="verifier" or not isinstance(operation,str) or operation not in results or context.get("record_id")!=RECORD_ID or task.get("result_code")!=results[operation] or task.get("exit_code")!=0:return None,"persistence-restore-record-proof-binding-invalid"
 if provenance.get("controller")!="verify-candidate" or provenance.get("collection_method")!="ecs-terminal-task+task-definition+safe-log" or provenance.get("evidence_class","live")!=EVIDENCE_CLASS:return None,"persistence-restore-record-proof-provenance-invalid"
 definition=task.get("definition"); image=task.get("image_digest")
 if not isinstance(definition,str) or re.fullmatch(r"arn:aws:ecs:eu-west-1:337159794548:task-definition/kanbien-core-platform-persistence-verifier:[1-9][0-9]*",definition) is None or not isinstance(image,str) or re.fullmatch(r"sha256:[a-f0-9]{64}",image) is None:return None,"persistence-restore-record-proof-identity-invalid"
 started=parsed_time(task.get("started_at")); stopped=parsed_time(task.get("stopped_at")); collected=parsed_time(provenance.get("collected_at"))
 deadline=context.get("completion_deadline_seconds"); duration=context.get("completion_duration_seconds")
 if started is None or stopped is None or collected is None or not started<=stopped<=collected or type(deadline) is not int or deadline<=0 or type(duration) is not int or duration!=int((stopped-started).total_seconds()) or duration>deadline:return None,"persistence-restore-record-proof-time-invalid"
 return receipt,"ok"

def recovery_point_binding(src,point,sid,rid,proof):
 """Bind source incarnation, retained record and exact snapshot before restore."""
 if not isinstance(src,dict) or not isinstance(point,dict) or rid!=restore_id(sid):return None,"persistence-restore-rehearsal-identity-invalid"
 resource=src.get("DbiResourceId")
 if src.get("DBInstanceIdentifier")!=DATABASE or point.get("DBSnapshotIdentifier")!=sid or point.get("DBInstanceIdentifier")!=DATABASE or not isinstance(resource,str) or not resource or point.get("DbiResourceId")!=resource:return None,"persistence-restore-snapshot-source-mismatch"
 created=parsed_time(src.get("InstanceCreateTime")); taken=parsed_time(point.get("SnapshotCreateTime"))
 original=parsed_time(point.get("OriginalSnapshotCreateTime")) if "OriginalSnapshotCreateTime" in point else taken
 started=parsed_time(proof["task"].get("started_at")); stopped=parsed_time(proof["task"].get("stopped_at"))
 if created is None or taken is None or original is None or started is None or stopped is None or original>taken:return None,"persistence-restore-recovery-time-invalid"
 if created>started:return None,"persistence-restore-record-source-incarnation-mismatch"
 if stopped>original:return None,"persistence-restore-snapshot-precedes-retained-record"
 tags={"Target":"kanbien-core-platform","Purpose":"isolated-persistence-restore-rehearsal","RecoverySnapshot":sid,"SourceDatabaseResourceId":resource,"RetainedRecordId":RECORD_ID,"RecordProofDigest":proof["integrity"]["payload_sha256"]}
 facts={"snapshot":sid,"restored_database":rid,"record_id":RECORD_ID,"record_proof_digest":proof["integrity"]["payload_sha256"],"source_database_resource_id":resource,"record_proven_at":stopped.isoformat().replace("+00:00","Z"),"snapshot_recovery_time":original.isoformat().replace("+00:00","Z")}
 return (tags,facts),"ok"

def existing_restore_binding(value,rid,expected):
 if value.get("DBInstanceIdentifier")!=rid:return "persistence-restore-operation-binding-mismatch"
 tags=value.get("TagList")
 if not isinstance(tags,list) or not all(isinstance(item,dict) and isinstance(item.get("Key"),str) and isinstance(item.get("Value"),str) for item in tags):return "persistence-restore-operation-binding-unproven"
 actual={item["Key"]:item["Value"] for item in tags}
 if len(actual)!=len(tags) or not set(expected)<=set(actual):return "persistence-restore-operation-binding-unproven"
 return "ok" if all(actual[key]==value for key,value in expected.items()) else "persistence-restore-operation-binding-mismatch"

def restore(m,sid,rid,observe_only=False,record_proof_path=None):
 proof,code=read_record_proof(record_proof_path)
 if proof is None:return emit("blocked",code)
 src,c=source(m); point,pc=snapshot(m,sid); ctl,cc=controls(m)
 if src is None:return emit("blocked",c)
 if point is None or point.get("Status")!="available" or point.get("Encrypted") is not True or point.get("DBInstanceIdentifier")!=DATABASE:return emit("blocked",pc if point is None else "persistence-recovery-point-invalid")
 binding,code=recovery_point_binding(src,point,sid,rid,proof)
 if binding is None:return emit("blocked",code)
 tags,facts=binding
 if ctl is None:return emit("blocked",cc)
 try:
  request=restore_resource_request(src,sid,rid,proof,ctl)
  original_store=restore_resource_store()
  original=original_store.read("restore-database",request)
 except Exception:return emit("blocked","persistence-restore-original-resource-not-confirmed",facts=facts)
 if original is not None:tags={**tags,"ResourceOperation":original["operation_id"]}
 value,status=db(m,rid)
 if value is None:
  if status!="aws-resource-missing":return emit("uncertain",status,facts=facts)
  if observe_only:return emit("uncertain","persistence-restore-operation-not-observed",facts=facts)
  if original is not None:return emit("uncertain","persistence-restore-reserved-reconcile-only",facts={**facts,"operation_id":original["operation_id"]})
  subnet=src.get("DBSubnetGroup",{}).get("DBSubnetGroupName") if isinstance(src.get("DBSubnetGroup"),dict) else None; cls=src.get("DBInstanceClass")
  if not isinstance(subnet,str) or not isinstance(cls,str):return emit("blocked","persistence-restore-source-shape-invalid")
  try:
   original,fresh=original_store.reserve("restore-database",request)
   if type(fresh) is not bool or original_store.read("restore-database",request)!=original:raise ValueError()
   if not fresh:return emit("uncertain","persistence-restore-reserved-reconcile-only",facts={**facts,"operation_id":original["operation_id"]})
  except Exception:return emit("blocked","persistence-restore-original-resource-not-confirmed",facts=facts)
  tags={**tags,"ResourceOperation":original["operation_id"]}
  # IAM database authentication is not retained by an RDS snapshot restore.
  # It is required for the deliberately credential-free restoration verifier,
  # so establish it as part of the isolated copy's initial posture.
  ok,_,c=m.aws("rds","restore-db-instance-from-db-snapshot","--db-instance-identifier",rid,"--db-snapshot-identifier",sid,"--db-instance-class",cls,"--db-subnet-group-name",subnet,"--vpc-security-group-ids",ctl["PersistenceRestoredDatabaseSecurityGroupId"],"--no-publicly-accessible","--no-multi-az","--enable-iam-database-authentication","--enable-cloudwatch-logs-exports","postgresql","iam-db-auth-error","--copy-tags-to-snapshot","--tags",*[f"Key={key},Value={value}" for key,value in tags.items()])
  return emit("pending" if ok else "uncertain","persistence-restore-submitted-awaiting-provider-observation" if ok else c,facts=facts)
 bound=existing_restore_binding(value,rid,tags)
 if bound!="ok":return emit("uncertain" if bound.endswith("unproven") else "blocked",bound,facts=facts)
 if value.get("DBInstanceStatus") in {"creating","backing-up","modifying","rebooting","configuring-enhanced-monitoring","configuring-log-exports"}:return emit("pending","persistence-restore-still-provisioning",facts=facts)
 if value.get("DBInstanceStatus") in {"failed","incompatible-restore","inaccessible-encryption-credentials","storage-full"}:return emit("failed","persistence-restore-provider-failed",facts=facts)
 if value.get("DBInstanceStatus")!="available":return emit("uncertain","persistence-restore-provider-status-unknown",facts=facts)
 if value.get("IAMDatabaseAuthenticationEnabled") is not True:
  # Reconcile an older in-flight restore created before the initial posture
  # control existed. This changes only the disposable restored instance.
  if observe_only:return emit("uncertain","persistence-restored-database-iam-authentication-not-observed",facts=facts)
  ok,_,c=m.aws("rds","modify-db-instance","--db-instance-identifier",rid,"--enable-iam-database-authentication","--apply-immediately")
  return emit("pending" if ok else "uncertain","persistence-restored-database-iam-authentication-submitted" if ok else c,facts=facts)
 return emit("restored","persistence-restored-database-ready",facts=facts) if correct(value,src,ctl["PersistenceRestoredDatabaseSecurityGroupId"]) else emit("blocked","persistence-restored-database-posture-invalid")
def task_def_valid(m,arn):
 ok,d,_=m.aws("ecs","describe-task-definition","--task-definition",arn); t=d.get("taskDefinition") if ok and isinstance(d,dict) else None; cs=t.get("containerDefinitions") if isinstance(t,dict) else None
 if not isinstance(cs,list) or len(cs)!=1 or not isinstance(cs[0],dict):return False
 # ECS describes task-definition environment and secret fields as lower-case
 # ``name``/``value``/``valueFrom``.  Keep this parser deliberately narrow:
 # only the exact verifier shape may reach an isolated restored database.
 c=cs[0]; environment=c.get("environment",[]); secret_entries=c.get("secrets",[])
 if not isinstance(environment,list) or not isinstance(secret_entries,list) or not all(isinstance(item,dict) and isinstance(item.get("name"),str) for item in environment+secret_entries):return False
 env={x["name"]:x.get("value") for x in environment}; secrets={x["name"] for x in secret_entries}
 required={"PERSISTENCE_POSTGRES_PORT":"5432","PERSISTENCE_POSTGRES_DATABASE":"kanbienpersistence","PERSISTENCE_POSTGRES_SCHEMA":"platform","PERSISTENCE_RESTORE_RUNTIME_DATABASE_USERNAME":"core_runtime","PERSISTENCE_POSTGRES_IAM_AUTHENTICATION_REFERENCE":"restoration-identity-supplied-at-governed-task-run"}
 return c.get("name")=="persistence-restoration-verifier" and c.get("command")==["artifacts/kanbien-core-server-persistence-restore-verifier.main.js"] and not secrets and "PERSISTENCE_POSTGRES_HOST" not in env and "PERSISTENCE_RESTORE_DIAGNOSTIC_MODE" not in env and all(env.get(key)==value for key,value in required.items()) and isinstance(env.get("PERSISTENCE_POSTGRES_IAM_REGION"),str)

def restore_identity_resource(restored):
 resource=restored.get("DbiResourceId") if isinstance(restored,dict) else None
 return f"arn:aws:rds-db:eu-west-1:337159794548:dbuser:{resource}/core_runtime" if isinstance(resource,str) and resource else None

def temporary_restore_identity_policy(m, controls, restored, observe_only=False):
 """Grant only this restored instance; do not retain source-database access."""
 resource=restore_identity_resource(restored); role=controls.get("PersistenceRestorationVerifierTaskRoleName") if isinstance(controls,dict) else None
 if not isinstance(resource,str) or not isinstance(role,str) or not role:return "persistence-restoration-identity-binding-unavailable",None
 name="kanbien-core-platform-restoration-verifier-current-instance"
 policy={"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"rds-db:connect","Resource":resource}]}
 ok,value,code=m.aws("iam","get-role-policy","--role-name",role,"--policy-name",name)
 if ok:
  actual=value.get("PolicyDocument") if isinstance(value,dict) else None
  return ("ok",resource) if actual==policy else ("persistence-restoration-temporary-identity-policy-mismatch",None)
 if code!="aws-resource-missing":return code,None
 if observe_only:return "persistence-restoration-temporary-identity-policy-not-observed",None
 ok,_,code=m.aws("iam","put-role-policy","--role-name",role,"--policy-name",name,"--policy-document",json.dumps(policy,separators=(",",":")))
 return ("persistence-restoration-temporary-identity-policy-submitted",resource) if ok else (code,None)

def remove_temporary_restore_identity_policy(m, controls, observe_only=False, restored=None):
 role=controls.get("PersistenceRestorationVerifierTaskRoleName") if isinstance(controls,dict) else None
 if not isinstance(role,str) or not role:return "persistence-restoration-identity-binding-unavailable"
 name="kanbien-core-platform-restoration-verifier-current-instance";ok,value,code=m.aws("iam","get-role-policy","--role-name",role,"--policy-name",name)
 if not ok:return "ok" if code=="aws-resource-missing" else code
 resource=restore_identity_resource(restored)
 expected={"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"rds-db:connect","Resource":resource}]}
 if resource is None or not isinstance(value,dict) or value.get("PolicyDocument")!=expected:return "persistence-restoration-temporary-identity-policy-mismatch"
 if observe_only:return "persistence-restoration-temporary-identity-policy-removal-not-observed"
 ok,_,code=m.aws("iam","delete-role-policy","--role-name",role,"--policy-name",name)
 return "persistence-restoration-temporary-identity-policy-removal-submitted" if ok else code
def temporary_restore_identity_policy_stable(m, controls):
 """Require the exact policy mutation to age before the one verifier launch."""
 role=controls.get("PersistenceRestorationVerifierTaskRoleName") if isinstance(controls,dict) else None
 name="kanbien-core-platform-restoration-verifier-current-instance"
 if not isinstance(role,str) or not role:return False
 ok,value,_=m.aws_in_region(IAM_CLOUDTRAIL_REGION,"cloudtrail","lookup-events","--lookup-attributes","AttributeKey=EventName,AttributeValue=PutRolePolicy","--max-results","50")
 events=value.get("Events") if ok and isinstance(value,dict) else None
 if not isinstance(events,list):return False
 cutoff=datetime.now(timezone.utc)-timedelta(seconds=RESTORATION_IDENTITY_STABILIZATION_SECONDS)
 for event in events:
  raw=event.get("CloudTrailEvent") if isinstance(event,dict) else None; observed=parsed_time(event.get("EventTime")) if isinstance(event,dict) else None
  try:
   decoded=json.loads(raw) if isinstance(raw,str) else None
   request=decoded.get("requestParameters") if isinstance(decoded,dict) else None
  except (json.JSONDecodeError,TypeError):request=None
  if isinstance(request,dict) and request.get("roleName")==role and request.get("policyName")==name and observed is not None and observed<=cutoff:return True
 return False

def temporary_restore_identity_policy_effective(m, controls, restored):
 """Require IAM's decision for the exact task role and restored DB identity.

 A retained policy and its CloudTrail observation only establish that a policy
 mutation happened.  Before a controller starts the one governed verifier or
 diagnostic task, it must also establish that IAM allows *this* role to use
 rds-db:connect against *this* restored database user resource.
 """
 resource=restore_identity_resource(restored); role=controls.get("PersistenceRestorationVerifierTaskRoleName") if isinstance(controls,dict) else None
 if not isinstance(resource,str) or not isinstance(role,str) or not role:return "persistence-restoration-identity-binding-unavailable"
 ok,value,code=m.aws("iam","get-role","--role-name",role)
 actual=value.get("Role") if ok and isinstance(value,dict) else None; arn=actual.get("Arn") if isinstance(actual,dict) else None
 if not isinstance(arn,str) or not re.fullmatch(r"arn:aws:iam::[0-9]{12}:role/"+re.escape(role),arn):return "persistence-restoration-temporary-identity-role-unavailable" if ok else code
 ok,value,code=m.aws("iam","simulate-principal-policy","--policy-source-arn",arn,"--action-names","rds-db:connect","--resource-arns",resource)
 results=value.get("EvaluationResults") if ok and isinstance(value,dict) else None
 if not ok:return code
 if not isinstance(results,list) or len(results)!=1 or not isinstance(results[0],dict):return "persistence-restoration-temporary-identity-simulation-invalid"
 result=results[0]
 return "ok" if result.get("EvalActionName")=="rds-db:connect" and result.get("EvalResourceName")==resource and result.get("EvalDecision")=="allowed" else "persistence-restoration-temporary-identity-not-authorized"
def task_image_digest(m,arn):
 ok,d,_=m.aws("ecs","describe-task-definition","--task-definition",arn); t=d.get("taskDefinition") if ok and isinstance(d,dict) else None; cs=t.get("containerDefinitions") if isinstance(t,dict) else None; c=cs[0] if isinstance(cs,list) and len(cs)==1 and isinstance(cs[0],dict) else None; image=c.get("image") if isinstance(c,dict) else None
 return image.rsplit("@",1)[1] if isinstance(image,str) and image.count("@")==1 and image.rsplit("@",1)[1].startswith("sha256:") else None
def task_duration(task):
 try:
  a=datetime.fromisoformat(task["startedAt"].replace("Z","+00:00")); b=datetime.fromisoformat(task["stoppedAt"].replace("Z","+00:00")); return int((b-a).total_seconds()) if b>=a else None
 except (KeyError,ValueError,TypeError,OverflowError):return None
def observe_terminal_result(m,arn,diagnostic=False):
 """At most three read-only log pages/observations; never replay a task."""
 tid=arn.rsplit("/",1)[-1]; token=None; results=[]; malformed=False; unrecognized=False
 try:contract=persistence_diagnostics()
 except Exception:return {"status":"failed","result":None,"execution":None,"attempts":1}
 def finish(status,attempt):
  failures=[result for result in results if result["verdict"] in {"rejected","diagnostic-failed"}]
  codes={result["code"] for result in failures}
  retained=failures[0] if len(codes)==1 else results[0] if len(results)==1 and status in {"accepted","diagnosed"} else None
  execution=retained.get("execution") if retained and all(value.get("execution")==retained.get("execution") for value in failures) else None
  detail=retained.get("diagnostic") if retained and all(value.get("diagnostic")==retained.get("diagnostic") for value in failures) else None
  related=retained.get("related_diagnostics") if detail and all(value.get("related_diagnostics")==retained.get("related_diagnostics") for value in failures) else None
  return {"status":status,"result":retained["code"] if retained else None,"execution":execution,"diagnostic":detail,"related_diagnostics":related,"attempts":attempt}
 for attempt in range(1,LOG_READ_LIMIT+1):
  args=("--next-token",token) if token else ()
  ok,value,code=m.aws("logs","get-log-events","--log-group-name",LOG_GROUP,"--log-stream-name",f"persistence-restoration-verifier/persistence-restoration-verifier/{tid}","--start-from-head","--limit",str(RESTORE_SERVER_LOG_EVENT_LIMIT),*args)
  if not ok:return finish("unavailable" if code=="aws-resource-missing" else "failed",attempt)
  events=value.get("events") if isinstance(value,dict) else None
  if not isinstance(events,list) or len(events)>RESTORE_SERVER_LOG_EVENT_LIMIT:return finish("malformed",attempt)
  for event in events:
   try:
    message=event.get("message") if isinstance(event,dict) else None
    if not isinstance(message,str) or len(message)>65536:raise ValueError()
    result=contract.validate_verifier_result(json.loads(message))
   except Exception:
    malformed=True; continue
   verdict,code=result["verdict"],result["code"]
   if (not diagnostic and ((verdict=="accepted" and code==RESTORE_ACCEPTED_RESULT) or (verdict=="rejected" and code in RESTORE_REJECTED_RESULTS))) or (diagnostic and ((verdict=="diagnosed" and code==DIAGNOSTIC_RESULT) or (verdict=="diagnostic-failed" and code in RESTORE_REJECTED_RESULTS))):results.append(result)
   else:unrecognized=True
  next_token=value.get("nextForwardToken")
  if next_token is not None and (not isinstance(next_token,str) or not next_token):malformed=True
  complete=(next_token is None or next_token==token) and len(events)<RESTORE_SERVER_LOG_EVENT_LIMIT
  if complete and (token is not None or events or results or malformed or unrecognized):break
  if next_token is None and len(events)>=RESTORE_SERVER_LOG_EVENT_LIMIT:break
  if next_token is not None:token=next_token
 else:
  complete=not token
 status="malformed" if malformed else "unrecognized" if unrecognized else "incomplete" if not complete else "empty" if not results else "incomplete" if len(results)!=1 else results[0]["verdict"]
 return finish(status,attempt)

def terminal_result(m,arn):
 observation=observe_terminal_result(m,arn); return observation["status"],observation["result"]

def verifier_tasks(m,operation,definition):
 tasks=task_operations()
 def provider(service,action,**parameters):
  if service!="ecs" or action not in {"list-tasks","describe-tasks"}:raise tasks.ProviderFailure("persistence-restoration-verifier-observation-uncertain")
  if action=="list-tasks":
   arguments=("--cluster",parameters["cluster"],"--family",parameters["family"],"--max-results","100","--no-paginate","--desired-status",parameters["desiredStatus"])
  else:arguments=("--cluster",parameters["cluster"],"--tasks",*parameters["tasks"])
  ok,value,code=m.aws(service,action,*arguments)
  if not ok:raise tasks.ProviderFailure(code)
  return value
 try:
  observed=tasks.observed_tasks(provider,cluster=CLUSTER,definition=definition,operation_id=operation,maximum_list_size=100)
  return [task["taskArn"] for task in observed],"ok"
 except tasks.TaskFailure:return None,"persistence-restoration-verifier-observation-uncertain"
def restore_run_identity(restored):
 # A snapshot can be restored more than once.  The ECS started-by value must
 # identify this particular isolated database incarnation, not merely the
 # snapshot date, otherwise historical verifier tasks block a clean rerun.
 resource=restored.get("DbiResourceId") if isinstance(restored,dict) else None
 return f"kanbien-restore-{hashlib.sha256(resource.encode()).hexdigest()[:16]}" if isinstance(resource,str) and resource else None
def verify(m,sid,rid,observe_only=False):
 src,c=source(m); ctl,cc=controls(m); restored,rc=db(m,rid)
 if src is None:return emit("blocked",c)
 if ctl is None:return emit("blocked",cc)
 if restored is None:return emit("blocked",rc)
 # A restore normally appears as ``creating`` before it has an endpoint. That
 # is an in-flight governed operation, not a malformed restored target. Do
 # not turn a normal provider lifecycle state into a false hard failure.
 status=restored.get("DBInstanceStatus")
 if status in {"creating","backing-up","modifying","rebooting","configuring-enhanced-monitoring","configuring-log-exports"}:return emit("pending","persistence-restore-still-provisioning",facts={"snapshot":sid,"restored_database":rid})
 if status in {"failed","incompatible-restore","inaccessible-encryption-credentials","storage-full"}:return emit("failed","persistence-restore-provider-failed",facts={"snapshot":sid,"restored_database":rid})
 if status!="available":return emit("uncertain","persistence-restore-provider-status-unknown",facts={"snapshot":sid,"restored_database":rid})
 if not correct(restored,src,ctl["PersistenceRestoredDatabaseSecurityGroupId"]):return emit("blocked","persistence-restored-database-posture-invalid")
 endpoint=restored.get("Endpoint",{}).get("Address") if isinstance(restored.get("Endpoint"),dict) else None; td=ctl["CoreServerPersistenceRestorationVerifierTaskDefinitionArn"]
 if not isinstance(endpoint,str) or not task_def_valid(m,td):return emit("blocked","persistence-restoration-verifier-definition-invalid")
 diagnostic_operation=diagnostic_run_identity(restored)
 diagnostic_tasks,diagnostic_code=verifier_tasks(m,diagnostic_operation,td)
 if diagnostic_tasks is None:return emit("uncertain",diagnostic_code)
 if not tasks_stopped(m,diagnostic_tasks) or (not diagnostic_tasks and diagnostic_operation is not None and (OPERATION_DIAGNOSTICS/f"{diagnostic_operation}-launch.json").exists()):return emit("pending","persistence-restoration-connection-diagnostic-reconciliation-required")
 identity_status,identity_reference=temporary_restore_identity_policy(m,ctl,restored,observe_only)
 if identity_status!="ok":return emit("pending" if identity_status.endswith("submitted") else "uncertain" if identity_status.endswith("not-observed") else "blocked",identity_status,facts={"snapshot":sid,"restored_database":rid})
 started=restore_run_identity(restored)
 if started is None:return emit("blocked","persistence-restored-database-identity-unavailable")
 net=f"awsvpcConfiguration={{subnets=[{ctl['PrivateSubnetIds']}],securityGroups=[{ctl['PersistenceRestorationVerifierSecurityGroupId']}],assignPublicIp=DISABLED}}"
 overrides={"containerOverrides":[{"name":"persistence-restoration-verifier","environment":[{"name":"PERSISTENCE_POSTGRES_HOST","value":endpoint},{"name":"PERSISTENCE_POSTGRES_IAM_AUTHENTICATION_REFERENCE","value":identity_reference},{"name":"PERSISTENCE_ACCEPTANCE_RECORD_ID","value":RECORD_ID},{"name":"PERSISTENCE_ACCEPTANCE_FACT_DIGEST","value":FACT_DIGEST}]}]}
 request={"task_definition":td,"network":net,"overrides":overrides,"deadline_seconds":DEADLINE,"snapshot":sid,"restored_database":rid,"database_resource_id":restored["DbiResourceId"]}
 try:
  original_path=restore_reservation_path(started)
  original=read_restore_reservation(original_path) if original_path.exists() else None
  if original is not None and original["request"]!=request:raise ValueError()
 except Exception:return emit("blocked","persistence-restoration-verifier-original-reservation-invalid")
 arns,c=verifier_tasks(m,started,ctl["CoreServerPersistenceRestorationVerifierTaskDefinitionArn"])
 if arns is None:return emit("uncertain",c)
 if arns:
  ok,d,c=m.aws("ecs","describe-tasks","--cluster",CLUSTER,"--tasks",*arns); observed=d.get("tasks") if ok and isinstance(d,dict) else None; xs=[x for x in observed if isinstance(x,dict) and x.get("taskDefinitionArn")==td] if isinstance(observed,list) else []
  if len(arns)!=1 or len(xs)!=1 or d.get("failures"):return emit("uncertain","persistence-restoration-verifier-task-identity-ambiguous")
  t=xs[0]
  facts={"snapshot":sid,"restored_database":rid,"operation_id":started}
  if t.get("taskArn")!=arns[0] or t.get("startedBy")!=started:return emit("blocked","persistence-restoration-verifier-task-binding-invalid",facts=facts)
  expected_env={"PERSISTENCE_POSTGRES_HOST":endpoint,"PERSISTENCE_POSTGRES_IAM_AUTHENTICATION_REFERENCE":identity_reference,"PERSISTENCE_ACCEPTANCE_RECORD_ID":RECORD_ID,"PERSISTENCE_ACCEPTANCE_FACT_DIGEST":FACT_DIGEST}
  if not task_evidence().task_overrides_match(t,"persistence-restoration-verifier",expected_env):return emit("blocked","persistence-restoration-verifier-task-binding-invalid",facts=facts)
  if original is not None:
   if original["task_arn"] not in {None,t["taskArn"]}:return emit("blocked","persistence-restoration-verifier-original-task-mismatch",facts=facts)
   try:
    original["task_arn"]=t["taskArn"];native_task_owner().JOURNAL.save(original_path,original)
   except Exception:return emit("uncertain","persistence-restoration-verifier-original-retention-unavailable",facts=facts)
  if t.get("lastStatus") in {"PROVISIONING","PENDING","ACTIVATING","RUNNING","DEACTIVATING","STOPPING","DEPROVISIONING"}:return emit("pending","persistence-restoration-verifier-still-running",facts=facts)
  if t.get("lastStatus")!="STOPPED":return emit("uncertain","persistence-restoration-verifier-status-unknown",facts=facts)
  containers=t.get("containers"); exit_code=containers[0].get("exitCode") if isinstance(containers,list) and len(containers)==1 and isinstance(containers[0],dict) else None; duration=task_duration(t); arn=t.get("taskArn")
  if type(exit_code) is not int or duration is None or not isinstance(arn,str):return emit("uncertain","persistence-restoration-verifier-completion-evidence-unavailable",facts=facts)
  observation=observe_terminal_result(m,arn); evidence,result=observation["status"],observation["result"]
  facts={**facts,"log_observation":evidence,"log_read_attempts":observation["attempts"]}
  if exit_code!=0:
   original=result if result in RESTORE_REJECTED_RESULTS else "persistence-restoration-verifier-completion-invalid"
   collection=retain_verifier_rejection(m,started,original,rid,t,observation["execution"],observation)
   return emit("failed",original,*collection,*(("persistence-restoration-verifier-deadline-exceeded",) if duration>DEADLINE else ()),facts={**facts,**({"safe_result_code":result} if result is not None else {})})
  if duration>DEADLINE:return emit("failed","persistence-restoration-verifier-completion-invalid",facts=facts)
  # CloudWatch delivery can lag a stopped task.  A clean exit without the
  # closed acceptance envelope is therefore pending evidence, not proof; the
  # reconciler will never manufacture a receipt from it.
  if evidence!="accepted":return emit("pending","persistence-restoration-verifier-log-"+evidence,facts=facts)
  digest=task_image_digest(m,td)
  if digest is None:return emit("blocked","persistence-restoration-verifier-receipt-identity-unavailable")
  try:
   receipt=proof_receipts().make(proof_type="restore",operation="isolated-restore",task=t,image_digest=digest,result_code="KANBIEN_CORE_PERSISTENCE_RESTORED_RECORD_RETRIEVED",context={"snapshot":sid,"restored_database":rid,"completion_deadline_seconds":DEADLINE,"completion_duration_seconds":duration},controller="rehearse-isolated-database-restore",collected_at=datetime.now().astimezone().isoformat().replace("+00:00","Z"));path=proof_receipts().persist(receipt)
   if original is not None:
    original["proof_receipt"]=path.relative_to(ROOT).as_posix();original["proof_sha256"]=hashlib.sha256(path.read_bytes()).hexdigest();native_task_owner().JOURNAL.save(original_path,original)
  except Exception:return emit("blocked","persistence-restoration-verifier-receipt-persistence-failed")
  return emit("accepted","persistence-isolated-restoration-record-retrieved",facts={**facts,"verifier_task":arn.rsplit("/",1)[-1],"completion_duration_seconds":duration,"proof_receipt":str(path.relative_to(ROOT))})
 if original is not None:return emit("uncertain","persistence-restoration-verifier-reserved-reconcile-only",facts={"snapshot":sid,"restored_database":rid,"operation_id":started})
 if observe_only:return emit("uncertain","persistence-restoration-verifier-operation-not-observed",facts={"snapshot":sid,"restored_database":rid,"operation_id":started})
 # A policy can be visible to IAM before it is usable by RDS IAM database
 # authentication.  Do not turn the resulting first connection into a
 # misleading retryable verifier failure.  Re-observe the exact policy after
 # one bounded stabilization interval, then launch at most one task for this
 # restored database incarnation.
 if not temporary_restore_identity_policy_stable(m,ctl):return emit("pending","persistence-restoration-temporary-identity-policy-stabilizing",facts={"snapshot":sid,"restored_database":rid,"operation_id":started})
 identity_status,identity_reference=temporary_restore_identity_policy(m,ctl,restored,True)
 if identity_status!="ok" or identity_reference!=restore_identity_resource(restored):return emit("uncertain","persistence-restoration-temporary-identity-policy-not-stable",facts={"snapshot":sid,"restored_database":rid,"operation_id":started})
 effective=temporary_restore_identity_policy_effective(m,ctl,restored)
 if effective!="ok":return emit("blocked","persistence-restoration-temporary-identity-not-effective" if effective=="persistence-restoration-temporary-identity-not-authorized" else effective,facts={"snapshot":sid,"restored_database":rid,"operation_id":started})
 try:
  original,fresh=reserve_restore_verifier(started,request)
  if not fresh:return emit("uncertain","persistence-restoration-verifier-reserved-reconcile-only",facts={"snapshot":sid,"restored_database":rid,"operation_id":started})
  read_restore_reservation(restore_reservation_path(started))
 except Exception:return emit("blocked","persistence-restoration-verifier-cost-or-reservation-not-confirmed",facts={"snapshot":sid,"restored_database":rid,"operation_id":started})
 ok,_,c=m.aws("ecs","run-task","--cluster",CLUSTER,"--task-definition",td,"--launch-type","FARGATE","--count","1","--started-by",started,"--client-token",started,"--network-configuration",net,"--overrides",json.dumps(overrides))
 return emit("pending" if ok else "uncertain","persistence-restoration-verifier-submitted-awaiting-provider-observation" if ok else c,facts={"snapshot":sid,"restored_database":rid,"operation_id":started})
def emit_diagnostic(verdict,*codes,facts=None):
 value={"schema":"deploy/persistence-connection-diagnostic-report/v1","target":"kanbien-core-platform","scope":"core-server-persistence","verdict":verdict,"acceptance_evidence":False,"findings":[{"code":code} for code in codes]}
 if facts:value["facts"]=facts
 print(json.dumps(value,sort_keys=True)); return 0 if verdict=="diagnosed" else 1

def diagnostic_run_identity(restored):
 resource=restored.get("DbiResourceId") if isinstance(restored,dict) else None
 return "kanbien-connect-"+hashlib.sha256(resource.encode()).hexdigest()[:16] if isinstance(resource,str) and resource else None

def tasks_stopped(m, arns):
 if not arns:return True
 ok,value,_=m.aws("ecs","describe-tasks","--cluster",CLUSTER,"--tasks",*arns)
 tasks=value.get("tasks") if ok and isinstance(value,dict) else None
 return isinstance(tasks,list) and len(tasks)==len(arns) and not value.get("failures") and all(isinstance(task,dict) and isinstance(task.get("taskArn"),str) and task.get("lastStatus")=="STOPPED" for task in tasks) and {task.get("taskArn") for task in tasks}==set(arns)

def diagnose_connection(m,sid,rid,observe_only=False,record_proof_path=None):
 """One separately bound diagnostic launch per owned restored incarnation."""
 proof,code=read_record_proof(record_proof_path)
 if proof is None:return emit_diagnostic("blocked",code)
 src,code=source(m); ctl,cc=controls(m); restored,rc=db(m,rid); point,pc=snapshot(m,sid)
 if src is None:return emit_diagnostic("blocked",code)
 if ctl is None:return emit_diagnostic("blocked",cc)
 if restored is None:return emit_diagnostic("blocked",rc)
 if point is None:return emit_diagnostic("blocked",pc)
 binding,code=recovery_point_binding(src,point,sid,rid,proof)
 if binding is None:return emit_diagnostic("blocked",code)
 tags,_=binding; bound=existing_restore_binding(restored,rid,tags)
 if bound!="ok":return emit_diagnostic("blocked",bound)
 if not correct(restored,src,ctl["PersistenceRestoredDatabaseSecurityGroupId"]):return emit_diagnostic("blocked","persistence-connection-diagnostic-target-posture-invalid")
 operation=diagnostic_run_identity(restored); definition=ctl["CoreServerPersistenceRestorationVerifierTaskDefinitionArn"]
 endpoint=restored.get("Endpoint",{}).get("Address") if isinstance(restored.get("Endpoint"),dict) else None
 identity=restore_identity_resource(restored)
 if operation is None or not isinstance(endpoint,str) or identity is None or not task_def_valid(m,definition):return emit_diagnostic("blocked","persistence-connection-diagnostic-identity-invalid")
 facts={"operation_id":operation,"snapshot":sid,"restored_database":rid,"maximum_attempts":1,"deadline_seconds":DEADLINE}
 reservation=OPERATION_DIAGNOSTICS/f"{operation}-launch.json"
 arns,code=verifier_tasks(m,operation,definition)
 if arns is None:return emit_diagnostic("uncertain",code,facts=facts)
 expected_env={"PERSISTENCE_POSTGRES_HOST":endpoint,"PERSISTENCE_POSTGRES_IAM_AUTHENTICATION_REFERENCE":identity,"PERSISTENCE_RESTORE_DIAGNOSTIC_MODE":"connection"}
 if arns:
  if len(arns)!=1:return emit_diagnostic("uncertain","persistence-connection-diagnostic-task-ambiguous",facts=facts)
  ok,value,code=m.aws("ecs","describe-tasks","--cluster",CLUSTER,"--tasks",*arns)
  tasks=value.get("tasks") if ok and isinstance(value,dict) else None
  if not isinstance(tasks,list) or len(tasks)!=1 or not isinstance(tasks[0],dict) or value.get("failures"):return emit_diagnostic("uncertain","persistence-connection-diagnostic-observation-unavailable",facts=facts)
  task=tasks[0]
  if task.get("taskArn")!=arns[0] or task.get("startedBy")!=operation or task.get("taskDefinitionArn")!=definition or not task_evidence().task_overrides_match(task,"persistence-restoration-verifier",expected_env):return emit_diagnostic("blocked","persistence-connection-diagnostic-task-binding-invalid",facts=facts)
  try:
   reserved=diagnostics().validate(json.loads(reservation.read_text(encoding="utf-8")))
   expected_artifact=reserved.get("facts",{}).get("artifact_identity")
   containers=task.get("containers")
   actual_artifact=containers[0].get("imageDigest") if isinstance(containers,list) and len(containers)==1 and isinstance(containers[0],dict) else None
   if reserved.get("operation_id")!=operation or reserved.get("target")!="kanbien-core-platform" or reserved.get("scope")!="core-server-persistence" or reserved.get("classification",{}).get("code")!="persistence-connection-diagnostic-launch-reserved" or not isinstance(expected_artifact,str):raise ValueError()
   if task.get("lastStatus")=="STOPPED" and actual_artifact!=expected_artifact:raise ValueError()
  except Exception:return emit_diagnostic("uncertain","persistence-connection-diagnostic-reservation-binding-unproven",facts=facts)
  facts["task_id"]=arns[0].rsplit("/",1)[-1]
  status=task.get("lastStatus")
  if status!="STOPPED":
   if status not in {"PROVISIONING","PENDING","ACTIVATING","RUNNING","DEACTIVATING","STOPPING","DEPROVISIONING"}:return emit_diagnostic("uncertain","persistence-connection-diagnostic-status-unknown",facts=facts)
   created=parsed_time(task.get("createdAt")) or parsed_time(task.get("startedAt"))
   if created is None:return emit_diagnostic("uncertain","persistence-connection-diagnostic-time-unavailable",facts=facts)
   if (datetime.now(timezone.utc)-created).total_seconds()>DEADLINE:
    if observe_only:return emit_diagnostic("pending","persistence-connection-diagnostic-deadline-stop-required",facts=facts)
    ok,_,_=m.aws("ecs","stop-task","--cluster",CLUSTER,"--task",arns[0],"--reason","connection-diagnostic-deadline")
    return emit_diagnostic("pending" if ok else "uncertain","persistence-connection-diagnostic-stop-submitted" if ok else "persistence-connection-diagnostic-stop-uncertain",facts=facts)
   return emit_diagnostic("pending","persistence-connection-diagnostic-running",facts=facts)
  duration=task_duration(task); containers=task.get("containers")
  exit_status=containers[0].get("exitCode") if isinstance(containers,list) and len(containers)==1 and isinstance(containers[0],dict) else None
  if duration is None or type(exit_status) is not int:return emit_diagnostic("uncertain","persistence-connection-diagnostic-completion-unavailable",facts=facts)
  observation=observe_terminal_result(m,arns[0],True)
  facts.update(log_observation=observation["status"],log_read_attempts=observation["attempts"])
  if observation["execution"] is not None:facts["execution"]=observation["execution"]
  extra=()
  if exit_status!=0:
   original=observation["result"] or "persistence-restoration-verifier-completion-invalid"
   extra=retain_verifier_rejection(m,operation,original,rid,task,observation["execution"],observation)
  # This role is used only by completed verifier tasks. Never revoke while
  # another invocation is running or its state cannot be established.
  recovery_tasks,code=verifier_tasks(m,restore_run_identity(restored),definition)
  if recovery_tasks is None or not tasks_stopped(m,recovery_tasks):return emit_diagnostic("pending","persistence-connection-diagnostic-cleanup-task-state-unproven",facts=facts)
  cleanup=remove_temporary_restore_identity_policy(m,ctl,observe_only,restored)
  if cleanup!="ok":return emit_diagnostic("blocked" if cleanup.endswith("mismatch") else "pending",cleanup,*extra,facts=facts)
  if exit_status!=0:return emit_diagnostic("failed",observation["result"] or "persistence-connection-diagnostic-task-failed",*extra,facts=facts)
  if duration>DEADLINE:return emit_diagnostic("failed","persistence-connection-diagnostic-deadline-exceeded",facts=facts)
  if observation["status"]!="diagnosed":return emit_diagnostic("pending","persistence-connection-diagnostic-log-"+observation["status"],facts=facts)
  try:persist_diagnostic_completion(operation,rid,task)
  except Exception:return emit_diagnostic("blocked","persistence-connection-diagnostic-completion-receipt-write-failed",facts=facts)
  return emit_diagnostic("diagnosed",DIAGNOSTIC_RESULT,facts=facts)
 reservation=OPERATION_DIAGNOSTICS/f"{operation}-launch.json"
 if reservation.exists():return emit_diagnostic("uncertain","persistence-connection-diagnostic-reserved-reconcile-only",facts=facts)
 if observe_only:return emit_diagnostic("uncertain","persistence-connection-diagnostic-operation-not-observed",facts=facts)
 recovery_tasks,code=verifier_tasks(m,restore_run_identity(restored),definition)
 if recovery_tasks is None or not tasks_stopped(m,recovery_tasks):return emit_diagnostic("blocked","persistence-connection-diagnostic-recovery-task-not-terminal",facts=facts)
 access,_=temporary_restore_identity_policy(m,ctl,restored,False)
 if access!="ok":return emit_diagnostic("pending" if access.endswith("submitted") else "uncertain" if access.endswith("not-observed") else "blocked",access,facts=facts)
 if not temporary_restore_identity_policy_stable(m,ctl):return emit_diagnostic("pending","persistence-restoration-temporary-identity-policy-stabilizing",facts=facts)
 access,observed_identity=temporary_restore_identity_policy(m,ctl,restored,True)
 if access!="ok" or observed_identity!=identity:return emit_diagnostic("uncertain","persistence-connection-diagnostic-access-unproven",facts=facts)
 effective=temporary_restore_identity_policy_effective(m,ctl,restored)
 if effective!="ok":return emit_diagnostic("blocked","persistence-restoration-temporary-identity-not-effective" if effective=="persistence-restoration-temporary-identity-not-authorized" else effective,facts=facts)
 artifact=task_image_digest(m,definition)
 if not isinstance(artifact,str) or re.fullmatch(r"sha256:[a-f0-9]{64}",artifact) is None:return emit_diagnostic("blocked","persistence-connection-diagnostic-artifact-unavailable",facts=facts)
 try:
  module=diagnostics()
  report=module.build_report(target="kanbien-core-platform",scope="core-server-persistence",operation_id=operation,stage="run",original_code="persistence-connection-diagnostic-not-complete",exit_status=1,outcome="unknown",classification="persistence-connection-diagnostic-launch-reserved",evidence_reference=f"provider-operation:{operation}",next_decision="observe-current-operation",facts={"artifact_identity":artifact,"resource_logical_id":rid})
  module.write_report(reservation,report,exclusive=True)
 except FileExistsError:return emit_diagnostic("uncertain","persistence-connection-diagnostic-reserved-reconcile-only",facts=facts) if reservation.is_file() else emit_diagnostic("blocked","persistence-diagnostic-report-write-failed",facts=facts)
 except Exception:return emit_diagnostic("blocked","persistence-diagnostic-report-write-failed",facts=facts)
 net=f"awsvpcConfiguration={{subnets=[{ctl['PrivateSubnetIds']}],securityGroups=[{ctl['PersistenceRestorationVerifierSecurityGroupId']}],assignPublicIp=DISABLED}}"
 overrides=json.dumps({"containerOverrides":[{"name":"persistence-restoration-verifier","environment":[{"name":key,"value":value} for key,value in expected_env.items()]}]})
 ok,_,_=m.aws("ecs","run-task","--cluster",CLUSTER,"--task-definition",definition,"--launch-type","FARGATE","--count","1","--started-by",operation,"--client-token",operation,"--network-configuration",net,"--overrides",overrides)
 return emit_diagnostic("pending" if ok else "uncertain","persistence-connection-diagnostic-submitted" if ok else "persistence-connection-diagnostic-launch-uncertain",facts=facts)

def absent_database_reservations_resolved(m, rid, definition):
 """Close only terminal or long-expired diagnostic reservations after removal.

 A diagnostic reservation from a previous incarnation can outlive ECS stopped
 task retention. It cannot block deletion forever once a fresh provider search
 finds no matching task, its bounded deadline has elapsed, and the database
 plus its temporary access have already been independently removed. This is a
 cleanup conclusion only; it is never diagnostic or recovery acceptance proof.
 """
 if OPERATION_DIAGNOSTICS.exists() and not OPERATION_DIAGNOSTICS.is_dir():return False
 try:
  # New native originals never expire into permission to forget a task.
  original_root=restore_reservation_path("kanbien-restore-"+"0"*16).parent
  original_paths=sorted(original_root.glob("*.json"))
  if len(original_paths)>4096 or any(item.is_symlink() for item in (original_root,*original_root.parents)):return False
  for path in original_paths:
   original=read_restore_reservation(path)
   if original["request"]["restored_database"]!=rid:continue
   if restore_completion(original) is not None:continue
   if original["request"]["task_definition"]!=definition or original["task_arn"] is None:return False
   ok,response,_=m.aws("ecs","describe-tasks","--cluster",CLUSTER,"--tasks",original["task_arn"])
   observed=response.get("tasks") if ok and isinstance(response,dict) else None
   environment={row["name"]:row["value"] for row in original["request"]["overrides"]["containerOverrides"][0]["environment"]}
   if not isinstance(observed,list) or len(observed)!=1 or response.get("failures"):return False
   task=observed[0]
   if not isinstance(task,dict) or task.get("taskArn")!=original["task_arn"] or task.get("taskDefinitionArn")!=definition or task.get("startedBy")!=original["operation_id"] or task.get("lastStatus")!="STOPPED" or not task_evidence().task_overrides_match(task,"persistence-restoration-verifier",environment):return False
  paths=sorted(OPERATION_DIAGNOSTICS.glob("kanbien-connect-*-launch.json"))
  if len(paths)>100:return False
  for path in paths:
   if path.is_symlink() or path.stat().st_size>65536:return False
   reservation=diagnostics().validate(json.loads(path.read_text(encoding="utf-8")))
   target=reservation.get("facts",{}).get("resource_logical_id")
   if not isinstance(target,str) or restore_id_from_database(target)!=target:return False
   if target!=rid:continue
   operation=reservation.get("operation_id")
   if path.name!=f"{operation}-launch.json" or reservation.get("target")!="kanbien-core-platform" or reservation.get("scope")!="core-server-persistence" or reservation.get("classification",{}).get("code")!="persistence-connection-diagnostic-launch-reserved":return False
   if diagnostic_completion_resolves(operation,rid):continue
   matching,code=verifier_tasks(m,operation,definition)
   if matching is None:return False
   if matching:
    ok,response,_=m.aws("ecs","describe-tasks","--cluster",CLUSTER,"--tasks",*matching)
    observed=response.get("tasks") if ok and isinstance(response,dict) else None
    if not isinstance(observed,list) or len(observed)!=len(matching) or response.get("failures") or {item.get("taskArn") for item in observed if isinstance(item,dict)}!=set(matching) or not all(isinstance(item,dict) and item.get("startedBy")==operation and item.get("taskDefinitionArn")==definition and item.get("lastStatus")=="STOPPED" for item in observed):return False
    continue
   observed_at=parsed_time(reservation.get("observed_at"))
   # A fresh empty list can be an ECS propagation race. Only an absence that
   # outlasts the declared task deadline can close an unrecoverable legacy
   # reservation, and only after the caller has proved database/policy absence.
   if datetime.now(timezone.utc)-observed_at<=timedelta(seconds=DEADLINE):return False
  return True
 except Exception:return False

def cleanup(m,sid,rid,observe_only=False,approved_plan=None):
 """Prove database, verifier-family and temporary authority cleanup separately."""
 facts={"snapshot":sid,"restored_database":rid}
 if not m.live_budget()[0]:return emit("blocked","target-budget-live-configuration-invalid")
 try:
  creation=original_restore_resource(rid)
  retained_delete=None
  if creation is not None:
   if creation["request"]["snapshot"]!=sid:raise ValueError()
   deletions=[value for value in restore_cleanup_store().records() if value["request"]["creation"]["request"]["database"]==rid]
   if len(deletions)>1:raise ValueError()
   retained_delete=deletions[0] if deletions else None
   if retained_delete is not None and retained_delete["request"]["creation"]!=creation:raise ValueError()
 except Exception:return emit("blocked","persistence-restore-cleanup-original-not-confirmed",facts=facts)
 restored,code=db(m,rid)
 if restored is None and code!="aws-resource-missing":return emit("uncertain",code,facts=facts)
 ctl,code=controls(m)
 if ctl is None:return emit("uncertain",code,facts=facts)
 definition=ctl["CoreServerPersistenceRestorationVerifierTaskDefinitionArn"]
 if restored is not None:
  attached=[item.get("VpcSecurityGroupId") for item in restored.get("VpcSecurityGroups",[]) if isinstance(item,dict)]
  if attached!=[ctl["PersistenceRestoredDatabaseSecurityGroupId"]] or restored.get("PubliclyAccessible") is not False:return emit("blocked","persistence-restored-database-cleanup-target-invalid")
  started=restore_run_identity(restored)
  if started is None:return emit("blocked","persistence-restored-database-identity-unavailable")
 else:started=None
 tasks,code=verifier_tasks(m,started,definition)
 if tasks is None:return emit("uncertain",code,facts=facts)
 if started is not None:
  try:
   original_path=restore_reservation_path(started)
   original=read_restore_reservation(original_path) if original_path.exists() else None
   if original is not None and not tasks and restore_completion(original) is None:return emit("uncertain","persistence-restoration-verifier-reserved-reconcile-only",facts=facts)
  except Exception:return emit("uncertain","persistence-restoration-verifier-original-reservation-invalid",facts=facts)
 if restored is not None:
  operation=diagnostic_run_identity(restored)
  diagnostic_tasks,code=verifier_tasks(m,operation,definition)
  if diagnostic_tasks is None:return emit("uncertain",code,facts=facts)
  if not diagnostic_tasks and (OPERATION_DIAGNOSTICS/f"{operation}-launch.json").exists():return emit("uncertain","persistence-connection-diagnostic-reserved-reconcile-only",facts=facts)
  tasks=list(dict.fromkeys(tasks+diagnostic_tasks))
 listed=[]
 if tasks:
  ok,response,code=m.aws("ecs","describe-tasks","--cluster",CLUSTER,"--tasks",*tasks)
  listed=response.get("tasks") if ok and isinstance(response,dict) else None
  if not isinstance(listed,list) or len(listed)!=len(tasks) or response.get("failures") or not all(isinstance(task,dict) and isinstance(task.get("taskArn"),str) for task in listed) or {task["taskArn"] for task in listed}!=set(tasks):return emit("uncertain","persistence-restore-cleanup-task-state-uncertain",facts=facts)
  states={"PROVISIONING","PENDING","ACTIVATING","RUNNING","DEACTIVATING","STOPPING","DEPROVISIONING","STOPPED"}
  if any(task.get("lastStatus") not in states for task in listed):return emit("uncertain","persistence-restore-cleanup-task-state-uncertain",facts=facts)
  if any(task["lastStatus"]!="STOPPED" for task in listed):return emit("pending","persistence-restore-cleanup-verifier-still-running",facts=facts)
 if restored is None and not absent_database_reservations_resolved(m,rid,definition):return emit("uncertain","persistence-connection-diagnostic-reservation-binding-unproven",facts=facts)
 if creation is not None:
  try:
   if retained_delete is None:
    if restored is None:return emit("uncertain","persistence-restore-creation-unresolved",facts=facts)
    cleanup_request=checked_clone_cleanup(creation,restored,listed,definition)
   else:
    cleanup_request=retained_delete["request"]
    if restored is not None and restored.get("DbiResourceId")!=cleanup_request["resource_id"]:raise ValueError()
   if restore_resource_store().read("restore-database",creation["request"])!=creation:raise ValueError()
  except Exception:return emit("blocked","persistence-restore-cleanup-terminal-ownership-not-confirmed",facts=facts)
  if retained_delete is None:
   plan_sha256="sha256:"+hashlib.sha256(RESOURCE_OPERATIONS.RESERVATIONS.canonical(cleanup_request)).hexdigest()
   if observe_only or approved_plan!=plan_sha256:
    return emit("blocked","persistence-restore-cleanup-approval-required",facts={**facts,"plan_sha256":plan_sha256})
 # If the database is absent its resource identity cannot own a remaining
 # policy. Only independently observed policy absence can complete cleanup.
 removed=remove_temporary_restore_identity_policy(m,ctl,observe_only,restored)
 if removed!="ok":return emit("pending" if removed.endswith("submitted") else "uncertain" if removed.endswith("not-observed") else "blocked",removed,facts=facts)
 if restored is None:
  if creation is not None:
   try:
    path=restore_cleanup_store().root/"completed"/(rid+".json")
    receipt={"schema":"deploy/persistence-restore-resource-cleanup/v1","creation":creation,"deletion":retained_delete,
     "database":"absent","temporary_authority":"absent","verifier_tasks":"none-active",
     "observed_at":datetime.now(timezone.utc).isoformat()}
    if not RESOURCE_OPERATIONS.RESERVATIONS.write_exclusive(path,receipt):
     prior=json.loads(path.read_text())
     if set(prior)!=set(receipt) or parsed_time(prior["observed_at"]) is None or any(prior[key]!=receipt[key] for key in receipt if key!="observed_at"):raise ValueError()
   except Exception:return emit("uncertain","persistence-restore-cleanup-retention-not-confirmed",facts=facts)
  return emit("cleaned-up","persistence-restore-all-temporary-effects-absent",facts={**facts,"database":"absent","temporary_authority":"absent","verifier_tasks":"none-active"})
 if restored.get("DBInstanceStatus")=="deleting":return emit("pending","persistence-restored-database-deletion-pending",facts=facts)
 if observe_only:return emit("uncertain","persistence-restored-database-deletion-not-observed",facts=facts)
 if creation is not None:
  try:
   if retained_delete is not None:return emit("uncertain","persistence-restore-deletion-reserved-reconcile-only",facts=facts)
   retained_delete,fresh=restore_cleanup_store().reserve("delete-restored-database",cleanup_request)
   if not fresh:return emit("uncertain","persistence-restore-deletion-reserved-reconcile-only",facts=facts)
  except Exception:return emit("blocked","persistence-restore-cleanup-reservation-not-confirmed",facts=facts)
 ok,_,code=m.aws("rds","delete-db-instance","--db-instance-identifier",rid,"--skip-final-snapshot")
 return emit("pending" if ok else "uncertain","persistence-restored-database-deletion-submitted" if ok else code,facts=facts)

def run_locked(action):
 """Serialize this checkout's shared verifier-role launch/cleanup decisions."""
 if fcntl is None:return emit("blocked","persistence-restoration-controller-lock-unavailable")
 # Local coordination only; ECS client tokens and retained launch reservations
 # preserve per-operation identity across interrupted controller processes.
 lock_path=ROOT/".cache/04.deploy/persistence-restoration-controller.lock"
 handle=None
 try:
  lock_path.parent.mkdir(parents=True,exist_ok=True)
  handle=lock_path.open("a")
  fcntl.flock(handle,fcntl.LOCK_EX|fcntl.LOCK_NB)
 except BlockingIOError:
  if handle:handle.close()
  return emit("pending","persistence-restoration-controller-busy")
 except OSError:
  if handle:handle.close()
  return emit("blocked","persistence-restoration-controller-lock-unavailable")
 try:return action()
 finally:
  fcntl.flock(handle,fcntl.LOCK_UN);handle.close()

def diagnose_rejected(m,sid,rid,operation):
 """Re-observe one closed rejected verifier without restoring or rerunning it."""
 if not isinstance(operation,str) or re.fullmatch(r"kanbien-restore-[a-f0-9]{16}",operation) is None:return emit("blocked","persistence-restore-diagnostic-operation-invalid")
 ctl,cc=controls(m)
 if ctl is None:return emit("blocked",cc)
 arns,code=verifier_tasks(m,operation,ctl["CoreServerPersistenceRestorationVerifierTaskDefinitionArn"])
 if arns is None:return emit("uncertain",code)
 if len(arns)!=1:return emit("uncertain","persistence-restoration-verifier-task-identity-ambiguous",facts={"snapshot":sid,"restored_database":rid,"operation_id":operation})
 ok,value,code=m.aws("ecs","describe-tasks","--cluster",CLUSTER,"--tasks",arns[0]);tasks=value.get("tasks") if ok and isinstance(value,dict) else None
 task=tasks[0] if isinstance(tasks,list) and len(tasks)==1 and isinstance(tasks[0],dict) else None
 if task is None or value.get("failures") or task.get("taskArn")!=arns[0] or task.get("taskDefinitionArn")!=ctl["CoreServerPersistenceRestorationVerifierTaskDefinitionArn"] or task.get("startedBy")!=operation:return emit("uncertain","persistence-restoration-verifier-task-binding-unavailable",facts={"snapshot":sid,"restored_database":rid,"operation_id":operation})
 if task.get("lastStatus")!="STOPPED":return emit("pending","persistence-restoration-verifier-still-running",facts={"snapshot":sid,"restored_database":rid,"operation_id":operation})
 containers=task.get("containers");exit_code=containers[0].get("exitCode") if isinstance(containers,list) and len(containers)==1 and isinstance(containers[0],dict) else None
 observation=observe_terminal_result(m,arns[0]);result=observation["result"]
 if type(exit_code) is not int or exit_code==0 or result not in RESTORE_REJECTED_RESULTS:return emit("blocked","persistence-restoration-verifier-rejection-evidence-invalid",facts={"snapshot":sid,"restored_database":rid,"operation_id":operation})
 findings=retain_verifier_rejection(m,operation,result,rid,task,execution=observation["execution"],task_observation=observation)
 facts={"snapshot":sid,"restored_database":rid,"operation_id":operation,"safe_result_code":result}
 if findings:return emit("blocked",result,*findings,facts=facts)
 return emit("diagnosed","persistence-restoration-verifier-rejection-reobserved",facts=facts)

def main(argv=None):
 p=argparse.ArgumentParser(add_help=False);p.add_argument("--operation");p.add_argument("--operation-id");p.add_argument("--snapshot-id");p.add_argument("--record-proof-receipt",type=Path);p.add_argument("--approved-plan");p.add_argument("--json",action="store_true");p.add_argument("--observe-only",action="store_true");p.add_argument("--validate-arguments",action="store_true");a,u=p.parse_known_args(argv);rid=restore_id(a.snapshot_id) if isinstance(a.snapshot_id,str) else None
 if a.approved_plan is not None and (a.operation!="cleanup" or re.fullmatch(r"sha256:[a-f0-9]{64}",a.approved_plan) is None):return emit("blocked","persistence-isolated-restore-arguments-invalid")
 if u or a.operation not in {"restore","verify","cleanup","diagnose-connection","diagnose-rejected"} or rid is None or (a.operation in {"restore","diagnose-connection"})!=(a.record_proof_receipt is not None) or (a.operation=="diagnose-rejected")!=(a.operation_id is not None) or (a.operation_id is not None and re.fullmatch(r"kanbien-restore-[a-f0-9]{16}",a.operation_id) is None):return emit("blocked","persistence-isolated-restore-arguments-invalid")
 if a.validate_arguments:
  print(json.dumps({"schema":"deploy/command-arguments-report/v1","verdict":"valid","findings":[],"runtime_input_contract":{"workload":"persistence-restoration-verifier-task","names":["PERSISTENCE_POSTGRES_HOST"],"observation_required":True} if a.operation in {"verify","diagnose-connection"} else None,"proof_contract": {"proof_type":"restore","operation":"isolated-restore","result_code":"KANBIEN_CORE_PERSISTENCE_RESTORED_RECORD_RETRIEVED","family":"kanbien-core-platform-persistence-restoration-verifier","deadline_workload":"persistence-restoration-verifier"} if a.operation=="verify" else None}));return 0
 m=load();return run_locked(lambda: restore(m,a.snapshot_id,rid,a.observe_only,a.record_proof_receipt) if a.operation=="restore" else verify(m,a.snapshot_id,rid,a.observe_only) if a.operation=="verify" else diagnose_connection(m,a.snapshot_id,rid,a.observe_only,a.record_proof_receipt) if a.operation=="diagnose-connection" else diagnose_rejected(m,a.snapshot_id,rid,a.operation_id) if a.operation=="diagnose-rejected" else cleanup(m,a.snapshot_id,rid,a.observe_only,a.approved_plan))
if __name__=="__main__":raise SystemExit(main())
