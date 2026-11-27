import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultLayoutPrimitivesPolicy} from '@kanbien/design-system';
import {layoutPrimitivesSessionKey,readLayoutPrimitives,saveLayoutPrimitives} from '../src/inspection/usePreviewLayoutPrimitives';
test('layout settings isolate design/preset and leave the previous save unchanged on rejection',()=>{
 const values=new Map<string,string>(),storage={getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>{values.set(k,v);}};
 const key=layoutPrimitivesSessionKey('catalogue','one','product'),draft={...defaultLayoutPrimitivesPolicy,spaceUnit:.4};
 saveLayoutPrimitives(storage,key,draft);draft.spaceUnit=.5;assert.equal(readLayoutPrimitives(storage,key).value?.spaceUnit,.4);
 assert.equal(readLayoutPrimitives(storage,layoutPrimitivesSessionKey('catalogue','two','product')).value,null);
 assert.equal(readLayoutPrimitives(storage,layoutPrimitivesSessionKey('catalogue','one','preset-copy')).value,null);
 assert.throws(()=>saveLayoutPrimitives(storage,key,{...draft,scaling:Infinity}));
 assert.equal(readLayoutPrimitives(storage,key).value?.spaceUnit,.4);
});
test('storage corruption and unavailable saves are explicit, without false success',()=>{
 assert.match(readLayoutPrimitives(null,'key').notice,/unavailable/);
 assert.throws(()=>saveLayoutPrimitives(null,'key',defaultLayoutPrimitivesPolicy));
 for(const raw of ['{','{}','x'.repeat(1025)])assert.equal(readLayoutPrimitives({getItem:()=>raw},'key').value,null);
 assert.throws(()=>saveLayoutPrimitives({setItem:()=>{throw Error('denied');}},'key',defaultLayoutPrimitivesPolicy));
});
test('saved spacing roles retain responsive assignments and rejected saves leave the baseline intact',()=>{
 const values=new Map<string,string>(),storage={getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>{values.set(k,v);}};
 const key=layoutPrimitivesSessionKey('catalogue','one','product'),draft={...defaultLayoutPrimitivesPolicy,roles:{surfaceInset:{initial:3 as const,md:6 as const}}};
 saveLayoutPrimitives(storage,key,draft);draft.roles.surfaceInset.md=9 as any;
 assert.deepEqual(readLayoutPrimitives(storage,key).value!.roles,{surfaceInset:{initial:3,md:6}});
 assert.throws(()=>saveLayoutPrimitives(storage,key,{...draft,roles:{contentGap:{md:3}}}));
 assert.deepEqual(readLayoutPrimitives(storage,key).value!.roles,{surfaceInset:{initial:3,md:6}});
});
