// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.proof.design-panel-node
//   version: 1
//   status: active
//   created_on: "2026-11-22"
//   updated_on: "2026-11-27"
//   layer: 03.product
//   domain: design-authoring
//   disciplines: [architecture, frontend]
//   kind: script
//   purpose: Prove the approved panel slice at its node boundary.
//   portability: {class: source-only, targets: []}
//   effects: [read-only, writes-files]
//   used_by:
//   - id: repo.check-selection.catalog
//     path: scripts/repo/check-selection/checks.yml
import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {prepareWorkspaceRuntime} from '../../../scripts/repo/workspace-build/runtime-packages.mjs';

test('strict emitted Node app executes the shared validator without renderer/browser dependencies',()=>{
 const compiledRoot=resolve('.cache/design-authoring-node-proof');
 const inputs=prepareWorkspaceRuntime({repository:process.cwd(),compiledRoot,selection:{roots:['@kanbien/app-design-system-authoring']}});
 assert.deepEqual([...inputs.packageNames].sort(),['@kanbien/app-design-system-authoring','@kanbien/core','@kanbien/design-system-contracts','@kanbien/platform-contracts','@kanbien/platform-designs']);
 const require=createRequire(resolve(compiledRoot,'proof.cjs'));
 const {validateConfiguration,designAuthoringDiagnosticCatalog}=require('@kanbien/app-design-system-authoring');
 const {platformDesignDiagnosticCatalog}=require('@kanbien/platform-designs');
 for(const [name,catalog,count]of [['@kanbien/app-design-system-authoring',designAuthoringDiagnosticCatalog,6],['@kanbien/platform-designs',platformDesignDiagnosticCatalog,4]]){
  const asset=require(name+'/diagnostics.v1.json');assert.deepEqual(asset.catalog,catalog);assert.equal(asset.catalog.definitions.length,count);
  assert.equal(new Set(asset.catalog.definitions.map(definition=>definition.code)).size,count);
 }
 const {panelBaselineReference}=require('@kanbien/design-system-contracts');
 const deps={targetsFor:()=>['catalogue'],authorize:()=>true};
 const input={scope:'catalogue',designId:'design-one',expectedRevision:0,capabilityVersion:1,baseline:panelBaselineReference,settings:{width:'quarter'}};
 const valid=validateConfiguration(input,{id:'author'},deps);assert.ok(valid.ok);assert.equal(valid.value.resolved.width,'quarter');
 const invalid=validateConfiguration({...input,settings:{width:'SENSITIVE_CANARY'}},{id:'author'},deps);
 assert.ok(!invalid.ok);assert.deepEqual(invalid.error.issues[0].path,['width']);assert.doesNotMatch(JSON.stringify(invalid),/SENSITIVE_CANARY/);
});

test('actual emitted callers preserve business failures when diagnostic construction fails',async()=>{
 const compiledRoot=resolve('.cache/design-authoring-node-proof'),require=createRequire(resolve(compiledRoot,'proof.cjs'));
 const {validateConfiguration}=require('@kanbien/app-design-system-authoring');
 const {loadPublishedDesign}=require('@kanbien/platform-designs');
 const {panelBaselineReference}=require('@kanbien/design-system-contracts');
 require('@kanbien/core/diagnostics').diagnosticProcessingDefinition();
 const source=require(resolve(compiledRoot,'packages/core/src/diagnostics/record.js')),original=source.createDiagnosticRecord;
 const input={scope:'catalogue',designId:'design-one',expectedRevision:0,capabilityVersion:1,baseline:panelBaselineReference,settings:{width:'bad'}};
 const deps={targetsFor:()=>['catalogue'],authorize:()=>true};
 try{
  for(const builder of [()=>{throw Error('SENSITIVE_CANARY');},()=>undefined,()=>({ok:false,error:{private:'SENSITIVE_CANARY'}}),()=>({ok:true,value:{private:'SENSITIVE_CANARY'}})]){
   source.createDiagnosticRecord=builder;
   const invalid=validateConfiguration(input,{id:'author'},deps);assert.ok(!invalid.ok);assert.equal(invalid.error.code,'DESIGN_AUTHORING_INVALID');
   assert.equal(invalid.error.diagnosticRecord.code,'core.diagnostics.processing-failed');assert.doesNotMatch(JSON.stringify(invalid),/SENSITIVE_CANARY/);
   let reads=0;const missing=await loadPublishedDesign({scope:'catalogue',designId:'design-one',version:1},{async read(){reads++;return null;}});
   assert.ok(!missing.ok);assert.equal(missing.error.code,'PUBLISHED_DESIGN_MISSING');assert.equal(reads,1);
   assert.equal(missing.error.diagnosticRecord.code,'core.diagnostics.processing-failed');assert.doesNotMatch(JSON.stringify(missing),/SENSITIVE_CANARY/);
  }
 }finally{source.createDiagnosticRecord=original;}
});
