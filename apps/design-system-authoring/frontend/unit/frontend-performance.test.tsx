import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {defaultFieldPolicy} from '@kanbien/design-system';
import {invalidPerformanceRecord,type FrontendPerformanceSource,type PerformanceContext,type PerformanceResult} from '@kanbien/platform-contracts/frontend-performance';
import type {BrowserPerformanceRecorder} from '@kanbien/platform-frontend-browser/observability';
import {createCatalogueCoordinator,createSelectionInputCapture,initialCataloguePage,normalizeCatalogueInputTime,serializeCatalogueSettings} from '../src/inspection/catalogue-performance';
import {catalogueInputTime,scheduleCatalogueDrawing} from '../src/inspection/FrontendPerformance';
import {applyTextFieldSelection} from '../src/inspection/TextFieldSettings';
import {textFieldDeclarations,textFieldDeclarationOptions} from '../src/inspection/text-field-declarations';

const source:FrontendPerformanceSource={schema:'kanbien.frontend-performance-source/v1',appId:'design-system-authoring',sourceId:'a'.repeat(64),measurementVersion:'frontend-performance-v1',mode:'development'};
const context=(name:string)=>({designId:name,revision:1,theme:'light',settings:{name},fields:defaultFieldPolicy,scenarioId:'forms'});
async function drain(){for(let i=0;i<16;i++)await Promise.resolve();}

test('different page visits cannot reuse a context identity for different settings',async()=>{
 const a=fixture(),b=fixture();a.coordinator.setContext(context('one'));b.coordinator.setContext(context('two'));await drain();
 assert.notEqual(a.contexts[0]!.id,b.contexts[0]!.id);
 const c=fixture();c.coordinator.setContext(context('one'));await drain();assert.equal(a.contexts[0]!.id,c.contexts[0]!.id);
});
function fixture(sourceResult:Promise<PerformanceResult<FrontendPerformanceSource>>=Promise.resolve({ok:true,value:source}),options:{initialPath?:string;afterDraw?:Parameters<typeof createCatalogueCoordinator>[0]['afterDraw']}={}){
 let now=100,disposed=0;
 const contexts:PerformanceContext[]=[],starts:{operation:string;startedAt:number;contextId:string;outcomes:unknown[]}[]=[];
 const drawing=new Set<(time:number|null)=>void>();
 const recorder:BrowserPerformanceRecorder={
  registerContext(value){contexts.push(value);return {ok:true,value};},
  start(operation,options){const entry={operation,...options,outcomes:[] as unknown[]};starts.push(entry);return {ok:true,value:{complete:end=>entry.outcomes.push(end),fail:()=>entry.outcomes.push('failed'),cancel:()=>entry.outcomes.push('cancelled')}};},
  recordVital:()=>({ok:true,value:undefined}),flush:async()=>{},dispose(){disposed++;},
 };
 const coordinator=createCatalogueCoordinator({recorder:{ok:true,value:recorder},source:sourceResult,environmentId:'fixture',navigation:'first-visit',initialPage:initialCataloguePage(options.initialPath??'/forms'),now:()=>now,
  hash:async value=>createHash('sha256').update(value).digest('hex'),afterDraw:options.afterDraw??(callback=>{drawing.add(callback);return()=>drawing.delete(callback);})});
 return {coordinator,contexts,starts,recorder,drawing,get disposed(){return disposed;},setTime:(time:number)=>{now=time;},draw(time:number|null){if(time!==null)now=time;for(const callback of [...drawing]){drawing.delete(callback);callback(time);}}};
}
function detailField(f:ReturnType<typeof fixture>,field:'phase'|'condition'):unknown{
 const detail=f.coordinator.getLastError()?.diagnosticRecord.detail;
 assert.ok(detail!==null&&typeof detail==='object'&&!Array.isArray(detail));
 return Object.getOwnPropertyDescriptor(detail,field)?.value;
}

test('metadata delay preserves original input, drawing completion and starting settings context',async()=>{
 let resolve!:(result:PerformanceResult<FrontendPerformanceSource>)=>void;
 const f=fixture(new Promise(done=>{resolve=done;}));
 f.coordinator.setContext(context('one'));
 f.coordinator.start('field.selection.change',10,'expected-policy');
 f.coordinator.commit('field.selection.change','stale-policy');
 assert.equal(f.drawing.size,0);
 f.coordinator.commit('field.selection.change','expected-policy');
 f.draw(150);
 f.coordinator.setContext(context('two'));
 assert.equal(f.starts.length,0);
 f.setTime(900);resolve({ok:true,value:source});await drain();
 assert.equal(f.starts.length,1);
 assert.equal(f.starts[0]!.startedAt,10);
 assert.deepEqual(f.starts[0]!.outcomes,[{completedAt:150}]);
 const observed=f.contexts.find(value=>value.id===f.starts[0]!.contextId)!;
 assert.equal(observed.settingsHash,createHash('sha256').update(serializeCatalogueSettings(context('one'))).digest('hex'));
 assert.equal(observed.sourceId,source.sourceId);
 f.coordinator.commit('field.selection.change','expected-policy');f.draw(1000);
 assert.equal(f.starts[0]!.outcomes.length,1);
 assert.equal(f.coordinator.vitalContext()?.eligibleForComparison,false);
});

test('superseded requests cancel once; stale commits and callbacks cannot finish their replacements',async()=>{
 const f=fixture();f.coordinator.setContext(context('one'));await drain();
 f.coordinator.start('settings.open',10,'first');f.coordinator.commit('settings.open','first');
 f.coordinator.start('settings.open',20,'second');await drain();
 assert.deepEqual(f.starts[0]!.outcomes,['cancelled']);assert.equal(f.drawing.size,0);
 f.coordinator.commit('settings.open','first');assert.equal(f.drawing.size,0);
 f.coordinator.commit('settings.open','second');f.coordinator.commit('settings.open','second');
 assert.equal(f.drawing.size,1);f.draw(160);
 assert.deepEqual(f.starts[1]!.outcomes,[{completedAt:160}]);
 f.coordinator.start('design.switch',30,'two');await drain();f.coordinator.fail('design.switch');
 assert.deepEqual(f.starts[2]!.outcomes,['failed']);
 f.coordinator.start('design.switch',40,'three');await drain();f.coordinator.dispose();f.coordinator.dispose();
 assert.deepEqual(f.starts[3]!.outcomes,['cancelled']);assert.equal(f.disposed,1);
});

test('missing drawing evidence cancels instead of fabricating a successful duration',async()=>{
 const f=fixture();f.coordinator.setContext(context('one'));await drain();
 f.coordinator.start('page.ready',0);f.coordinator.commit('page.ready');await drain();f.draw(null);
 assert.deepEqual(f.starts[0]!.outcomes,['cancelled']);
 assert.equal(detailField(f,'phase'),'clock');
});

test('a loading design cannot borrow the previous design context while its switch retains that context',async()=>{
 const f=fixture();f.coordinator.setContext(context('one'));await drain();
 f.coordinator.start('design.switch',10,'two');f.coordinator.clearContext();
 f.coordinator.start('field.selection.change',20,'edit-while-loading');await drain();
 assert.equal(f.starts.length,1);assert.equal(f.starts[0]!.operation,'design.switch');
 assert.equal(detailField(f,'phase'),'context-selection');
 assert.equal(f.coordinator.vitalContext(),undefined);
 f.coordinator.setContext(context('two'));f.coordinator.commit('design.switch','two');f.draw(190);await drain();
 assert.deepEqual(f.starts[0]!.outcomes,[{completedAt:190}]);
 assert.equal(f.coordinator.vitalContext()?.eligibleForComparison,false);
});

test('initial route prevents later Forms mounting from counting prior page dwell as page readiness',async()=>{
 const f=fixture(undefined,{initialPath:'/'});f.coordinator.setContext(context('one'));await drain();f.setTime(60000);
 f.coordinator.start('page.ready',0);f.coordinator.commit('page.ready');f.draw(60100);await drain();
 assert.equal(f.starts.length,0);assert.equal(detailField(f,'condition'),'unsupported');
 f.coordinator.start('settings.open',60000,'forms');f.coordinator.commit('settings.open','forms');f.draw(60200);await drain();
 assert.equal(f.starts.length,1);assert.equal(f.starts[0]!.operation,'settings.open');
});

test('excluding a frame surface cancels outstanding actions and prevents new timings or vital attribution',async()=>{
 const f=fixture();f.coordinator.setContext(context('one'));await drain();
 f.coordinator.start('field.selection.change',10,'policy');f.coordinator.commit('field.selection.change','policy');await drain();
 f.coordinator.clearContext(true);f.draw(150);
 assert.deepEqual(f.starts[0]!.outcomes,['cancelled']);assert.equal(f.coordinator.vitalContext(),undefined);
 f.coordinator.start('settings.open',20,'frame');f.coordinator.commit('settings.open','frame');await drain();
 assert.equal(f.starts.length,1);assert.equal(detailField(f,'phase'),'context-selection');
});

test('scheduler and cancellation failures cannot suppress or repeat the actual field action',async()=>{
 const f=fixture(undefined,{afterDraw:()=>{throw Error('scheduler-private-canary');}});f.coordinator.setContext(context('one'));await drain();
 f.coordinator.start('settings.open',10,'one');await drain();assert.doesNotThrow(()=>f.coordinator.commit('settings.open','one'));
 assert.deepEqual(f.starts[0]!.outcomes,['cancelled']);
 const g=fixture(undefined,{afterDraw:()=>()=>{throw Error('cancel-private-canary');}});g.coordinator.setContext(context('one'));await drain();
 g.coordinator.start('field.selection.change',10,'old');g.coordinator.commit('field.selection.change','old');await drain();
 const declaration=textFieldDeclarations.find(value=>value.group==='Size and spacing'&&value.kind!=='motion')!;
 const value=textFieldDeclarationOptions(defaultFieldPolicy,declaration).find(value=>value!=='inherit')!;
 let updates=0;
 assert.doesNotThrow(()=>applyTextFieldSelection(defaultFieldPolicy,{group:'Size and spacing'},declaration.property,value,20,g.coordinator,()=>{updates++;}));
 assert.equal(updates,1);assert.deepEqual(g.starts[0]!.outcomes,['cancelled']);
 assert.equal(detailField(g,'phase'),'lifecycle');
 assert.doesNotMatch(JSON.stringify(g.coordinator.getLastError()),/private-canary/);
});

test('nested animation-frame failure and throwing cancellation leave one unavailable drawing observation',()=>{
 let firstFrame:(()=>void)|undefined,requests=0;
 const results:(number|null)[]=[];
 const document={visibilityState:'visible',defaultView:{performance:{now:()=>100},setTimeout:()=>1,clearTimeout:()=>{throw Error('timer');},
  requestAnimationFrame(callback:()=>void){requests++;if(requests===2)throw Error('nested-frame');firstFrame=callback;return 2;},cancelAnimationFrame:()=>{throw Error('frame');}}} as unknown as Document;
 const cancel=scheduleCatalogueDrawing(document,value=>results.push(value));
 assert.equal(typeof cancel,'function');assert.doesNotThrow(()=>firstFrame?.());assert.deepEqual(results,[null]);
 assert.doesNotThrow(()=>cancel?.());assert.deepEqual(results,[null]);
});

test('failed browser input clock returns unavailable time without interrupting the caller',()=>{
 const original=Object.getOwnPropertyDescriptor(globalThis,'performance')!;
 try{
  Object.defineProperty(globalThis,'performance',{configurable:true,value:{timeOrigin:1000000,now(){throw Error('clock-private-canary');}}});
  let updates=0;
  assert.equal(catalogueInputTime({timeStamp:10}),null);updates++;
  assert.equal(updates,1);
 }finally{Object.defineProperty(globalThis,'performance',original);}
});

test('safe Result errors survive source, context and start boundaries unchanged',async()=>{
 const error=invalidPerformanceRecord('source','identity','invalid-format');
 const f=fixture(Promise.resolve({ok:false,error}));f.coordinator.setContext(context('private-canary'));f.coordinator.start('page.ready',0);await drain();
 assert.equal(f.coordinator.getLastError(),error);assert.equal(f.starts.length,0);
 assert.doesNotMatch(JSON.stringify(f.coordinator.getLastError()),/private-canary/);
 const g=fixture();const contextError=invalidPerformanceRecord('context','identity','duplicate-identity');
 g.recorder.registerContext=()=>({ok:false,error:contextError});g.coordinator.setContext(context('one'));g.coordinator.start('page.ready',0);await drain();
 assert.equal(g.coordinator.getLastError(),contextError);assert.equal(g.starts.length,0);
 const h=fixture();h.coordinator.setContext(context('one'));await drain();
 const startError=invalidPerformanceRecord('timing','operation','reference-missing');h.recorder.start=()=>({ok:false,error:startError});
 h.coordinator.start('page.ready',0);await drain();assert.equal(h.coordinator.getLastError(),startError);
});

test('pending observations are bounded while source metadata is unavailable',()=>{
 const f=fixture(new Promise(()=>{}));f.coordinator.setContext(context('one'));
 for(let i=0;i<40;i++)f.coordinator.start('settings.open',10,String(i));
 assert.equal(detailField(f,'condition'),'capacity-exhausted');
 assert.equal(f.starts.length,0);f.coordinator.dispose();
});

test('pointer, keyboard and native dispatch capture is consumed only by its matching row',()=>{
 let cleanup:(()=>void)|undefined;const input=createSelectionInputCapture({now:()=>100,timeOrigin:1000000,schedule:callback=>{cleanup=callback;return 1;},cancel:()=>{cleanup=undefined;}});
 for(const type of ['click','keydown','change']){
  const nativeEvent={eventPhase:2};input.capture(type,{timeStamp:10,nativeEvent});
  assert.equal(input.take(type),10);assert.equal(input.take(type),null);
 }
 input.capture('width',{timeStamp:15,nativeEvent:{eventPhase:2}});input.capture('height',{timeStamp:25,nativeEvent:{eventPhase:2}});
 assert.equal(input.take('width'),15);assert.equal(input.take('height'),25);
 const nativeEvent={eventPhase:2};input.capture('deferred',{timeStamp:10,nativeEvent});nativeEvent.eventPhase=0;
 assert.equal(input.take('deferred'),null);
 input.capture('opening-only',{timeStamp:10,nativeEvent:{eventPhase:2}});cleanup?.();assert.equal(input.take('opening-only'),null);
 assert.equal(input.take('missing'),null);
 assert.equal(normalizeCatalogueInputTime(1000010,1000000,100),10);
 for(const invalid of [NaN,Infinity,-1,101])assert.equal(normalizeCatalogueInputTime(invalid,1000000,100),null);
 const broken=createSelectionInputCapture({now:()=>100,timeOrigin:1000000,schedule:()=>{throw Error('timer');},cancel:()=>{throw Error('cancel');}});
 assert.doesNotThrow(()=>broken.capture('width',{timeStamp:10,nativeEvent:{eventPhase:2}}));assert.equal(broken.take('width'),null);
});

test('actual field action updates once with rejected instrumentation and invalid declarations never update',async()=>{
 const error=invalidPerformanceRecord('source','identity','invalid-format');
 const f=fixture(Promise.resolve({ok:false,error}));f.coordinator.setContext(context('one'));
 const declaration=textFieldDeclarations.find(value=>value.group==='Size and spacing'&&value.kind!=='motion')!;
 const value=textFieldDeclarationOptions(defaultFieldPolicy,declaration).find(value=>value!=='inherit')!;
 let updates=0;
 const result=applyTextFieldSelection(defaultFieldPolicy,{group:'Size and spacing'},declaration.property,value,10,f.coordinator,()=>{updates++;});
 assert.equal(result.ok,true);assert.equal(updates,1);await drain();assert.equal(f.coordinator.getLastError(),error);assert.equal(updates,1);
 const invalid=applyTextFieldSelection(defaultFieldPolicy,{group:'Size and spacing'},'not-a-property','invalid',10,f.coordinator,()=>{updates++;});
 assert.equal(invalid.ok,false);assert.equal(updates,1);
 const noInput=applyTextFieldSelection(defaultFieldPolicy,{group:'Size and spacing'},declaration.property,value,null,f.coordinator,()=>{updates++;});
 assert.equal(noInput.ok,true);assert.equal(updates,2);
 assert.equal(detailField(f,'condition'),'unsupported');
});

test('host commits wait for the matching frame application before completing',async()=>{
 const f=fixture(undefined,{initialPath:'/'});f.coordinator.setContext({...context('one'),scenarioId:'layout'});await drain();
 f.coordinator.setSurfaceReady(false);f.coordinator.start('page.ready',0);f.coordinator.commit('page.ready');
 assert.equal(f.drawing.size,0);f.coordinator.setSurfaceReady(true);assert.equal(f.drawing.size,1);
 f.coordinator.setSurfaceReady(false);assert.equal(f.drawing.size,0);f.draw(180);await drain();
 assert.deepEqual(f.starts[0].outcomes,[]);f.coordinator.setSurfaceReady(true);f.draw(220);
 assert.deepEqual(f.starts[0].outcomes,[{completedAt:220}]);
});
