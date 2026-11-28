#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.test.persistence-connection-diagnostic
#   version: 1
#   status: active
#   created_on: "2026-10-26"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: persistence.diagnostics
#   disciplines: [security, sre]
#   kind: script
#   effects: [read-only, writes-files]
#   purpose: Exercise bounded diagnostic controller execution, retained evidence, log reconciliation and recovery separation with disposable provider fixtures.
#   portability: { class: internal, targets: [] }
#   used_by:
#   - id: deploy.test.kanbien-core-platform.isolated-persistence-restore
#     path: scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/core-server-persistence/rehearse-isolated-database-restore/smoke-test.sh
from __future__ import annotations
import contextlib
import copy
import importlib.util
import io
import json
import subprocess
import tempfile
import threading
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import patch

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[7]
SID='kanbien-core-platform-persistence-recovery-20261024-d1'
RID='kanbien-core-platform-persistence-restore-20261024-d1'
CANARY='password=synthetic-canary postgres://user:canary@private.invalid secret-token'
FAILURE='KANBIEN_CORE_PERSISTENCE_RESTORE_AUTHENTICATION_REJECTED'
IMAGE='sha256:'+'a'*64
DEFINITION='arn:aws:ecs:eu-west-1:337159794548:task-definition/kanbien-core-platform-persistence-restoration-verifier:1'

def load(path, name='test_controller'):
 spec=importlib.util.spec_from_file_location(name,path); value=importlib.util.module_from_spec(spec); spec.loader.exec_module(value); return value

class Logs:
 def __init__(self,responses):self.responses=list(responses);self.calls=[]
 def aws(self,*args):
  self.calls.append(args)
  return self.responses.pop(0) if len(self.responses)>1 else self.responses[0]

def logs(events,**extra):return True,{'events':events,**extra},'ok'
def event(value):return {'message':json.dumps(value)}

class Provider:
 def __init__(self,module):
  self.module=module;self.calls=[];self.tasks=[];self.policy=True;self.foreign_policy=False;self.effective_access=True;self.lost_response=False;self.result={'schema':'deploy/persistence-restore-verifier-result/v2','verdict':'diagnosed','code':module.DIAGNOSTIC_RESULT}
 def aws_in_region(self,region,*args):
  assert region=="us-east-1"
  return self.aws(*args)
 def live_budget(self):return True,"ok"
 def aws(self,*args):
  self.calls.append(args);service,operation=args[:2]
  if operation=='describe-task-definition':
   return True,{'taskDefinition':{'containerDefinitions':[{'name':'persistence-restoration-verifier','command':['artifacts/kanbien-core-server-persistence-restore-verifier.main.js'],'image':'fixture@'+IMAGE,'secrets':[],'environment':[{'name':k,'value':v} for k,v in {'PERSISTENCE_POSTGRES_PORT':'5432','PERSISTENCE_POSTGRES_DATABASE':'kanbienpersistence','PERSISTENCE_POSTGRES_SCHEMA':'platform','PERSISTENCE_RESTORE_RUNTIME_DATABASE_USERNAME':'core_runtime','PERSISTENCE_POSTGRES_IAM_AUTHENTICATION_REFERENCE':'restoration-identity-supplied-at-governed-task-run','PERSISTENCE_POSTGRES_IAM_REGION':'eu-west-1'}.items()]}]}},'ok'
  if operation=='list-tasks':
   state=args[args.index('--desired-status')+1]
   return True,{'taskArns':[t['taskArn'] for t in self.tasks if (t['lastStatus']=='STOPPED')==(state=='STOPPED')]},'ok'
  if operation=='describe-tasks':return True,{'tasks':self.tasks,'failures':[]},'ok'
  if operation=='get-role-policy':
   if not self.policy:return False,None,'aws-resource-missing'
   return True,{'PolicyDocument':{'Version':'2012-10-17','Statement':[{'Effect':'Allow','Action':'rds-db:connect','Resource':self.module.restore_identity_resource(self.restored) if not self.foreign_policy else 'fixture-foreign-resource'}]}},'ok'
  if operation=='get-role':return True,{'Role':{'Arn':'arn:aws:iam::337159794548:role/fixture-role'}},'ok'
  if operation=='simulate-principal-policy':
   resource=args[args.index('--resource-arns')+1]
   return True,{'EvaluationResults':[{'EvalActionName':'rds-db:connect','EvalResourceName':resource,'EvalDecision':'allowed' if self.effective_access else 'implicitDeny'}]},'ok'
  if operation=='put-role-policy':self.policy=True;return True,{},'ok'
  if operation=='delete-role-policy':self.policy=False;return True,{},'ok'
  if operation in {'restore-db-instance-from-db-snapshot','modify-db-instance'}:return True,{},'ok'
  if operation=='lookup-events':return True,{'Events':[{'EventTime':'2020-01-01T00:00:00Z','CloudTrailEvent':json.dumps({'requestParameters':{'roleName':'fixture-role','policyName':'kanbien-core-platform-restoration-verifier-current-instance'}})}]},'ok'
  if operation=='run-task':
   identity=args[args.index('--started-by')+1];overrides=json.loads(args[args.index('--overrides')+1])
   self.tasks=[{'taskArn':'arn:aws:ecs:eu-west-1:337159794548:task/kanbien-core-platform/'+'a'*32,'startedBy':identity,'taskDefinitionArn':args[args.index('--task-definition')+1],'lastStatus':'RUNNING','createdAt':datetime.now(timezone.utc).isoformat(),'startedAt':'2026-10-26T02:00:00Z','stoppedAt':'2026-10-26T02:00:01Z','overrides':overrides,'containers':[{'exitCode':0,'imageDigest':IMAGE}]}]
   return (False,None,'aws-command-timeout') if self.lost_response else (True,{},'ok')
  if operation=='stop-task':return True,{},'ok'
  if operation=='get-log-events':return logs([event(self.result)])
  if operation=='filter-log-events':return logs([{'message':'PAM authentication failed '+CANARY}])
  if operation=='delete-db-instance':return True,{},'ok'
  raise AssertionError((service,operation))

class DiagnosticTests(unittest.TestCase):
 def setUp(self):
  self.m=load(HERE/'script.py');self.directory=tempfile.TemporaryDirectory();self.m.OPERATION_DIAGNOSTICS=Path(self.directory.name)/'diagnostics';self.m.ROOT=Path(self.directory.name)
  subprocess.run(['git','init','--quiet',str(self.m.ROOT)],check=True)
  self.native=self.m.native_task_owner();self.native.reserve_task_cost=lambda request,reserve,**_options:reserve()
  self.m.native_task_owner=lambda:self.native
  self.m.diagnostic_cost_admission_supported=lambda:True
 def tearDown(self):self.directory.cleanup()
 def capture(self,function,*args,**kwargs):
  out=io.StringIO()
  with contextlib.redirect_stdout(out):status=function(*args,**kwargs)
  value=json.loads(out.getvalue());self.assertNotIn(CANARY,json.dumps(value));return status,value
 def test_task_discovery_is_bounded_and_refuses_partial_pages(self):
  provider=Logs([(True,{'taskArns':['fixture/task-'+str(n) for n in range(101)]},'ok')])
  tasks,code=self.m.verifier_tasks(provider,'fixture-operation','fixture-definition:1')
  self.assertIsNone(tasks);self.assertEqual(code,'persistence-restoration-verifier-observation-uncertain')
  self.assertIn('--no-paginate',provider.calls[0]);self.assertEqual(provider.calls[0][provider.calls[0].index('--max-results')+1],'100')
 def test_log_states_and_delayed_reads(self):
  for response,state in [(logs([]),'empty'),(logs([{'message':'{'}]),'malformed'),(logs([event({'verdict':'accepted','code':'OTHER_CODE'})]),'unrecognized'),((False,None,'aws-resource-missing'),'unavailable'),((False,None,'aws-access-denied'),'failed'),(logs([event({'verdict':'accepted','code':self.m.RESTORE_ACCEPTED_RESULT})],nextForwardToken='new'),'incomplete')]:
   provider=Logs([response]);value=self.m.observe_terminal_result(provider,'fixture/task-1');self.assertEqual(value['status'],state);self.assertLessEqual(len(provider.calls),3)
  provider=Logs([logs([]),logs([event({'verdict':'rejected','code':FAILURE})])]);value=self.m.observe_terminal_result(provider,'fixture/task-1')
  self.assertEqual((value['status'],value['result']),('rejected',FAILURE));self.assertEqual(len(provider.calls),2)
  self.assertTrue(all(call[:2]==('logs','get-log-events') for call in provider.calls))
 def test_rejection_survives_mixed_and_truncated_logs(self):
  rejection=event({'verdict':'rejected','code':FAILURE})
  for responses,expected in [([logs([rejection,{'message':'malformed '+CANARY}])],'malformed'),([logs([rejection],nextForwardToken='more'),(False,None,'aws-command-timeout')],'failed'),([logs([rejection],nextForwardToken='changing')],'incomplete'),([logs([rejection]*100)],'incomplete')]:
   result=self.m.observe_terminal_result(Logs(responses),'fixture/task-1');self.assertEqual(result['status'],expected);self.assertEqual(result['result'],FAILURE)
 def test_safe_current_and_legacy_envelopes(self):
  execution={'phase':'pool_connect','elapsed_ms':12,'code_status':'unrecognized','classification':'unknown'}
  for value in [{'verdict':'rejected','code':FAILURE},{'schema':'deploy/persistence-restore-verifier-result/v2','verdict':'rejected','code':FAILURE,'execution':execution}]:
   result=self.m.observe_terminal_result(Logs([logs([event(value)])]),'fixture/task-1');self.assertEqual(result['result'],FAILURE)
  for field in ['message','stack','host','password','sql','values','certificate','connection_string']:
   value={'schema':'deploy/persistence-restore-verifier-result/v2','verdict':'rejected','code':FAILURE,'execution':{**execution,field:CANARY}}
   self.assertEqual(self.m.observe_terminal_result(Logs([logs([event(value)])]),'fixture/task-1')['status'],'malformed')
 def test_setting_detail_survives_collection_without_values(self):
  detail={'schema':'core/diagnostic-record/v1','code':'kanbien-core-server.configuration-invalid','definitionVersion':1,'detail':{'issues':[{'setting':'database.host','reason':'missing'}]}}
  result={'schema':'deploy/persistence-restore-verifier-result/v2','verdict':'rejected','code':'PERSISTENCE_RESTORE_VERIFICATION_CONFIGURATION_INVALID','diagnostic':detail}
  observed=self.m.observe_terminal_result(Logs([logs([event(result)])]),'fixture/task-1')
  self.assertEqual(observed['diagnostic'],detail)
  other={**detail,'detail':{'issues':[{'setting':'database.port','reason':'blank'}]}}
  conflicting=self.m.observe_terminal_result(Logs([logs([event(result),event({**result,'diagnostic':other})])]),'fixture/task-1')
  self.assertIsNone(conflicting['diagnostic'],'conflicting safe records cannot justify selecting an arbitrary issue')
 def test_server_collection_and_preserved_failure(self):
  task={'startedAt':'2026-10-26T02:00:00Z','stoppedAt':'2026-10-26T02:00:01Z','containers':[{'exitCode':7,'imageDigest':IMAGE}]}
  for response,state in [(logs([]),'empty'),(logs([{'message':CANARY}]),'unrecognized'),(logs([None]),'malformed'),(logs([{'message':CANARY}]*100),'incomplete'),(logs([{'message':'PAM authentication failed '+CANARY}],nextToken='more'),'incomplete'),((False,None,'aws-access-denied'),'failed')]:
   observation=self.m.collect_server_logs(Logs([response]),RID,task);self.assertEqual(observation['observation'],state)
  provider=Logs([logs([{'message':'PAM authentication failed '+CANARY}])])
  self.assertEqual(self.m.retain_verifier_rejection(provider,'kanbien-restore-fixture',FAILURE,RID,task),())
  report=json.loads(next(self.m.OPERATION_DIAGNOSTICS.glob('kanbien-restore-fixture-*.json')).read_text())
  self.assertEqual(report['original_failure'],{'code':FAILURE,'exit_status':7});self.assertEqual(report['facts']['artifact_identity'],IMAGE);self.assertNotIn(CANARY,json.dumps(report))
  before={p.name:p.read_bytes() for p in self.m.OPERATION_DIAGNOSTICS.iterdir()}
  self.m.retain_verifier_rejection(Logs([logs([])]),'kanbien-restore-fixture',FAILURE,RID,task)
  self.assertTrue(all((self.m.OPERATION_DIAGNOSTICS/name).read_bytes()==content for name,content in before.items()),'reconciliation must preserve historical diagnostics')
  self.m.OPERATION_DIAGNOSTICS=Path(self.directory.name)/'file';self.m.OPERATION_DIAGNOSTICS.write_text('owned fixture')
  self.assertEqual(self.m.retain_verifier_rejection(provider,'kanbien-restore-fixture',FAILURE,RID,task),('persistence-diagnostic-report-write-failed',))
 def target(self):
  src={'DBInstanceIdentifier':self.m.DATABASE,'DbiResourceId':'db-SOURCE','InstanceCreateTime':'2020-01-01T00:00:00Z','DBInstanceClass':'db.t4g.micro','DBSubnetGroup':{'DBSubnetGroupName':'fixture-subnets'},'AllocatedStorage':20,'BackupRetentionPeriod':7}
  point={'DBSnapshotIdentifier':SID,'DBInstanceIdentifier':self.m.DATABASE,'DbiResourceId':'db-SOURCE','SnapshotCreateTime':'2026-10-24T00:00:00Z','Status':'available','Encrypted':True}
  proof={'task':{'started_at':'2026-10-23T00:00:00Z','stopped_at':'2026-10-23T00:00:01Z'},'integrity':{'payload_sha256':'sha256:'+'b'*64}}
  tags,_=self.m.recovery_point_binding(src,point,SID,RID,proof)[0]
  restored={**src,'DBInstanceIdentifier':RID,'DbiResourceId':'db-RESTORED','DBInstanceStatus':'available','PubliclyAccessible':False,'StorageEncrypted':True,'IAMDatabaseAuthenticationEnabled':True,'Engine':'postgres','VpcSecurityGroups':[{'VpcSecurityGroupId':'sg-restored'}],'EnabledCloudwatchLogsExports':['postgresql','iam-db-auth-error'],'Endpoint':{'Address':'fixture.invalid'},'TagList':[{'Key':k,'Value':v} for k,v in tags.items()]}
  controls={'CoreServerPersistenceRestorationVerifierTaskDefinitionArn':DEFINITION,'PersistenceRestoredDatabaseSecurityGroupId':'sg-'+'a'*17,'PersistenceRestorationVerifierTaskRoleName':'fixture-role','PrivateSubnetIds':'subnet-fixture','PersistenceRestorationVerifierSecurityGroupId':'sg-verifier'}
  restored['VpcSecurityGroups']=[{'VpcSecurityGroupId':controls['PersistenceRestoredDatabaseSecurityGroupId']}]
  provider=Provider(self.m);provider.restored=restored
  stack=contextlib.ExitStack();stack.enter_context(patch.object(self.m,'source',return_value=(src,'ok')));stack.enter_context(patch.object(self.m,'controls',return_value=(controls,'ok')));stack.enter_context(patch.object(self.m,'db',return_value=(restored,'ok')));stack.enter_context(patch.object(self.m,'snapshot',return_value=(point,'ok')));stack.enter_context(patch.object(self.m,'read_record_proof',return_value=(proof,'ok')))
  return provider,stack
 def run_diagnostic(self,provider,**kwargs):return self.capture(self.m.diagnose_connection,provider,SID,RID,record_proof_path=Path('fixture-proof.json'),**kwargs)
 def test_restore_budget_reserves_original_and_never_replays_lost_task(self):
  provider,stack=self.target()
  with stack:
   calls=[]
   def refuse(request,reserve,**options):
    calls.append(request);raise self.native.OperationFailure('task-cost-admission-not-confirmed')
   self.native.reserve_task_cost=refuse
   operation=self.m.restore_run_identity(provider.restored);path=self.m.restore_reservation_path(operation)
   self.assertFalse(path.exists());self.assertFalse(any(call[1]=='run-task' for call in provider.calls))
   provider.lost_response=True
   _,lost=self.capture(self.m.verify,provider,SID,RID)
   self.assertEqual(lost['verdict'],'uncertain');original=self.m.read_restore_reservation(path)
   self.assertEqual(original['operation_id'],operation)
   self.assertEqual(self.m.scheduling_reservation_census([DEFINITION])[0]['operation_id'],operation)
   self.native.reserve_task_cost=refuse
   _,pending=self.capture(self.m.verify,provider,SID,RID,True)
   self.assertEqual(pending['verdict'],'pending');self.assertEqual(calls,[])
   self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
   provider.tasks=[]
   _,missing=self.capture(self.m.verify,provider,SID,RID)
   self.assertEqual(missing['findings'][0]['code'],'persistence-restoration-verifier-reserved-reconcile-only')
   _,cleanup=self.capture(self.m.cleanup,provider,SID,RID)
   self.assertEqual(cleanup['verdict'],'uncertain')
   self.assertFalse(any(call[1]=='delete-db-instance' for call in provider.calls))
   self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
   self.assertFalse(self.m.absent_database_reservations_resolved(provider,RID,DEFINITION),"missing native task is not resolved by database absence or elapsed time")
   changed=dict(original['request'],network='different')
   with self.assertRaises(self.native.JOURNAL.JournalFailure):self.m.reserve_restore_verifier(operation,changed)
 def test_optional_diagnostic_does_not_consult_scheduler_finance(self):
  provider,stack=self.target()
  with stack:
   self.m.diagnostic_cost_admission_supported=lambda:False
   _,blocked=self.run_diagnostic(provider)
   self.assertEqual(blocked['findings'][0]['code'],'persistence-connection-diagnostic-submitted')
   self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
   self.m.diagnostic_cost_admission_supported=lambda:True
   self.run_diagnostic(provider)
   self.m.diagnostic_cost_admission_supported=lambda:False
   _,observed=self.run_diagnostic(provider)
   self.assertEqual(observed['verdict'],'pending')
   self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
 def test_repeated_interrupted_and_retention_lost(self):
  provider,stack=self.target()
  with stack:
   provider.lost_response=True
   _,result=self.run_diagnostic(provider);self.assertEqual(result['verdict'],'uncertain')
   _,result=self.run_diagnostic(provider);self.assertEqual(result['verdict'],'pending')
   self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
   provider.tasks=[]
   _,result=self.run_diagnostic(provider);self.assertEqual(result['findings'][0]['code'],'persistence-connection-diagnostic-reserved-reconcile-only')
   self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
 def test_clone_creation_retains_original_when_submission_response_is_lost(self):
  provider,stack=self.target()
  with stack,patch.object(self.m,'db',return_value=(None,'aws-resource-missing')):
   proof=self.m.read_record_proof(Path('fixture-proof.json'))[0]
   for digest in ('b'*64,'sha256:'+'B'*64,'sha256:'+'b'*63,'SHA256:'+'b'*64,None,{}):
    malformed=copy.deepcopy(proof);malformed['integrity']['payload_sha256']=digest
    with patch.object(self.m,'read_record_proof',return_value=(malformed,'ok')):
     _,blocked=self.capture(self.m.restore,provider,SID,RID,record_proof_path=Path('fixture-proof.json'))
    self.assertEqual(blocked['findings'][0]['code'],'persistence-restore-original-resource-not-confirmed')
    self.assertEqual(self.m.scheduling_resource_census(),[])
    self.assertFalse(any(call[1]=='restore-db-instance-from-db-snapshot' for call in provider.calls))
   invoke=provider.aws
   def lost(*args):
    if args[1]=='restore-db-instance-from-db-snapshot':
     provider.calls.append(args);return False,None,'aws-command-timeout'
    return invoke(*args)
   provider.aws=lost
   status,first=self.capture(self.m.restore,provider,SID,RID,record_proof_path=Path('fixture-proof.json'))
   self.assertEqual(first['verdict'],'uncertain',first)
   originals=self.m.scheduling_resource_census()
   self.assertEqual(len(originals),1)
   original=originals[0]
   self.assertEqual(original['request']['database'],RID)
   self.assertEqual(original['request']['instance_class'],'db.t4g.micro')
   self.assertEqual(original['request']['record_proof_sha256'],'b'*64)
   self.assertIn('Key=ResourceOperation,Value='+original['operation_id'],provider.calls[-1])
   self.assertIn('Key=RecordProofDigest,Value=sha256:'+'b'*64,provider.calls[-1])
   status,second=self.capture(self.m.restore,provider,SID,RID,record_proof_path=Path('fixture-proof.json'))
   self.assertEqual(second['findings'][0]['code'],'persistence-restore-reserved-reconcile-only')
   self.assertEqual(len([call for call in provider.calls if call[1]=='restore-db-instance-from-db-snapshot']),1)
   self.assertEqual(self.m.scheduling_resource_census(),originals)

 def test_new_clone_cleanup_requires_terminal_original_and_never_replays_delete(self):
  provider,stack=self.target()
  with stack,patch.object(self.m,'verifier_tasks',return_value=([],'ok')),patch.object(self.m,'remove_temporary_restore_identity_policy',return_value='ok'):
   src=self.m.source(provider)[0];proof=self.m.read_record_proof(Path('fixture'))[0];ctl=self.m.controls(provider)[0]
   request=self.m.restore_resource_request(src,SID,RID,proof,ctl)
   original,_=self.m.restore_resource_store().reserve('restore-database',request)
   provider.restored['TagList'].append({'Key':'ResourceOperation','Value':original['operation_id']})
   # An available copy with no resolved verifier is not terminal proof.
   _,blocked=self.capture(self.m.cleanup,provider,SID,RID)
   self.assertEqual(blocked['verdict'],'blocked')
   self.assertFalse(any(call[1]=='delete-db-instance' for call in provider.calls))
   provider.restored['DBInstanceStatus']='failed'
   digest_tag=next(item for item in provider.restored['TagList'] if item['Key']=='RecordProofDigest')
   for digest in ('b'*64,'sha256:'+'c'*64):
    digest_tag['Value']=digest
    _,blocked=self.capture(self.m.cleanup,provider,SID,RID)
    self.assertEqual(blocked['findings'][0]['code'],'persistence-restore-cleanup-terminal-ownership-not-confirmed')
    self.assertFalse(any(call[1] in {'delete-role-policy','delete-db-instance'} for call in provider.calls))
   digest_tag['Value']=proof['integrity']['payload_sha256']
   _,plan=self.capture(self.m.cleanup,provider,SID,RID,observe_only=True)
   self.assertEqual(plan['findings'][0]['code'],'persistence-restore-cleanup-approval-required')
   self.assertFalse(any(call[1]=='delete-db-instance' for call in provider.calls))
   _,wrong=self.capture(self.m.cleanup,provider,SID,RID,approved_plan='sha256:'+'0'*64)
   self.assertEqual(wrong['findings'][0]['code'],'persistence-restore-cleanup-approval-required')
   self.assertFalse(any(call[1]=='delete-db-instance' for call in provider.calls))
   _,first=self.capture(self.m.cleanup,provider,SID,RID,approved_plan=plan['facts']['plan_sha256'])
   self.assertEqual(first['verdict'],'pending',first)
   retained=self.m.restore_cleanup_store().records()
   self.assertEqual(retained[0]['request']['terminal'],{'outcome':'restore-failed','tasks':[]})
   _,again=self.capture(self.m.cleanup,provider,SID,RID)
   self.assertEqual(again['findings'][0]['code'],'persistence-restore-deletion-reserved-reconcile-only')
   self.assertEqual(len([call for call in provider.calls if call[1]=='delete-db-instance']),1)
   with patch.object(self.m,'db',return_value=(None,'aws-resource-missing')),patch.object(self.m,'absent_database_reservations_resolved',return_value=True):
    _,done=self.capture(self.m.cleanup,provider,SID,RID,observe_only=True)
   self.assertEqual(done['verdict'],'cleaned-up',done)
   completed=json.loads((self.m.restore_cleanup_store().root/'completed'/(RID+'.json')).read_text())
   self.assertEqual(completed['creation'],original)
   self.assertEqual(completed['deletion'],retained[0])
   self.assertEqual(completed['database'],'absent')
   self.assertNotIn(CANARY,json.dumps(completed))
   self.assertEqual(self.m.scheduling_resource_cleanup(original),completed)
   self.assertEqual(self.m.scheduling_resource_facts(original)['allocated_gib'],20)
   controller=load(HERE.parents[4]/'50-deploy/capabilities/scheduling-control/script.py')
   intent={'started_at':original['reserved_at'].replace('+00:00','Z'),'scopes':{'core-server-persistence':{'maintenance':{}}}}
   with tempfile.TemporaryDirectory() as report_root,patch.object(controller,'recovery_resource_owner',return_value=self.m),patch.object(controller,'recovery_lookup',return_value=None):
    rows=controller.recovery_cost_rows(None,controller.Store(Path(report_root)),intent,[{'scope':'core-server-persistence','original':original}])
   self.assertEqual(rows[0]['allocated_gib'],20)
   self.assertEqual(rows[0]['source_resource_id'],'db-SOURCE')
   self.assertEqual(rows[0]['absent_at'],completed['observed_at'].replace('+00:00','Z'))
   malformed=copy.deepcopy(completed);malformed['observed_at']='2020-01-01T00:00:00Z'
   target=self.m.restore_cleanup_store().root/'completed'/(RID+'.json')
   target.write_text(json.dumps(malformed))
   with self.assertRaises(ValueError):self.m.scheduling_resource_cleanup(original)

 def test_uncertain_launch_blocks_cleanup_and_policy_ownership(self):
  provider,stack=self.target()
  with stack:
   provider.lost_response=True;self.run_diagnostic(provider);provider.tasks=[]
   _,result=self.capture(self.m.cleanup,provider,SID,RID)
   self.assertEqual(result['verdict'],'uncertain');self.assertFalse(any(call[1] in {'delete-role-policy','delete-db-instance'} for call in provider.calls))
  provider,stack=self.target()
  with stack:
   self.m.OPERATION_DIAGNOSTICS=Path(self.directory.name)/'foreign-policy-case'
   self.run_diagnostic(provider);provider.tasks[0]['lastStatus']='STOPPED';provider.foreign_policy=True
   _,result=self.run_diagnostic(provider)
   self.assertIn('persistence-restoration-temporary-identity-policy-mismatch',[finding['code'] for finding in result['findings']]);self.assertFalse(any(call[1]=='delete-role-policy' for call in provider.calls))
 def test_absent_database_still_requires_tasks_policy_and_reservation_resolution(self):
  provider,stack=self.target()
  with stack:
   self.run_diagnostic(provider)
   with patch.object(self.m,'db',return_value=(None,'aws-resource-missing')):
    _,result=self.capture(self.m.cleanup,provider,SID,RID)
    self.assertEqual(result['verdict'],'pending')
    provider.tasks[0]['lastStatus']='STOPPED';provider.foreign_policy=True
    _,result=self.capture(self.m.cleanup,provider,SID,RID)
    self.assertEqual(result['verdict'],'blocked')
    self.assertFalse(any(call[1]=='delete-role-policy' for call in provider.calls))
    provider.policy=False
    _,result=self.capture(self.m.cleanup,provider,SID,RID)
    self.assertEqual(result['verdict'],'cleaned-up',result)
    provider.tasks=[]
    _,result=self.capture(self.m.cleanup,provider,SID,RID)
    self.assertEqual(result['verdict'],'uncertain',result)
    self.assertIn('reservation-binding-unproven',result['findings'][0]['code'])
    # A reservation that has outlived the task deadline and has no provider
    # task record is cleanup-safe after database and temporary access removal.
    launch=next(self.m.OPERATION_DIAGNOSTICS.glob('kanbien-connect-*-launch.json'))
    expired=json.loads(launch.read_text())
    expired['observed_at']='2020-01-01T00:00:00Z'
    launch.write_text(json.dumps(expired))
    _,result=self.capture(self.m.cleanup,provider,SID,RID)
    self.assertEqual(result['verdict'],'cleaned-up',result)
 def test_historical_terminal_diagnostic_report_resolves_retention_after_database_deletion(self):
  provider,stack=self.target()
  with stack:
   # A legacy diagnostic may have a validated terminal report but no newer
   # compact completion receipt. It must resolve an expired ECS task without
   # accepting a launch reservation by itself.
   self.run_diagnostic(provider);provider.tasks=[];provider.policy=False
   operation=self.m.diagnostic_run_identity(provider.restored)
   report=self.m.diagnostics().build_report(target='kanbien-core-platform',scope='core-server-persistence',operation_id=operation,stage='run',original_code='KANBIEN_CORE_PERSISTENCE_RESTORE_CONNECTION_UNAVAILABLE',exit_status=1,outcome='failed',classification='unknown',evidence_reference='provider-operation:'+operation+'/'+'b'*32,next_decision='inspect-retained-evidence',facts={'resource_logical_id':RID})
   self.m.persist_observation(self.m.diagnostics(),report)
   with patch.object(self.m,'db',return_value=(None,'aws-resource-missing')):
    _,result=self.capture(self.m.cleanup,provider,SID,RID)
   self.assertEqual(result['verdict'],'cleaned-up',result)
 def test_diagnostic_cli_declares_dynamic_host_without_recovery_proof(self):
  command=['bash',str(HERE/'script.sh'),'--operation','diagnose-connection','--snapshot-id',SID,'--record-proof-receipt','/tmp/fixture-proof.json','--validate-arguments']
  result=subprocess.run(command,cwd=ROOT,capture_output=True,text=True,timeout=10)
  report=json.loads(result.stdout);self.assertEqual(result.returncode,0,result.stderr)
  self.assertEqual(report['runtime_input_contract']['names'],['PERSISTENCE_POSTGRES_HOST'])
  self.assertTrue(report['runtime_input_contract']['observation_required']);self.assertIsNone(report['proof_contract'])
 def test_cleanup_requires_exact_final_task_set(self):
  provider,stack=self.target()
  with stack:
   self.run_diagnostic(provider);provider.tasks[0]['lastStatus']='STOPPED'
   original=provider.aws;describes=0
   def altered(*args):
    nonlocal describes
    if args[1]=='describe-tasks':
     describes+=1
     if describes==3:return True,{'tasks':[{**provider.tasks[0],'taskArn':'fixture/foreign-task'}]},'ok'
    return original(*args)
   with patch.object(provider,'aws',side_effect=altered):_,result=self.capture(self.m.cleanup,provider,SID,RID)
   self.assertEqual(result['verdict'],'uncertain');self.assertFalse(any(call[1] in {'delete-role-policy','delete-db-instance'} for call in provider.calls))
 def test_thrown_log_collection_preserves_operation_result(self):
  task={'startedAt':'2026-10-26T02:00:00Z','stoppedAt':'2026-10-26T02:00:01Z','containers':[{'exitCode':9,'imageDigest':IMAGE}]}
  with patch.object(self.m,'collect_server_logs',side_effect=OSError(CANARY)):
   self.assertEqual(self.m.retain_verifier_rejection(None,'kanbien-restore-fixture',FAILURE,RID,task),('persistence-diagnostic-collection-failed',))
  report=json.loads(next(self.m.OPERATION_DIAGNOSTICS.glob('*.json')).read_text());self.assertEqual(report['original_failure'],{'code':FAILURE,'exit_status':9});self.assertNotIn(CANARY,json.dumps(report))
 def test_verify_preserves_original_when_report_write_fails(self):
  provider,stack=self.target()
  with stack:
   self.run_diagnostic(provider)
   task=provider.tasks[0];task['startedBy']=self.m.restore_run_identity(provider.restored);task['lastStatus']='STOPPED';task['containers'][0]['exitCode']=7
   identity=self.m.restore_identity_resource(provider.restored)
   task['overrides']={'containerOverrides':[{'name':'persistence-restoration-verifier','environment':[{'name':key,'value':value} for key,value in {'PERSISTENCE_POSTGRES_HOST':'fixture.invalid','PERSISTENCE_POSTGRES_IAM_AUTHENTICATION_REFERENCE':identity,'PERSISTENCE_ACCEPTANCE_RECORD_ID':self.m.RECORD_ID,'PERSISTENCE_ACCEPTANCE_FACT_DIGEST':self.m.FACT_DIGEST}.items()]}]}
   provider.result={'schema':'deploy/persistence-restore-verifier-result/v2','verdict':'rejected','code':FAILURE}
   self.m.OPERATION_DIAGNOSTICS=Path(self.directory.name)/'file';self.m.OPERATION_DIAGNOSTICS.write_text('fixture')
   status,result=self.capture(self.m.verify,provider,SID,RID)
   self.assertEqual(status,1);self.assertEqual(result['facts']['safe_result_code'],FAILURE)
   self.assertEqual(result['findings'][0]['code'],FAILURE);self.assertIn({'code':'persistence-diagnostic-report-write-failed'},result['findings'])
 def test_concurrent_cli_dispatch_serializes_launch_decisions(self):
  provider,stack=self.target();entered=threading.Event();release=threading.Event();errors=[];emitted=[]
  original=provider.aws
  def blocking(*args):
   if args[1]=='run-task':
    entered.set()
    if not release.wait(3):raise AssertionError('fixture controller barrier timed out')
   return original(*args)
  def launch():
   try:self.m.main(['--operation','diagnose-connection','--snapshot-id',SID,'--record-proof-receipt','fixture-proof.json'])
   except Exception as error:errors.append(type(error).__name__)
  with stack,patch.object(self.m,'load',return_value=provider),patch.object(provider,'aws',side_effect=blocking),patch.object(self.m,'emit',side_effect=lambda verdict,*codes,**kwargs:emitted.extend(codes) or 1),patch.object(self.m,'emit_diagnostic',return_value=1):
   thread=threading.Thread(target=launch);thread.start()
   try:
    self.assertTrue(entered.wait(3));self.m.main(['--operation','verify','--snapshot-id',SID])
    self.assertIn('persistence-restoration-controller-busy',emitted)
   finally:release.set();thread.join(3)
   self.assertFalse(thread.is_alive());self.assertEqual(errors,[])
   self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
 def test_ownership_and_observe_only(self):
  provider,stack=self.target()
  with stack:
   self.run_diagnostic(provider,observe_only=True);self.assertFalse(any(call[1] in {'run-task','put-role-policy','delete-role-policy'} for call in provider.calls))
   provider.restored['TagList']=[]
   _,result=self.run_diagnostic(provider);self.assertEqual(result['verdict'],'blocked',result);self.assertFalse(any(call[1]=='run-task' for call in provider.calls))
 def test_effective_access_is_required_before_a_verifier_or_diagnostic_task(self):
  provider,stack=self.target()
  with stack:
   provider.effective_access=False
   _,result=self.run_diagnostic(provider)
   self.assertEqual(result['verdict'],'blocked',result)
   self.assertIn('persistence-restoration-temporary-identity-not-effective',[finding['code'] for finding in result['findings']])
   self.assertFalse(any(call[1]=='run-task' for call in provider.calls))
 def test_restore_requires_iam_authentication_before_it_can_be_accepted(self):
  provider,stack=self.target()
  with stack:
   provider.restored['IAMDatabaseAuthenticationEnabled']=False
   status,result=self.capture(self.m.restore,provider,SID,RID,record_proof_path=Path('fixture-proof.json'))
   self.assertEqual((status,result['verdict']),(1,'pending'),result)
   self.assertEqual(result['findings'][0]['code'],'persistence-restored-database-iam-authentication-submitted')
   calls=[call for call in provider.calls if call[1]=='modify-db-instance']
   self.assertEqual(len(calls),1)
   self.assertIn('--enable-iam-database-authentication',calls[0])
   self.assertFalse(any(call[1]=='run-task' for call in provider.calls))
 def test_terminal_diagnostic_cleanup_and_recovery_separation(self):
  provider,stack=self.target()
  with stack:
   self.run_diagnostic(provider);provider.tasks[0]['lastStatus']='STOPPED'
   _,result=self.run_diagnostic(provider);self.assertEqual(result['verdict'],'pending');self.assertFalse(provider.policy)
   status,result=self.run_diagnostic(provider);self.assertEqual((status,result['verdict']),(0,'diagnosed'));self.assertFalse(result['acceptance_evidence'])
   operation=self.m.diagnostic_run_identity(provider.restored)
   self.assertTrue(self.m.diagnostic_completion_path(operation).is_file())
   self.assertTrue(self.m.diagnostic_completion_resolves(operation,RID))
   # ECS stopped-task retention must not prevent cleanup after the controller
   # has retained this terminal, target-bound diagnostic completion.
   provider.tasks=[]
   with patch.object(self.m,'db',return_value=(None,'aws-resource-missing')):
    _,cleanup=self.capture(self.m.cleanup,provider,SID,RID)
   self.assertEqual(cleanup['verdict'],'cleaned-up',cleanup)
   self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
   self.assertFalse(any(call[1] in {'restore-db-instance-from-db-snapshot','create-db-instance','modify-db-instance'} for call in provider.calls))
   self.assertFalse(list(self.m.OPERATION_DIAGNOSTICS.glob('*receipt*')))
   collector=load(ROOT/'scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/core-server-persistence/collect-acceptance-evidence/script.py','collector')
   self.assertFalse(collector.safe_result(event(provider.result),self.m.RESTORE_ACCEPTED_RESULT))
   self.assertFalse(collector.safe_result(event({**provider.result,'code':self.m.RESTORE_ACCEPTED_RESULT}),self.m.RESTORE_ACCEPTED_RESULT))
   self.assertFalse(collector.safe_result(event({'verdict':'accepted','code':self.m.RESTORE_ACCEPTED_RESULT,'diagnostic':True}),self.m.RESTORE_ACCEPTED_RESULT))
   receipts=self.m.proof_receipts()
   with self.assertRaises(Exception):receipts.make(proof_type='diagnostic',operation='diagnose-connection',task=provider.tasks[0],image_digest=IMAGE,result_code=self.m.RESTORE_ACCEPTED_RESULT,context={},controller='rehearse-isolated-database-restore',collected_at='2026-10-26T02:01:00Z')
 def test_deadline_and_failure_to_reserve(self):
  provider,stack=self.target()
  with stack:
   self.m.OPERATION_DIAGNOSTICS=Path(self.directory.name)/'file';self.m.OPERATION_DIAGNOSTICS.write_text('fixture')
   _,result=self.run_diagnostic(provider);self.assertEqual(result['verdict'],'blocked',result);self.assertFalse(any(call[1]=='run-task' for call in provider.calls))
   self.m.OPERATION_DIAGNOSTICS=Path(self.directory.name)/'restored-directory'
   self.run_diagnostic(provider);provider.tasks[0]['createdAt']='2020-01-01T00:00:00Z'
   self.run_diagnostic(provider);self.assertEqual(sum(call[1]=='stop-task' for call in provider.calls),1);self.assertEqual(sum(call[1]=='run-task' for call in provider.calls),1)
 def rejected_task(self,provider):
  self.run_diagnostic(provider)
  operation=self.m.restore_run_identity(provider.restored)
  provider.tasks[0].update(startedBy=operation,lastStatus='STOPPED')
  provider.tasks[0]['containers'][0]['exitCode']=7
  provider.result={'schema':'deploy/persistence-restore-verifier-result/v2','verdict':'rejected','code':'KANBIEN_CORE_PERSISTENCE_RESTORE_IAM_TOKEN_MATERIAL_INVALID','execution':{'phase':'pool_connect','elapsed_ms':5,'code_status':'absent','classification':'authentication_material_invalid'}}
  provider.calls=[]
  return operation
 def test_reobserve_rejected_cli_collects_delayed_logs_without_replaying(self):
  provider,stack=self.target()
  with stack:
   operation=self.rejected_task(provider)
   original=provider.aws;reads=0
   def delayed(*args):
    nonlocal reads
    if args[1]=='get-log-events':
     reads+=1
     if reads==1:return logs([])
    return original(*args)
   with patch.object(self.m,'load',return_value=provider),patch.object(provider,'aws',side_effect=delayed):
    status,report=self.capture(self.m.main,['--operation','diagnose-rejected','--snapshot-id',SID,'--operation-id',operation,'--json'])
   self.assertEqual((status,report['verdict']),(0,'diagnosed'),report)
   self.assertEqual(report['facts']['safe_result_code'],provider.result['code'])
   retained={p:p.read_bytes() for p in self.m.OPERATION_DIAGNOSTICS.glob('*.json')}
   self.m.diagnose_rejected(provider,SID,RID,operation)
   self.assertTrue(all(path.read_bytes()==raw for path,raw in retained.items()))
   self.assertFalse(any(call[1] in {'run-task','put-role-policy','delete-role-policy','restore-db-instance-from-db-snapshot','delete-db-instance'} for call in provider.calls))
   observations=[json.loads(p.read_text()) for p in retained if p.name.startswith(operation)]
   self.assertEqual(observations[0]['original_failure'],{'code':provider.result['code'],'exit_status':7})
   self.assertEqual(observations[0]['execution']['phase'],'pool_connect')
 def test_reobserve_write_failure_keeps_specific_original_result(self):
  provider,stack=self.target()
  with stack:
   operation=self.rejected_task(provider)
   self.m.OPERATION_DIAGNOSTICS=Path(self.directory.name)/'not-directory';self.m.OPERATION_DIAGNOSTICS.write_text('fixture')
   _,report=self.capture(self.m.diagnose_rejected,provider,SID,RID,operation)
   self.assertEqual(report['facts']['safe_result_code'],provider.result['code'])
   self.assertEqual(report['findings'],[{'code':provider.result['code']},{'code':'persistence-diagnostic-report-write-failed'}])
 def test_reobserve_cli_is_proofless_and_requires_exact_operation_identity(self):
  args=['--operation','diagnose-rejected','--snapshot-id',SID,'--operation-id','kanbien-restore-'+'a'*16,'--validate-arguments']
  status,report=self.capture(self.m.main,args)
  self.assertEqual(status,0);self.assertIsNone(report['proof_contract']);self.assertIsNone(report['runtime_input_contract'])
  status,report=self.capture(self.m.main,[*args,'--record-proof-receipt','/tmp/unexpected.json'])
  self.assertEqual(report['verdict'],'blocked')
  status,report=self.capture(self.m.main,[*args[:-2],'unknown','--validate-arguments'])
  self.assertEqual(report['verdict'],'blocked')
 def test_real_cli_argument_contract(self):
  command=['bash',str(HERE/'script.sh'),'--operation','diagnose-connection','--snapshot-id',SID,'--record-proof-receipt','/tmp/fixture-proof.json','--json','--validate-arguments']
  result=subprocess.run(command,cwd=ROOT,capture_output=True,text=True,timeout=10)
  self.assertEqual(result.returncode,0,result.stderr);self.assertIsNone(json.loads(result.stdout)['proof_contract'])
  command.remove('--record-proof-receipt');command.remove('/tmp/fixture-proof.json')
  result=subprocess.run(command,cwd=ROOT,capture_output=True,text=True,timeout=10);self.assertNotEqual(result.returncode,0)

if __name__=='__main__':unittest.main()
