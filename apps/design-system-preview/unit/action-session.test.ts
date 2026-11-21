import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaultActionPolicy} from '@kanbien/design-system';
import {actionSessionKey,loadSessionActions,saveSessionActions} from '../src/action-session';

test('saved action policy is validated, detached and scoped by product, design and imported preset',()=>{
  const values=new Map<string,string>();const storage={getItem:(key:string)=>values.get(key)??null,setItem:(key:string,value:string)=>{values.set(key,value);}};
  const key=actionSessionKey('catalogue','design-one','product');
  assert.equal(loadSessionActions(storage,key).value,null);
  const draft={...defaultActionPolicy,radius:'1.25rem',colours:{pressed:{primary:{inset:'accent.background' as const}}}};
  saveSessionActions(storage,key,draft);
  assert.equal(loadSessionActions(storage,key).value?.radius,'1.25rem');
  draft.radius='2rem';assert.equal(loadSessionActions(storage,key).value?.radius,'1.25rem');
  for(const foreign of [actionSessionKey('other','design-one','product'),actionSessionKey('catalogue','design-two','product'),actionSessionKey('catalogue','design-one','preset-test')])assert.equal(loadSessionActions(storage,foreign).value,null);
  assert.throws(()=>saveSessionActions(storage,key,{...draft,radius:'var(--unsafe)'}));
  assert.equal(loadSessionActions(storage,key).value?.radius,'1.25rem');
});
test('unavailable, corrupt and oversized storage never reports a successful action save',()=>{
  const key=actionSessionKey('catalogue','design-one','product');
  assert.match(loadSessionActions(null,key).notice,/unavailable/);
  assert.throws(()=>saveSessionActions(null,key,defaultActionPolicy));
  for(const text of ['{','{}','x'.repeat(16385)])assert.equal(loadSessionActions({getItem:()=>text,setItem:()=>{}},key).value,null);
  const denied={getItem:()=>{throw new Error('denied');},setItem:()=>{throw new Error('denied');}};
  assert.match(loadSessionActions(denied,key).notice,/could not/);
  assert.throws(()=>saveSessionActions(denied,key,defaultActionPolicy),/previous saved version is unchanged/);
});
