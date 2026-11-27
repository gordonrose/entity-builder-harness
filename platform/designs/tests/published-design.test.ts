import test from 'node:test';import assert from 'node:assert/strict';
import {loadPublishedDesign,loadPublishedDesignSystem} from '../src/index';
import {panelBaselineReference} from '@kanbien/design-system-contracts';
import {readFileSync} from 'node:fs';
import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
const selection={scope:'app.entity-smoke',designId:'design-one',version:1};
test('an invalid app declaration is rejected before any source read',async()=>{
 let reads=0;const result=await loadPublishedDesign({...selection,version:0},{async read(){reads++;return null;}});
 assert.ok(!result.ok);assert.equal(result.error.code,'PUBLISHED_DESIGN_SELECTION_INVALID');assert.equal(reads,0);
 assert.match(JSON.stringify(result.error.diagnosticRecord),/selection-invalid/);
});
test('published source failures, missing versions and incompatible contents never apply a fallback',async()=>{
 for(const [read,code]of [[async()=>null,'PUBLISHED_DESIGN_MISSING'],[async()=>{throw Error('SENSITIVE_CANARY');},'PUBLISHED_DESIGN_SOURCE_FAILED'],[async()=>({}), 'PUBLISHED_DESIGN_INCOMPATIBLE']] as const){const result=await loadPublishedDesign(selection,{read});assert.equal(result.ok,false);if(!result.ok)assert.equal(result.error.code,code);assert.equal(JSON.stringify(result).includes('SENSITIVE_CANARY'),false);}
});
test('source identity and version must equal the app declaration',async()=>{
 const document={schema:'kanbien.published-design/v1',...selection,capability:'surface.side-panel',capabilityVersion:1,baseline:panelBaselineReference,settings:{width:'quarter'}};
 const valid=await loadPublishedDesign(selection,{read:async()=>document});assert.equal(valid.ok,true);if(valid.ok)assert.equal(valid.value.panel.width,'quarter');
 for(const patch of [{scope:'catalogue'},{designId:'other'},{version:2}]){const result=await loadPublishedDesign(selection,{read:async()=>({...document,...patch})});assert.equal(result.ok,false);}
});
test('whole-system selection rejects each invalid field before reading a source',async()=>{
 const selected={designSystemId:'design-one',version:1};
 for(const raw of [null,{}, {...selected,designSystemId:'../SENSITIVE_CANARY'}, {...selected,version:0}, {...selected,version:1.5}, {...selected,extra:true}]){
  let reads=0;
  const result=await loadPublishedDesignSystem(raw as typeof selected,async()=>{reads++;return null;});
  assert.ok(!result.ok);assert.equal(result.error.code,'PUBLISHED_DESIGN_SELECTION_INVALID');assert.equal(reads,0);
  assert.match(JSON.stringify(result.error.diagnosticRecord),/selection-invalid/);
  assert.doesNotMatch(JSON.stringify(result),/SENSITIVE_CANARY/);
 }
});
test('whole-system reads preserve missing, source failure and incompatible outcomes without replay or fallback',async()=>{
 const selected={designSystemId:'design-one',version:1};
 for(const [source,code] of [
  [async()=>null,'PUBLISHED_DESIGN_MISSING'],
  [async()=>{throw Error('SENSITIVE_CANARY');},'PUBLISHED_DESIGN_SOURCE_FAILED'],
  [async()=>({private:'SENSITIVE_CANARY'}),'PUBLISHED_DESIGN_INCOMPATIBLE'],
 ] as const){
  let reads=0;const result=await loadPublishedDesignSystem(selected,async input=>{assert.deepEqual(input,selected);reads++;return source();});
  assert.ok(!result.ok);assert.equal(result.error.code,code);assert.equal(reads,1);
  assert.doesNotMatch(JSON.stringify(result),/SENSITIVE_CANARY/);
 }
});
test('whole-system publication must match the requested identity and version and contain a usable colour foundation',async()=>{
 const selected={designSystemId:'design-one',version:1};
 const settings=validateDesignSettings(JSON.parse(readFileSync('products/design-system-catalogue/design/design-one.settings.json','utf8')));
 const document={schema:'kanbien.published-design-system/v1',...selected,settings};
 const valid=await loadPublishedDesignSystem(selected,async()=>document);assert.ok(valid.ok);assert.deepEqual(valid.value.settings,settings);
 for(const patch of [{designSystemId:'other'}, {version:2}, {settings:{...settings,colours:null}}]){
  const result=await loadPublishedDesignSystem(selected,async()=>({...document,...patch}));
  assert.ok(!result.ok);assert.equal(result.error.code,'PUBLISHED_DESIGN_INCOMPATIBLE');
 }
});
