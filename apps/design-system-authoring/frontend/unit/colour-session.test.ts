import test from 'node:test';
import assert from 'node:assert/strict';
import {colourSessionKey,validateSessionColours,saveSessionColours,loadSessionColours,sessionColourDefinition,selectedSessionDesign,selectSessionDesign,type SessionStorage} from '../src/colour-session';
import {colourRoles} from '@kanbien/design-system/colour';
import {composerGroups} from '../src/colour/composer-groups';
const input={schema:'kanbien.preview-colours/v1',productId:'design-system-catalogue',designId:'test-design',primary:'#EB7E00',secondary:'#D4EAFF',accent:'#002E51',theme:'light',treatments:{light:{'surface.section':'pale'},dark:{},desert:{}}};
function memory(){const data=new Map<string,string>();return {data,getItem:(key:string)=>data.get(key)??null,setItem:(key:string,value:string)=>{data.set(key,value);}};}
test('imported preset saves are separate from product saves, other presets and reset revisions',()=>{
 const storage=memory(),product=saveSessionColours(storage,input,input.productId,input.designId);
 const saved=saveSessionColours(storage,{...input,theme:'dark'},input.productId,input.designId,'preset-example:1');
 assert.deepEqual(loadSessionColours(storage,input.productId,input.designId).value,product);
 assert.deepEqual(loadSessionColours(storage,input.productId,input.designId,'preset-example:1').value,saved);
 assert.equal(loadSessionColours(storage,input.productId,input.designId,'preset-example:2').value,null);
 assert.equal(loadSessionColours(storage,input.productId,input.designId,'preset-other:1').value,null);
});
test('session saves round-trip all treatments and stay product/design scoped',()=>{
 const storage=memory(),saved=saveSessionColours(storage,input,input.productId,input.designId);
 assert.deepEqual(loadSessionColours(storage,input.productId,input.designId).value,saved);
 assert.equal(loadSessionColours(storage,'other',input.designId).value,null);
 assert.equal(loadSessionColours(storage,input.productId,'other').value,null);
 const definition=sessionColourDefinition(saved);
 assert.equal(definition.colourway.themes.light['banner.background'],'#EB7E00');
 assert.equal(sessionColourDefinition(saved,'#224466').colourway.themes.light['banner.background'],'#224466');
 assert.equal(loadSessionColours(storage,input.productId,input.designId).value?.primary,'#EB7E00');
 assert.equal(Object.keys(definition.colourway.themes).length,3);
});
test('tone adjustments retain their base recipe and per-theme steps across save/reset data',()=>{
 const storage=memory(),tone={kind:'tone',base:'default',steps:1};
 const raw={...input,treatments:{light:{'accent.background':tone},dark:{'accent.background':{kind:'tone',base:'shade',steps:-1}},desert:{}}};
 const saved=saveSessionColours(storage,raw,input.productId,input.designId),definition=sessionColourDefinition(saved);
 assert.deepEqual(loadSessionColours(storage,input.productId,input.designId).value,saved);
 assert.deepEqual(saved.treatments.light['accent.background'],tone);assert.ok(Object.isFrozen(saved.treatments.light['accent.background']));
 tone.steps=2;assert.equal((saved.treatments.light['accent.background'] as {steps:number}).steps,1);
 assert.notEqual(definition.colourway.themes.light['accent.background'],'#002E51');
 const previous=storage.getItem(colourSessionKey(input.productId,input.designId));
 assert.throws(()=>saveSessionColours(storage,{...raw,treatments:{...raw.treatments,light:{'accent.background':{kind:'tone',base:'default',steps:100}}}},input.productId,input.designId));
 assert.equal(storage.getItem(colourSessionKey(input.productId,input.designId)),previous);
});
test('malformed, foreign, unknown-field and oversized storage falls back visibly',()=>{
 for(const raw of ['{',JSON.stringify({...input,productId:'foreign'}),JSON.stringify({...input,extra:true}),JSON.stringify({...input,primary:'#xxx'}),JSON.stringify({...input,theme:'unknown'}),JSON.stringify({...input,treatments:{light:{'surface.page':'bogus'},dark:{},desert:{}}}),JSON.stringify({...input,treatments:{light:{},dark:{}}}),' '.repeat(8193)]){
  const storage=memory();storage.setItem(colourSessionKey(input.productId,input.designId),raw);
  const loaded=loadSessionColours(storage,input.productId,input.designId);assert.equal(loaded.value,null);assert.ok(loaded.notice);
 }
 assert.throws(()=>validateSessionColours(input,input.productId,'foreign'));
});
test('failed saves do not replace the baseline or pretend to succeed',()=>{
 const storage=memory();saveSessionColours(storage,input,input.productId,input.designId);
 const original=storage.getItem(colourSessionKey(input.productId,input.designId));
 assert.throws(()=>saveSessionColours(storage,{...input,accent:'bad'},input.productId,input.designId));
 assert.equal(storage.getItem(colourSessionKey(input.productId,input.designId)),original);
 const blocked:SessionStorage={getItem:storage.getItem,setItem:()=>{throw new Error('quota');}};
 assert.throws(()=>saveSessionColours(blocked,input,input.productId,input.designId),/could not save/);
 assert.equal(storage.getItem(colourSessionKey(input.productId,input.designId)),original);
 assert.throws(()=>saveSessionColours(null,input,input.productId,input.designId),/Nothing was saved/);
 assert.ok(loadSessionColours(null,input.productId,input.designId).notice);
});
test('remembered selection is bounded by the product registry and storage failures are explicit',()=>{
 const storage=memory();assert.equal(selectSessionDesign(storage,'product','two'),true);
 assert.equal(selectedSessionDesign(storage,'product',['one','two'],'one'),'two');
 assert.equal(selectedSessionDesign(storage,'product',['one'],'one'),'one');
 assert.equal(selectedSessionDesign(storage,'other',['one','two'],'one'),'one');
 assert.equal(selectSessionDesign(null,'product','two'),false);
});
test('ordered colour groups cover every registered role once and retain source families',()=>{
 assert.deepEqual(composerGroups.map(g=>g.title),['Primary','Secondary','Accent','Neutral','Backgrounds','Surfaces','Statuses','Text']);
 const roles=composerGroups.flatMap(g=>g.roles);assert.equal(roles.length,28);assert.equal(new Set(roles).size,28);assert.deepEqual([...roles].sort(),[...colourRoles].sort());
 assert.deepEqual(composerGroups.slice(0,4).map(g=>g.anchor),['primary','secondary','accent','neutral']);
});
test('optional Neutral and additional role offsets survive session admission without changing old records',()=>{
 const storage=memory(),raw={...input,neutral:'#B8A692',treatments:{light:{'status.success.background':{kind:'tone',base:'default',steps:1}},dark:{},desert:{}}};
 const saved=saveSessionColours(storage,raw,input.productId,input.designId);
 assert.deepEqual(loadSessionColours(storage,input.productId,input.designId).value,saved);
 assert.equal(saved.neutral,'#B8A692');assert.notEqual(sessionColourDefinition(saved).colourway.themes.light['surface.page'],sessionColourDefinition(validateSessionColours(input,input.productId,input.designId)).colourway.themes.light['surface.page']);
 assert.equal(Object.hasOwn(validateSessionColours(input,input.productId,input.designId),'neutral'),false);
 const previous=storage.getItem(colourSessionKey(input.productId,input.designId));
 for(const neutral of [null,undefined,'bad',123])assert.throws(()=>saveSessionColours(storage,{...raw,neutral},input.productId,input.designId));
 assert.equal(storage.getItem(colourSessionKey(input.productId,input.designId)),previous);
});
