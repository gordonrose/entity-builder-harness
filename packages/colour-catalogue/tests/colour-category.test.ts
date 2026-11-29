import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {classifyColourCategory,selectColourCategory} from '../colour/classify-category.js';
import {namedColourCategories,categoryConfig} from '../colour/category-config.js';
const reference=JSON.parse(readFileSync(new URL('fixtures/colour-category-reference.json',import.meta.url),'utf8')) as {samples:{id:string;hex:string;expected:string[];partition:string}[]};

for(const partition of ['calibration','validation'])test(`labelled ${partition} references cover ordinary and difficult colour families`,()=>{
  for(const row of reference.samples.filter(v=>v.partition===partition)){
    const result=classifyColourCategory(row.hex);
    assert.ok(row.expected.includes(result.category),`${row.id}: expected ${row.expected}, received ${result.category}`);
    assert.deepEqual(result,classifyColourCategory(row.hex.toUpperCase()));
    assert.deepEqual(Object.keys(result.categoryScores),namedColourCategories);
    assert.ok(Object.values(result.categoryScores).every(v=>Number.isFinite(v)&&v>=0&&v<=1));
    const sorted=Object.values(result.categoryScores).sort((a,b)=>b-a);
    assert.equal(result.categoryScores[result.category],sorted[0]);
    assert.ok(Math.abs(result.categoryMargin-(sorted[0]!-sorted[1]!))<=1e-6);
  }
});

test('smooth category membership preserves ambiguous boundaries instead of hiding them',()=>{
  for(const hex of ['#e6e6fa','#f5f5dc','#292929','#c050b0','#cc7722']){
    const before=classifyColourCategory(hex);
    const next='#'+(parseInt(hex.slice(1),16)+1).toString(16).padStart(6,'0');
    const after=classifyColourCategory(next);
    for(const id of namedColourCategories)assert.ok(Math.abs(before.categoryScores[id]-after.categoryScores[id])<.08,hex+' '+id);
  }
  const magenta=classifyColourCategory('#ff00ff');
  assert.ok(Object.values(magenta.categoryScores).reduce((a,b)=>a+b,0)>1.1);
  assert.ok(classifyColourCategory('#292929').categoryMargin<categoryConfig.ambiguityMargin);
  for(let i=0;i<256;i++){
    const hex='#'+i.toString(16).padStart(2,'0').repeat(3),result=classifyColourCategory(hex);
    assert.ok(['black','grey','white'].includes(result.category));
    for(const id of namedColourCategories.filter(v=>!['black','grey','white'].includes(v)))assert.equal(result.categoryScores[id],0);
  }
});

test('highest rounded score wins; exact ties use preserved ID order and invalid scores reject',()=>{
  const zero=Object.fromEntries(namedColourCategories.map(id=>[id,0]));
  assert.equal(selectColourCategory(zero).category,'red');
  assert.equal(selectColourCategory({...zero,blue:.7,green:.7}).category,'blue');
  assert.equal(selectColourCategory({...zero,blue:.7,green:.7}).categoryMargin,0);
  for(const bad of [NaN,Infinity,-.1,1.1,'0.5'])assert.throws(()=>selectColourCategory({...zero,red:bad}),{code:'colour.invalid'});
  assert.throws(()=>selectColourCategory({...zero,cyan:1}),{code:'colour.invalid'});
  assert.throws(()=>classifyColourCategory('#fff'),{code:'colour.invalid'});
  assert.ok(Object.isFrozen(classifyColourCategory('#008080').categoryScores));
});
