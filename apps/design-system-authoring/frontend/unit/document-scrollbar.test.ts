import test from 'node:test';
import assert from 'node:assert/strict';
import {ownDocumentScrollbar} from '../src/inspection/document-scrollbar';

const thumb='--ds-scrollbar-major-thumb',track='--ds-scrollbar-major-track';
const variables=[thumb,track],scrollbarClass='ds-scrollbar--major';
function documentRoot(initial:Record<string,readonly [string,string]>={},initialClasses:string[]=[]){
 const events:string[]=[],values=new Map(Object.entries(initial)),classes=new Set(initialClasses);
 const root={
  style:{
   getPropertyValue(key:string){events.push('read:'+key);return values.get(key)?.[0]??'';},
   getPropertyPriority(key:string){events.push('priority:'+key);return values.get(key)?.[1]??'';},
   setProperty(key:string,value:string,priority=''){events.push('write:'+key);values.set(key,[value,priority]);},
   removeProperty(key:string){events.push('remove:'+key);const previous=values.get(key)?.[0]??'';values.delete(key);return previous;}
  },
  classList:{
   contains(value:string){return classes.has(value);},
   add(value:string){events.push('class-add:'+value);classes.add(value);},
   remove(value:string){events.push('class-remove:'+value);classes.delete(value);}
  }
 };
 const computed=(next:Record<string,string>)=>({getPropertyValue(key:string){events.push('computed:'+key);return next[key]??'';}});
 const writes=()=>events.filter(value=>/^(write|remove|class-add|class-remove):/.test(value));
 return {root,events,values,classes,computed,writes};
}

test('ownership captures the original state without writes and updates read everything before writing',()=>{
 const doc=documentRoot({[thumb]:['#111111','important'],[track]:['#eeeeee','']});
 const owner=ownDocumentScrollbar(doc.root,variables);assert.deepEqual(doc.writes(),[]);
 doc.events.length=0;
 owner.update(doc.computed({[thumb]:' #222222 ',[track]:'#dddddd'}));
 const firstWrite=doc.events.findIndex(value=>value.startsWith('write:'));
 assert.ok(firstWrite>0);
 assert.deepEqual(doc.events.slice(0,2),['computed:'+thumb,'computed:'+track]);
 assert.equal(doc.events.slice(firstWrite).some(value=>/^(computed|read|priority):/.test(value)),false);
 assert.deepEqual(doc.values.get(thumb),['#222222','']);
 assert.deepEqual(doc.values.get(track),['#dddddd','']);
 assert.ok(doc.classes.has(scrollbarClass));
});

test('unchanged resolved appearance causes no style or class writes',()=>{
 const doc=documentRoot(),owner=ownDocumentScrollbar(doc.root,variables);
 const appearance=doc.computed({[thumb]:'#222222',[track]:'#dddddd'});
 owner.update(appearance);doc.events.length=0;owner.update(appearance);
 assert.deepEqual(doc.writes(),[]);
 doc.events.length=0;owner.update(doc.computed({[thumb]:'#333333',[track]:'#dddddd'}));
 assert.deepEqual(doc.writes(),['write:'+thumb]);
});

test('equal values with a different priority are applied and the original priority is restored',()=>{
 const doc=documentRoot({[thumb]:['#222222','important']},[scrollbarClass,'existing']);
 const owner=ownDocumentScrollbar(doc.root,variables);doc.events.length=0;
 owner.update(doc.computed({[thumb]:'#222222'}));
 assert.deepEqual(doc.writes(),['write:'+thumb]);assert.deepEqual(doc.values.get(thumb),['#222222','']);
 doc.events.length=0;owner.restore();
 assert.deepEqual(doc.writes(),['write:'+thumb]);assert.deepEqual(doc.values.get(thumb),['#222222','important']);
 assert.deepEqual([...doc.classes],[scrollbarClass,'existing']);
});

test('empty computed values remove owned declarations and cleanup restores exact values and classes',()=>{
 const doc=documentRoot({[thumb]:[' original value ','important'],'--unrelated':['keep','']},['existing']);
 const owner=ownDocumentScrollbar(doc.root,variables);
 owner.update(doc.computed({[track]:'#dddddd'}));
 assert.equal(doc.values.has(thumb),false);assert.equal(doc.values.has(track),true);
 owner.restore();
 assert.deepEqual([...doc.values].sort(),[[thumb,[' original value ','important']],['--unrelated',['keep','']]].sort());
 assert.deepEqual([...doc.classes],['existing']);
 doc.events.length=0;owner.restore();assert.deepEqual(doc.writes(),[]);
});

test('separate document owners do not read, overwrite or restore each other',()=>{
 const host=documentRoot({[thumb]:['host-before','']}),frame=documentRoot({[thumb]:['frame-before','important']},[scrollbarClass]);
 const hostOwner=ownDocumentScrollbar(host.root,variables),frameOwner=ownDocumentScrollbar(frame.root,variables);
 hostOwner.update(host.computed({[thumb]:'host-after'}));frameOwner.update(frame.computed({[thumb]:'frame-after'}));
 const frameEvents=frame.events.length;hostOwner.restore();
 assert.equal(frame.events.length,frameEvents);assert.deepEqual(frame.values.get(thumb),['frame-after','']);
 assert.deepEqual(host.values.get(thumb),['host-before','']);assert.equal(host.classes.has(scrollbarClass),false);
 frameOwner.restore();assert.deepEqual(frame.values.get(thumb),['frame-before','important']);assert.ok(frame.classes.has(scrollbarClass));
});

test('capture, update, restore and recapture retains the original document state',()=>{
 const doc=documentRoot({[thumb]:['original','important']}),appearance=doc.computed({[thumb]:'preview',[track]:'track'});
 const first=ownDocumentScrollbar(doc.root,variables);first.update(appearance);first.restore();
 const second=ownDocumentScrollbar(doc.root,variables);second.update(appearance);second.restore();
 assert.deepEqual([...doc.values],[[thumb,['original','important']]]);assert.equal(doc.classes.has(scrollbarClass),false);
});

test('failed computed-style sampling leaves the document untouched',()=>{
 const doc=documentRoot({[thumb]:['original','important']}),owner=ownDocumentScrollbar(doc.root,variables);
 assert.throws(()=>owner.update({getPropertyValue(key){if(key===track)throw Error('controlled read failure');return 'preview';}}),/controlled read failure/);
 assert.deepEqual(doc.writes(),[]);assert.deepEqual([...doc.values],[[thumb,['original','important']]]);
});
