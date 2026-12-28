#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.test.aws.provisioning-recovery
#   version: 3
#   status: active
#   created_on: "2026-10-26"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.provider-outcomes
#   disciplines: [security, sre]
#   kind: script
#   purpose: Prove observation-only budget recovery through disposable provider subprocesses.
#   portability: { class: reusable, targets: [entity-builder] }
#   effects: [read-only, writes-files]
#   used_by:
#   - id: deploy.test.kanbien-core-platform.provision-target-budget
#     path: scripts/04.deploy/lifecycle/50-deploy/targets/kanbien-core-platform/foundation/provision-target-budget/smoke-test.sh
import importlib.util,json,os,shutil,subprocess,sys,tempfile,unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[5]
BUDGET_FAKE='''#!/usr/bin/env python3
import json,os,pathlib,sys
args=sys.argv[1:];op=args[1];p=pathlib.Path(os.environ['FIXTURE_STATE']);state=json.loads(p.read_text());state['calls'].append(op)
def result(value):p.write_text(json.dumps(state));print(json.dumps(value));sys.exit(0)
def fail(code):p.write_text(json.dumps(state));print(f'An error occurred ({code}) when calling the Fixture operation: fixture-only',file=sys.stderr);sys.exit(1)
if op=='describe-stacks':result({'Stacks':[{'StackStatus':state.get('stack','UPDATE_COMPLETE'),'Parameters':[{'ParameterKey':'EnableTargetBudget','ParameterValue':'false'},{'ParameterKey':'CostAlertEmail','ParameterValue':'fixture.invalid'}]}]})
if op=='describe-change-set':
 if not state.get('change'):fail('ChangeSetNotFoundException')
 result(state['change'])
if op=='create-change-set':
 name=args[args.index('--change-set-name')+1];assert args[args.index('--client-token')+1]==name
 state['change']={'ChangeSetName':name,'Status':'CREATE_IN_PROGRESS','ExecutionStatus':'UNAVAILABLE','Parameters':[{'ParameterKey':'EnableTargetBudget','ParameterValue':'true'}],'Changes':[{'ResourceChange':{'Action':'Add','LogicalResourceId':'Budget','ResourceType':'AWS::Budgets::Budget'}}]}
 p.write_text(json.dumps(state));print('lost-response');sys.exit(0)
if op=='execute-change-set':
 state['change']['ExecutionStatus']='EXECUTE_COMPLETE';p.write_text(json.dumps(state));print('lost-response');sys.exit(0)
if op=='describe-budget':result({'Budget':{'BudgetName':'kanbien-core-platform-monthly','BudgetType':'COST','TimeUnit':'MONTHLY','BudgetLimit':{'Amount':'100','Unit':'USD'},'CostFilters':{'TagKeyValue':['user:Target$kanbien-core-platform']}}})
raise AssertionError(op)
'''
def load(path):
 spec=importlib.util.spec_from_file_location(path.stem,path);module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);return module

def copy(root,relative):
 path=Path(relative);target=root/path;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/path,target);return target

def fixture_root(root):
 for path in ['scripts/04.deploy/shared/provider-adapters/aws/response.py']:copy(root,path)
 inventory=root/'scripts/04.deploy/inventory-deploy-control/script.py';inventory.parent.mkdir(parents=True);inventory.write_text('print("covered synthetic fixture")\n')

class RecoveryCli(unittest.TestCase):
 def _check_known_reads_exclude_unknown_or_effectful_lookalikes(self):
  response=load(ROOT/'scripts/04.deploy/shared/provider-adapters/aws/response.py')
  for service,operation in [('iam','get-role-policy'),('ec2','describe-security-groups'),('sts','get-caller-identity'),('cloudformation','describe-change-set')]:
   self.assertTrue(response.read_only_operation(service,operation))
  for service,operation in [('iam','get-private-canary'),('sts','get-session-token'),('lambda','invoke'),('sqs','receive-message'),('cloudformation','execute-change-set'),('private-canary','describe-stacks')]:
   self.assertFalse(response.read_only_operation(service,operation))
 def _check_exact_transport_timeout_is_safe_and_not_absence(self):
  response=load(ROOT/'scripts/04.deploy/shared/provider-adapters/aws/response.py')
  for prefix in ('','aws: [ERROR]: '):
   for kind in ('Connect','Read'):
    error=f'{prefix}{kind} timeout on endpoint URL: "https://private-canary.amazonaws.com/"'
    self.assertTrue(response.transport_timeout(error))
    self.assertEqual(response.classify_error('iam','get-role-policy',error),'aws-command-failed')
    for malformed in (error+' extra',error+'\nprivate-canary',error.replace('https://','http://'),error.replace('.com/','.com/?token=private-canary')):
     self.assertFalse(response.transport_timeout(malformed))
     self.assertEqual(response.classify_error('iam','get-role-policy',malformed),'aws-command-failed')
  self.assertEqual(response.classify_error('iam','get-role-policy','An error occurred (AccessDenied) when calling the GetRolePolicy operation: Connect timeout private-canary'),'aws-access-denied')
  cli=load(ROOT/'scripts/04.deploy/shared/provider-adapters/aws/cli.py')
  for enabled,classified,expected in ((False,True,'aws-command-failed'),(True,True,'aws-command-timeout'),(True,False,'aws-command-failed')):
   error='aws: [ERROR]: Connect timeout on endpoint URL: "https://private-canary.amazonaws.com/"'
   with patch.object(cli.subprocess,'run',return_value=SimpleNamespace(returncode=255,stdout='',stderr=error)) as transport:
    with self.assertRaises(cli.CliFailure) as caught:
     cli.invoke_json(['aws','iam','get-role-policy'],timeout=30,empty_body='reject',object_only=True,
      timeout_endpoint='https://private-canary.amazonaws.com',classify_timeouts=enabled,classify_errors=classified)
   self.assertEqual(caught.exception.code,expected)
   self.assertTrue(caught.exception.transport_timeout)
   self.assertEqual(transport.call_count,1)
   self.assertNotIn('private-canary',str(caught.exception))
 def test_cli_retry_decoration_preserves_typed_errors_not_retry_authority(self):
  self._check_known_reads_exclude_unknown_or_effectful_lookalikes()
  self._check_exact_transport_timeout_is_safe_and_not_absence()
  response=load(ROOT/'scripts/04.deploy/shared/provider-adapters/aws/response.py')
  for decoration in ('',' (reached max retries: 0)',' (reached max retries: 3)'):
   for service,operation,code,reason,expected in [
    ('cloudformation','describe-stacks','ValidationError','Stack with id own-fixture does not exist','aws-resource-missing'),
    ('cloudformation','describe-change-set','ChangeSetNotFoundException','private-canary','aws-resource-missing'),
    ('rds','describe-db-instances','DBInstanceNotFound','private-canary','aws-resource-missing'),
    ('rds','describe-db-snapshots','DBSnapshotNotFoundFault','private-canary','aws-resource-missing'),
    ('iam','get-role-policy','NoSuchEntity','private-canary','aws-resource-missing'),
    ('iam','get-role','NoSuchEntity','private-canary','aws-resource-missing'),
    ('iam','get-role','NoSuchEntityException','private-canary','aws-resource-missing'),
    ('ec2','describe-security-groups','InvalidGroup.NotFound','private-canary','aws-resource-missing'),
    ('ec2','delete-security-group','InvalidGroup.NotFound','private-canary','aws-command-failed'),
    ('iam','delete-role','NoSuchEntity','private-canary','aws-command-failed'),
    ('ec2','describe-security-groups','Unknown.NotFound','private-canary','aws-command-failed'),
    ('ec2','describe-security-groups','InvalidGroup..NotFound','private-canary','aws-command-failed'),
    ('ec2','describe-security-groups','UnauthorizedOperation','private-canary not found','aws-access-denied'),
    ('iam','get-role','AccessDenied','private-canary not found','aws-access-denied'),
    ('sts','get-caller-identity','ExpiredToken','private-canary not found','aws-credentials-expired'),
    ('cloudformation','execute-change-set','ExpiredTokenException','private-canary','aws-credentials-expired'),
    ('sts','get-caller-identity','InvalidClientTokenId','expired private-canary','aws-access-denied'),
    ('sts','get-caller-identity','UnknownFailure','ExpiredToken private-canary','aws-command-failed'),
    ('budgets','describe-budget','NotFoundException','private-canary','aws-resource-missing'),
    ('logs','get-log-events','ResourceNotFoundException','private-canary','aws-resource-missing'),
    ('cloudformation','describe-stacks','AccessDenied','Stack with id own-fixture does not exist','aws-access-denied'),
    ('cloudformation','describe-stacks','ValidationError','private-canary not found','aws-parameter-invalid'),
    ('cloudformation','describe-stacks','ValidationError','Stack with id own-fixture does not exist extra-canary','aws-parameter-invalid'),
    ('cloudformation','describe-stacks','ValidationError','Stack with id own-fixture does not exist\nprivate-canary','aws-parameter-invalid'),
    ('cloudformation','describe-stacks','UnknownFailure','Stack with id own-fixture does not exist','aws-command-failed'),
    ('ecs','describe-tasks','ValidationError','Stack with id own-fixture does not exist','aws-parameter-invalid'),
    ('logs','delete-log-group','ResourceNotFoundException','private-canary','aws-command-failed'),
   ]:
    with self.subTest(decoration=decoration,service=service,operation=operation,code=code,reason=reason):
     error=f'An error occurred ({code}) when calling the Fixture operation{decoration}: {reason}'
     observed=response.classify_error(service,operation,error)
     self.assertEqual(observed,expected);self.assertNotIn('canary',observed)
  for decoration in (' (reached max retries: -1)',' (reached max retries: private-canary)',' (reached max retries: 0) extra'):
   error=f'An error occurred (ValidationError) when calling the DescribeStacks operation{decoration}: Stack with id own-fixture does not exist'
   self.assertEqual(response.classify_error('cloudformation','describe-stacks',error),'aws-command-failed')
 def test_log_absence_is_operation_specific(self):
  response=load(ROOT/'scripts/04.deploy/shared/provider-adapters/aws/response.py')
  missing='An error occurred (ResourceNotFoundException) when calling the Fixture operation: private-canary'
  for operation in ['filter-log-events','get-log-events']:
   self.assertEqual(response.classify_error('logs',operation,missing),'aws-resource-missing')
   self.assertEqual(response.classify_error('logs',operation,'not found private-canary'),'aws-command-failed')
  self.assertEqual(response.classify_error('logs','delete-log-group',missing),'aws-command-failed')
  self.assertEqual(response.classify_error('ecs','describe-tasks',missing),'aws-command-failed')
 def test_budget_lost_response_resumes_exact_operation(self):
  with tempfile.TemporaryDirectory(prefix='budget-recovery-') as directory:
   root=Path(directory);fixture_root(root)
   relative='scripts/04.deploy/lifecycle/50-deploy/targets/kanbien-core-platform/foundation/provision-target-budget/script.py';controller=copy(root,relative)
   copy(root,'infra/04.deploy/03.product/targets/kanbien-core-platform/30-provider-realization/aws/cloudformation/foundation.yml')
   for dependency in ('scripts/04.deploy/lifecycle/00-target-alignment/provider-adapters/aws/preparation-inputs.py',
                      'scripts/04.deploy/lifecycle/00-target-alignment/declaration-coverage/script.py',
                      'scripts/04.deploy/shared/provider-adapters/aws/cloudformation-template.py',
                      'scripts/04.deploy/shared/provider-adapters/aws/foundation-checks.py',
                      'scripts/04.deploy/shared/postgresql-version.py',
                      'infra/04.deploy/03.product/targets/kanbien-core-platform/10-foundation/budget-control.yml'):
    copy(root,dependency)
   tag=root/'scripts/04.deploy/lifecycle/00-target-alignment/validate-provider-condition-evidence/script.sh';tag.parent.mkdir(parents=True);tag.write_text('exit 0\n')
   aws=root/'aws';aws.write_text(BUDGET_FAKE);aws.chmod(0o755);state=root/'provider.json';state.write_text('{"calls":[]}')
   env={**os.environ,'PATH':str(root)+os.pathsep+os.environ['PATH'],'FIXTURE_STATE':str(state),'KANBIEN_CORE_PLATFORM_COST_ALERT_EMAIL':'fixture@example.invalid','PYTHONDONTWRITEBYTECODE':'1'}
   def run(*args):
    result=subprocess.run([sys.executable,'-B',str(controller),*args,'--json'],cwd=root,env=env,capture_output=True,text=True,timeout=20);return result,json.loads(result.stdout)
   result,report=run('--mode','create');self.assertEqual(report['verdict'],'uncertain');name=report['change_set']
   result,report=run('--mode','create');self.assertEqual(report['verdict'],'pending');self.assertEqual(report['change_set'],name)
   result,report=run('--mode','reconcile','--change-set',name);self.assertEqual(report['verdict'],'pending')
   value=json.loads(state.read_text());value['change']['Status']='CREATE_COMPLETE';value['change']['ExecutionStatus']='AVAILABLE';state.write_text(json.dumps(value))
   result,report=run('--mode','execute','--change-set',name);self.assertEqual(report['verdict'],'uncertain')
   result,report=run('--mode','reconcile','--change-set',name);self.assertEqual(report['verdict'],'executed-and-verified');self.assertEqual(result.returncode,0)
   result,report=run('--mode','execute','--change-set',name);self.assertEqual(report['verdict'],'executed-and-verified')
   calls=json.loads(state.read_text())['calls'];self.assertEqual(calls.count('create-change-set'),1);self.assertEqual(calls.count('execute-change-set'),1)
   value=json.loads(state.read_text());value['stack']='UPDATE_ROLLBACK_COMPLETE';state.write_text(json.dumps(value))
   result,report=run('--mode','reconcile','--change-set',name);self.assertEqual(report['verdict'],'failed')
   value=json.loads(state.read_text());value['change']=None;state.write_text(json.dumps(value))
   result,report=run('--mode','reconcile','--change-set',name);self.assertEqual(report['verdict'],'uncertain')

if __name__=='__main__':unittest.main()
