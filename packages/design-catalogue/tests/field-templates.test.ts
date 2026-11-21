import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultFieldPolicy,fieldVariables,validateFields} from '@kanbien/design-system';
import {fieldTemplates} from '../fields/index.js';

test('each selection kind has25 unique, frozen, valid and deterministic starting appearances',()=>{
 for(const [kind,templates]of Object.entries(fieldTemplates)){
  assert.equal(templates.length,25,kind);assert.equal(new Set(templates.map(t=>t.id)).size,25);assert.equal(new Set(templates.map(t=>t.label)).size,25);
  assert.ok(Object.isFrozen(templates));
  const outputs=templates.map(t=>{
   assert.ok(Object.isFrozen(t));assert.ok(Object.isFrozen(t.appearance));assert.match(t.id,/^[a-z][a-z-]*$/);
   const p=validateFields({...defaultFieldPolicy,...t.appearance}),a=fieldVariables(p);
   assert.deepEqual(a,fieldVariables(p));assert.equal(p.focusWidth>=2,true);
   return JSON.stringify(a);
  });
  assert.equal(new Set(outputs).size,25,kind+' should not contain duplicate resolved appearances');
 }
});

test('templates replace stale kind values without mutating other kinds or shared defaults',()=>{
 const before=validateFields({...defaultFieldPolicy,radius:'1rem',elements:{radio:{radioRing:true,colours:{hover:{border:'text.link'}},motion:{control:{effects:['rotate'],duration:200,easing:'linear'}}},checkbox:{radius:'0rem'}}});
 const template=fieldTemplates.radio.find(t=>t.id==='classic')!;
 const after=validateFields({...before,elements:{...before.elements,radio:template.appearance}});
 assert.equal(after.elements?.radio?.radioRing,false);assert.equal(after.elements?.radio?.colours?.hover,undefined);
 assert.equal(after.elements?.radio?.anatomy?.choice,'flat');
 assert.deepEqual(after.elements?.radio?.motion?.control?.effects,[]);assert.deepEqual(after.elements?.checkbox,before.elements?.checkbox);assert.equal(after.radius,'1rem');
 assert.equal(before.elements?.radio?.radioRing,true);
});
test('templates span real constructions and presentations, not only colour/size permutations',()=>{
 for(const kind of ['radio','checkbox'] as const){
  assert.ok(new Set(fieldTemplates[kind].map(t=>t.appearance.anatomy?.choice)).size>=8);
  assert.deepEqual(new Set(fieldTemplates[kind].map(t=>t.appearance.anatomy?.presentation)),new Set(['inline','row','card','tile','segmented']));
 }
 assert.equal(new Set(fieldTemplates.select.map(t=>t.appearance.anatomy?.selectTrigger)).size,7);
 assert.equal(new Set(fieldTemplates.select.map(t=>t.appearance.anatomy?.selectMenu)).size,6);
});
