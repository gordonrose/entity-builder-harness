import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveContrastTone,adjustColourTone,contrastRatio,ColourInputError} from '../colour/index.js';

test('contrast resolution preserves valid requests and never mutates its inputs',()=>{
 const backgrounds=Object.freeze(['#FFFFFF']);
 const result=resolveContrastTone('#123456',0,backgrounds,4.5);
 assert.deepEqual(result.requested,adjustColourTone('#123456',0));
 assert.equal(result.effective,result.requested);assert.equal(result.adjusted,false);
 assert.equal(result.reason,'unchanged');assert.equal(result.meetsContrast,true);
 assert.ok(Object.isFrozen(result));assert.deepEqual(backgrounds,['#FFFFFF']);
});

test('nearest governed passing step is deterministic including clamped requests',()=>{
 for(const source of ['#000000','#FFFFFF','#208468','#FF6600','#808080'])
 for(const background of ['#111A16','#FFFFFF','#E8D9B8','#808080'])
 for(const steps of [-25,-8,0,8,25])for(const minimum of [3,4.5] as const){
  const result=resolveContrastTone(source,steps,[background],minimum);
  assert.deepEqual(result,resolveContrastTone(source,steps,[background],minimum));
  assert.ok(result.meetsContrast);assert.ok(result.ratio>=minimum);
  assert.equal(result.ratio,contrastRatio(result.effective.hex,background));
  assert.equal(result.requested.hex,adjustColourTone(source,steps).hex);
  const distance=Math.abs(result.effective.steps-steps);
  for(let candidate=-25;candidate<=25;candidate++)if(Math.abs(candidate-steps)<distance)
   assert.ok(contrastRatio(adjustColourTone(source,candidate).hex,background)<minimum);
  const ties=[steps-distance,steps+distance].filter(s=>s>=-25&&s<=25).map(s=>({s,ratio:contrastRatio(adjustColourTone(source,s).hex,background)})).filter(c=>c.ratio>=minimum).sort((a,b)=>b.ratio-a.ratio||a.s-b.s);
  assert.equal(result.effective.steps,ties[0]!.s);
 }
 assert.equal(resolveContrastTone('#000000',0,['#111A16'],3).reason,'lightened');
 assert.equal(resolveContrastTone('#FFFFFF',0,['#FFFFFF'],3).reason,'darkened');
});

test('contrast uses unrounded ratios and explicitly reports impossible relationships',()=>{
 const failing=resolveContrastTone('#959595',0,['#FFFFFF'],3);
 assert.ok(contrastRatio('#959595','#FFFFFF')<3);assert.equal(failing.adjusted,true);
 const impossible=resolveContrastTone('#808080',0,['#000000','#FFFFFF'],7);
 assert.equal(impossible.meetsContrast,false);assert.equal(impossible.reason,'no-passing-tone');assert.ok(impossible.ratio<7);
 const dual=resolveContrastTone('#000000',0,['#000000','#FFFFFF'],3);
 assert.ok(dual.meetsContrast);assert.ok(dual.ratio>=3);
});

test('invalid contrast inputs use the existing fixed colour.invalid diagnostic',()=>{
 for(const args of [
  ['PRIVATE_CANARY',0,['#FFFFFF'],3],['#123456',1.5,['#FFFFFF'],3],['#123456',26,['#FFFFFF'],3],
  ['#123456',0,[],3],['#123456',0,Array(17).fill('#FFFFFF'),3],['#123456',0,['PRIVATE_CANARY'],3],
  ['#123456',0,null,3],['#123456',0,new Array(1),3],['#123456',0,['#FFFFFF'],2],['#123456',0,['#FFFFFF'],NaN],
 ] as const)assert.throws(()=>resolveContrastTone(...args as unknown as Parameters<typeof resolveContrastTone>),e=>e instanceof ColourInputError&&e.code==='colour.invalid'&&!e.message.includes('PRIVATE_CANARY'));
});

test('contrast editing advances from effective paint and disables a failing direction',()=>{
 const dark=resolveContrastTone('#19221D',-3,['#19221D'],3);
 assert.equal(dark.effective.steps,8);assert.equal(dark.darker,null);
 assert.equal(dark.lighter!.steps,9);assert.notEqual(dark.lighter!.hex,dark.effective.hex);
 const edited=resolveContrastTone('#19221D',dark.lighter!.steps,['#19221D'],3);
 assert.equal(edited.adjusted,false);assert.equal(edited.effective.hex,dark.lighter!.hex);
 assert.equal(edited.darker!.hex,dark.effective.hex);
 assert.equal(dark.requested.steps,-3);
 const light=resolveContrastTone('#FFFFFF',3,['#FFFFFF'],3);
 assert.equal(light.lighter,null);assert.equal(light.darker!.steps,light.effective.steps-1);
 const impossible=resolveContrastTone('#808080',0,['#000000','#FFFFFF'],7);
 assert.equal(impossible.darker,null);assert.equal(impossible.lighter,null);
});

test('adjacent contrast tones skip duplicate HEX but never jump an unsafe interval',()=>{
 const black=resolveContrastTone('#000000',0,['#FFFFFF'],3);
 assert.equal(black.darker,null);assert.equal(black.lighter!.steps,2);
 assert.notEqual(black.lighter!.hex,black.effective.hex);
 for(const source of ['#000000','#FFFFFF','#208468','#FF6600'])
 for(const background of ['#19221D','#FFFFFF','#808080'])for(const steps of [-25,-3,0,3,25]){
  const current=resolveContrastTone(source,steps,[background],3);
  for(const direction of [-1,1] as const){
   let expected:ReturnType<typeof adjustColourTone>|null=null;
   for(let step=current.effective.steps+direction;step>=-25&&step<=25;step+=direction){
    const candidate=adjustColourTone(source,step);
    if(candidate.hex===current.effective.hex)continue;
    if(contrastRatio(candidate.hex,background)>=3)expected=candidate;
    break;
   }
   const actual=current[direction===-1?'darker':'lighter'];assert.deepEqual(actual,expected);
   if(actual){assert.ok(Object.isFrozen(actual));assert.notEqual(actual.hex,current.effective.hex);assert.equal(resolveContrastTone(source,actual.steps,[background],3).adjusted,false);}
  }
 }
});
