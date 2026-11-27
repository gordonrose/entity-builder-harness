import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {prepareWorkspaceRuntime} from '../../../../../../scripts/repo/workspace-build/runtime-packages.mjs';
const compiledRoot=resolve('.cache/platform-adapter-aws-persistence-postgresql-integration');
prepareWorkspaceRuntime({repository:process.cwd(),compiledRoot,selection:{roots:['@kanbien/platform-adapter-aws-persistence-postgresql'],includeRootDevDependencies:true}});
const {createPostgreSqlFixture}=createRequire(resolve(compiledRoot,'fixture.cjs'))('@kanbien/platform-testing/postgresql-fixture');
let fixture;
try{fixture=createPostgreSqlFixture({allowImagePull:true});console.log('PostgreSQL disposable fixture is ready for semantic assertions.');const result=spawnSync(process.execPath,['platform/adapters/aws/persistence/postgresql/tests/run-local-integration-tests.mjs'],{cwd:process.cwd(),stdio:'inherit',env:fixture.environment,timeout:20000});if(result.status!==0)throw new Error('fixture-test-failed');console.log('PostgreSQL disposable integration proof passed.');}
catch(cause){const categories=new Set(['container-start-failed','container-cleanup-failed','container-port-unavailable','container-port-invalid','container-readiness-failed','local-engine-unavailable','local-engine-initialization-failed','local-engine-port-collision','local-engine-loopback-bind-rejected','local-engine-executable-failure','local-engine-start-failed','local-engine-cleanup-failed','fixture-test-failed']);const category=cause&&typeof cause==='object'&&'category'in cause?cause.category:cause instanceof Error?cause.message:undefined;console.error('PostgreSQL disposable integration proof failed: '+(categories.has(category)?category:'fixture-boundary-failed')+'.');process.exitCode=1;}
finally{try{fixture?.close();}catch{console.error('PostgreSQL disposable fixture cleanup failed.');process.exitCode=1;}}
