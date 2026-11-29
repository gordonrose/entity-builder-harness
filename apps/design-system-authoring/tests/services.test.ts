// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.proof.design-panel-services
//   version: 1
//   status: active
//   created_on: "2026-11-22"
//   updated_on: "2026-11-27"
//   layer: 03.product
//   domain: design-authoring
//   disciplines: [architecture, frontend]
//   kind: script
//   purpose: Prove the approved panel slice at its services boundary.
//   portability: {class: source-only, targets: []}
//   effects: [read-only, writes-files]
//   used_by:
//   - id: repo.check-selection.catalog
//     path: scripts/repo/check-selection/checks.yml
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadConfiguration,validateConfiguration,saveConfiguration,publishDesign,type DesignAuthoringDependencies} from '../src/index';
import {panelBaselineReference} from '@kanbien/design-system-contracts';
import {handleDesignAuthoring} from '../features/design-authoring/transport/http';
import {configurationFromRow} from '../features/design-authoring/persistence/relational/mapping';
import {relationalDesignAuthoringRepository,type DesignRelationalExecutor} from '../src/index';
import {saveConfigurationInput} from '../features/design-authoring/contract/schemas';
import {readFileSync} from 'node:fs';
import {loadDesignSystem,saveDesignSystem,publishDesignSystem} from '../src/index';
import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';

test('whole-system saves validate all families and use system identity, never an app target',async()=>{
 const settings=validateDesignSettings(JSON.parse(readFileSync('products/design-system-catalogue/design/design-one.settings.json','utf8'))),{deps,calls}=fixture();
 const systems={definitions:[{id:'design-one',label:'Design One',settings},{id:'design-two',label:'Design Two'}],repository:{async load(){calls.push('system-load');return null;},async save(input:import('../features/design-authoring/contract/design-system').SaveDesignSystem){calls.push('system-save');return {designSystemId:input.designSystemId,revision:input.expectedRevision+1,settings:input.settings};},async publish(){calls.push('system-publish');return null;},async readPublished(){return null;}}};
 const dependencies={...deps,designSystems:systems};
 const loaded=await loadDesignSystem('design-one',actor,dependencies);assert.ok(loaded.ok);assert.equal(loaded.value.settings?.name,settings.name);
 for(const patch of [{...settings,tokens:{...settings.tokens,'--unsafe':'SENSITIVE_CANARY'}},{...settings,surfaces:{...settings.surfaces,panel:{width:'bad'}}},{...settings,actions:{arbitrary:true}}]){const result=await saveDesignSystem('design-one',{expectedRevision:0,settings:patch},actor,dependencies);assert.ok(!result.ok);assert.equal(result.error.reason,'invalid');assert.doesNotMatch(JSON.stringify(result),/SENSITIVE_CANARY/);}
 assert.deepEqual(calls,['system-load']);
 const first=await saveDesignSystem('design-one',{expectedRevision:0,settings},actor,dependencies),second=await saveDesignSystem('design-two',{expectedRevision:0,settings},actor,dependencies);assert.ok(first.ok&&second.ok);assert.equal(first.value.designSystemId,'design-one');assert.equal(second.value.designSystemId,'design-two');
 const denied=await saveDesignSystem('design-one',{expectedRevision:1,settings},undefined,dependencies);assert.ok(!denied.ok);assert.equal(denied.error.reason,'forbidden');
 const stale=await publishDesignSystem('design-one',{expectedRevision:1},actor,dependencies);assert.ok(!stale.ok);assert.equal(stale.error.reason,'conflict');
 let writes=0;const failure=await saveDesignSystem('design-one',{expectedRevision:1,settings},actor,{...dependencies,designSystems:{...systems,repository:{...systems.repository,async save(){writes++;throw {private:'SENSITIVE_CANARY'};}}}});assert.ok(!failure.ok);assert.equal(failure.error.reason,'operation-failed');assert.equal(writes,1);assert.doesNotMatch(JSON.stringify(failure.error.diagnosticRecord),/SENSITIVE_CANARY/);
});

const actor={id:'author'},key={scope:'app.entity-smoke',designId:'design-one'};
const input={...key,expectedRevision:0,capabilityVersion:1,baseline:panelBaselineReference,settings:{width:'quarter'}};
test('whole-system access rejects missing actor, configuration, identity and operation authority before repository effects',async()=>{
 const settings=validateDesignSettings(JSON.parse(readFileSync('products/design-system-catalogue/design/design-one.settings.json','utf8')));
 for(const denial of ['actor','configuration','identity','operation']){
  const {deps,calls}=fixture();
  const repository={async load(){calls.push('system-load');return null;},async save(){calls.push('system-save');return null;},async publish(){calls.push('system-publish');return null;},async readPublished(){calls.push('system-read');return null;}};
  const denied={...deps,authorize:()=>denial!=='operation',...(denial==='configuration'?{}:{designSystems:{definitions:[{id:'design-one',label:'One'}],repository}})};
  const id=denial==='identity'?'unknown-system':'design-one',principal=denial==='actor'?undefined:actor;
  for(const result of [await loadDesignSystem(id,principal,denied),await saveDesignSystem(id,{expectedRevision:0,settings},principal,denied),await publishDesignSystem(id,{expectedRevision:1},principal,denied)]){
   assert.ok(!result.ok);assert.equal(result.error.reason,'forbidden');
  }
  assert.deepEqual(calls,[]);
 }
});
test('whole-system save and publication envelopes reject malformed inputs before repository effects',async()=>{
 const settings=validateDesignSettings(JSON.parse(readFileSync('products/design-system-catalogue/design/design-one.settings.json','utf8'))),{deps,calls}=fixture();
 const repository={async load(){calls.push('system-load');return null;},async save(){calls.push('system-save');return null;},async publish(){calls.push('system-publish');return null;},async readPublished(){return null;}};
 const dependencies={...deps,designSystems:{definitions:[{id:'design-one',label:'One'}],repository}};
 for(const raw of [null,[],{}, {expectedRevision:-1,settings}, {expectedRevision:1.5,settings}, {expectedRevision:Number.MAX_SAFE_INTEGER,settings}, {expectedRevision:0,settings,extra:'SENSITIVE_CANARY'}]){
  const result=await saveDesignSystem('design-one',raw,actor,dependencies);assert.ok(!result.ok);assert.equal(result.error.reason,'invalid');assert.doesNotMatch(JSON.stringify(result),/SENSITIVE_CANARY/);
 }
 for(const raw of [null,[],{}, {expectedRevision:0}, {expectedRevision:1.5}, {expectedRevision:1,extra:'SENSITIVE_CANARY'}]){
  const result=await publishDesignSystem('design-one',raw,actor,dependencies);assert.ok(!result.ok);assert.equal(result.error.reason,'invalid');assert.doesNotMatch(JSON.stringify(result),/SENSITIVE_CANARY/);
 }
 assert.deepEqual(calls,[]);
});
function fixture(){
 const calls:string[]=[];
 const deps:DesignAuthoringDependencies={clock:{now:()=>new Date('2026-11-22T16:00:00Z')},targetsFor:()=>[key.scope],authorize:()=>true,repository:{
  async load(){calls.push('load');return null;},async save(){calls.push('save');return null;},async publish(){calls.push('publish');return null;},async readPublished(){calls.push('readPublished');return null;},
 }};
 return {deps,calls};
}
test('invalid envelopes and panel settings are rejected before persistence',async()=>{
 for(const patch of [{scope:'invalid'},{designId:'../bad'},{expectedRevision:-1},{expectedRevision:1.5},{expectedRevision:Number.MAX_SAFE_INTEGER},{capabilityVersion:2},{baseline:{id:panelBaselineReference.id,version:2}},{settings:{width:'SENSITIVE_CANARY'}},{extra:true}]){
  const {deps,calls}=fixture(),result=await saveConfiguration({...input,...patch},actor,deps);
  assert.equal(result.ok,false);if(!result.ok){assert.equal(result.error.reason,'invalid');assert.equal(JSON.stringify(result.error.diagnosticRecord).includes('SENSITIVE_CANARY'),false);}assert.deepEqual(calls,[]);
 }
});
test('missing actor, target exclusion and operation denial each reject before database access',async()=>{
 for(const denial of ['actor','target','operation']){
  const {deps,calls}=fixture(),denied={...deps,...(denial==='target'?{targetsFor:()=>[]}:{}),...(denial==='operation'?{authorize:()=>false}:{})};
  const result=await saveConfiguration(input,denial==='actor'?undefined:actor,denied);
  assert.equal(result.ok,false);if(!result.ok)assert.equal(result.error.reason,'forbidden');assert.deepEqual(calls,[]);
 }
});
test('load of absent settings inherits, validation is side-effect free, and conflicts do not replay',async()=>{
 const {deps,calls}=fixture(),loaded=await loadConfiguration(key,actor,deps);
 assert.ok(loaded.ok);assert.equal(loaded.value.revision,0);assert.deepEqual(loaded.value.settings,{});
 const checked=validateConfiguration(input,actor,deps);assert.ok(checked.ok);assert.equal(checked.value.resolved.width,'quarter');assert.deepEqual(calls,['load']);
 const missing=await publishDesign({...key,expectedRevision:0},actor,deps);assert.ok(!missing.ok);assert.equal(missing.error.reason,'missing');assert.deepEqual(calls,['load']);
 const stale=await saveConfiguration(input,actor,deps);assert.ok(!stale.ok);assert.equal(stale.error.reason,'conflict');assert.deepEqual(calls,['load','save']);
 const unpublished=await publishDesign({...key,expectedRevision:1},actor,deps);assert.ok(!unpublished.ok);assert.equal(unpublished.error.reason,'conflict');assert.deepEqual(calls,['load','save','publish']);
});
test('storage failure retains its original cause internally, reports uncertainty and never retries or discloses it',async()=>{
 const {deps,calls}=fixture(),cause={private:'SENSITIVE_CANARY'};
 const failed={...deps,repository:{...deps.repository,async save(){calls.push('save');throw cause;}}};
 const result=await saveConfiguration(input,actor,failed);assert.ok(!result.ok);assert.equal(result.error.cause,cause);assert.equal(result.error.reason,'operation-failed');
 assert.match(JSON.stringify(result.error.diagnosticRecord),/outcome-uncertain/);assert.doesNotMatch(JSON.stringify(result.error.diagnosticRecord),/SENSITIVE_CANARY/);assert.deepEqual(calls,['save']);
 const response=await handleDesignAuthoring('save',{body:input,params:{}} as never,{principal:{id:actor.id}} as never,failed);
 assert.equal(response.status,503);assert.doesNotMatch(JSON.stringify(response),/SENSITIVE_CANARY/);assert.deepEqual(calls,['save','save']);
});
test('corrupt stored identity, revision, baseline and panel values cannot become a saved configuration',()=>{
 const row={scope:key.scope,design_id:key.designId,revision:'1',capability_version:1,baseline:panelBaselineReference,settings:{width:'quarter'}};
 assert.equal(configurationFromRow(row,key).revision,1);
 for(const patch of [{scope:'catalogue'},{design_id:'other'},{revision:'-1'},{revision:'not-a-number'},{capability_version:2},{baseline:{id:'other',version:1}},{settings:{css:'SENSITIVE_CANARY'}}]){
  assert.throws(()=>configurationFromRow({...row,...patch},key),cause=>{assert.equal((cause as {reason:string}).reason,'stored-invalid');assert.doesNotMatch(JSON.stringify(cause),/SENSITIVE_CANARY/);return true;});
 }
});
test('repository rejects duplicate reads, inconsistent revisions, missing history insertion and mismatched publications',async()=>{
 const row={scope:key.scope,design_id:key.designId,revision:'1',capability_version:1,baseline:panelBaselineReference,settings:{width:'quarter'}};
 const make=(results:{rows:Readonly<Record<string,unknown>>[];rowCount:number}[])=>{
  let calls=0;const executor:DesignRelationalExecutor={async execute(){calls++;assert.ok(results.length,'no query replay');return results.shift()!;},async transaction(operation){return operation(executor);}};
  return {repository:relationalDesignAuthoringRepository(executor),calls:()=>calls};
 };
 const rejected=(cause:unknown)=>{assert.equal((cause as {reason:string}).reason,'stored-invalid');return true;};
 const duplicate=make([{rows:[row,row],rowCount:2}]);await assert.rejects(()=>duplicate.repository.load(key),rejected);assert.equal(duplicate.calls(),1);
 const wrongRevision=make([{rows:[{...row,revision:'2'}],rowCount:1}]);await assert.rejects(()=>wrongRevision.repository.save(saveConfigurationInput(input),actor.id,'2026-11-22T16:00:00Z'),rejected);assert.equal(wrongRevision.calls(),1);
 const history=make([{rows:[row],rowCount:1},{rows:[],rowCount:0}]);await assert.rejects(()=>history.repository.save(saveConfigurationInput(input),actor.id,'2026-11-22T16:00:00Z'),rejected);assert.equal(history.calls(),2);
 const foreign={schema:'kanbien.published-design/v1',...key,version:2,capability:'surface.side-panel',capabilityVersion:1,baseline:panelBaselineReference,settings:row.settings};
 const publication=make([{rows:[row],rowCount:1},{rows:[],rowCount:0},{rows:[{document:foreign}],rowCount:1}]);
 await assert.rejects(()=>publication.repository.publish({...key,expectedRevision:1},actor.id,'2026-11-22T16:00:00Z'),rejected);assert.equal(publication.calls(),3);
});
