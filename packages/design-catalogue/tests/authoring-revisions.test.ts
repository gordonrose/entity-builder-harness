import test from 'node:test';
import assert from 'node:assert/strict';
import {revisionedValue,saveRevision} from '../index.js';

test('authoring revisions validate before save and preserve a stale draft on conflict',()=>{
 const current=revisionedValue({title:'Current'});
 const saved=saveRevision(current,0,{title:'Accepted'},value=>{
  if(!value||typeof value!=='object'||typeof (value as {title?:unknown}).title!=='string')throw new Error('invalid');
  return Object.freeze({title:(value as {title:string}).title});
 });
 assert.equal(saved.kind,'saved');
 if(saved.kind!=='saved')return;
 assert.deepEqual(saved.current,{revision:1,value:{title:'Accepted'}});
 const conflict=saveRevision(saved.current,0,{title:'Stale'},value=>value as {title:string});
 assert.equal(conflict.kind,'conflict');assert.equal(conflict.current,saved.current);
 assert.throws(()=>saveRevision(saved.current,1,{title:3},()=>{throw new Error('invalid');}),/invalid/);
});
