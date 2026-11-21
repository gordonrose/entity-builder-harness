import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaultFieldPolicy,defaultDropdownSettings} from '@kanbien/design-system';
import {fieldSessionKey,loadSessionFields,saveSessionFields} from '../src/field-session';
test('thumbnail select geometry uses the existing saved field policy and rejects failed replacements',()=>{
 const values=new Map<string,string>(),storage={getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>{values.set(k,v);}},key=fieldSessionKey('catalogue','design-one','product');
 const policy={...defaultFieldPolicy,elements:{select:{dropdown:{...defaultDropdownSettings,search:true,thumbnail:{lines:3 as const,shape:'circle' as const}}}}};
 saveSessionFields(storage,key,policy);assert.deepEqual(loadSessionFields(storage,key).value,policy);
 assert.throws(()=>saveSessionFields(storage,key,{...policy,dropdown:{...defaultDropdownSettings,thumbnail:{lines:4,shape:'square'}}}));
 assert.deepEqual(loadSessionFields(storage,key).value,policy);
});
test('field saves detach drafts, isolate product/design/preset and reject invalid replacement',()=>{
 const values=new Map<string,string>(),storage={getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>{values.set(k,v);}},key=fieldSessionKey('catalogue','design-one','product');
 const draft={...defaultFieldPolicy,radius:'1rem',colours:{checked:{surface:'accent.background' as const,text:'accent.foreground' as const}}};saveSessionFields(storage,key,draft);draft.radius='2rem';
 assert.equal(loadSessionFields(storage,key).value?.radius,'1rem');
 assert.deepEqual(loadSessionFields(storage,key).value?.colours?.checked,{surface:'accent.background',text:'accent.foreground'});
 for(const other of [fieldSessionKey('other','design-one','product'),fieldSessionKey('catalogue','design-two','product'),fieldSessionKey('catalogue','design-one','preset-test')])assert.equal(loadSessionFields(storage,other).value,null);
 assert.throws(()=>saveSessionFields(storage,key,{...draft,focusWidth:0}));assert.equal(loadSessionFields(storage,key).value?.radius,'1rem');
});
test('unavailable, corrupt, oversized and denied storage is reported without false save success',()=>{
 const key=fieldSessionKey('catalogue','design-one','product');
 assert.match(loadSessionFields(null,key).notice,/unavailable/);assert.throws(()=>saveSessionFields(null,key,defaultFieldPolicy));
 for(const text of ['{','{}','x'.repeat(8193)])assert.equal(loadSessionFields({getItem:()=>text,setItem:()=>{}},key).value,null);
 const denied={getItem:()=>{throw Error('denied');},setItem:()=>{throw Error('denied');}};
 assert.match(loadSessionFields(denied,key).notice,/could not/);assert.throws(()=>saveSessionFields(denied,key,defaultFieldPolicy),/previous saved version is unchanged/);
});
