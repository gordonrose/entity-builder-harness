import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyColour,createColourClassifier,smoothMembership,validateColourClassification} from '../colour/classify-colour.js';
import {colourClassificationConfig,hueFamilyIds} from '../colour/classification-config.js';

test('neutral, pastel, jewel, earth and vivid anchors have meaningful independent memberships',()=>{
  for(const hex of ['#000000','#ffffff','#808080']) {
    const c=classifyColour(hex);
    assert.equal(c.temperature.neutral,1);
    assert.equal(c.temperature.warm,0);assert.equal(c.temperature.cool,0);
    assert.ok(Object.values(c.hueFamily).every(v=>v===0));
    assert.equal(c.tone.pastel,0); assert.equal(c.tone.neon,0);assert.equal(c.tone.jewel,0);
  }
  for(const hex of ['#ffc0cb','#aaf0d1','#d8b4e2'])assert.ok(classifyColour(hex).tone.pastel>.4,hex);
  for(const hex of ['#046307','#9b111e','#0f52ba'])assert.ok(classifyColour(hex).tone.jewel>.4,hex);
  for(const hex of ['#cc6b49','#cc7722','#808000'])assert.ok(classifyColour(hex).tone.earth>.05,hex);
  for(const hex of ['#00ffff','#bfff00','#ff00ff'])assert.ok(classifyColour(hex).tone.neon>.5,hex);
  for(const hex of ['#00ffff','#bfff00','#ff00ff'])assert.equal(classifyColour(hex).tone.pastel,0,hex);
  assert.ok(classifyColour('#0f52ba').style.vivid>classifyColour('#0f52ba').tone.neon);
  assert.ok(classifyColour('#ffc0cb').style.soft>0 && classifyColour('#ffc0cb').tone.pastel>0);
  assert.equal(classifyColour('#000000').style.deep,0);assert.equal(classifyColour('#000000').style.dark,1);
});

test('artist wheel is nonuniform in HSL, cyclic, smooth and suppresses unstable neutral hue',()=>{
  assert.equal(classifyColour('#ff0000').hueFamily.red,1);
  assert.equal(classifyColour('#ffff00').hueFamily.yellow,1);
  assert.equal(classifyColour('#0000ff').hueFamily.blue,1);
  assert.equal(classifyColour('#00ffff').hueFamily.blueGreen,1);
  const left=classifyColour('#ff0001'),right=classifyColour('#ff0100');
  assert.ok(left.hueFamily.red>.999 && right.hueFamily.red>.999);
  assert.ok(left.hueFamily.redViolet>0 && right.hueFamily.redOrange>0);
  for(const hex of ['#808081','#818080','#fffffe']) {
    const c=classifyColour(hex);assert.ok(c.temperature.warm<.02&&c.temperature.cool<.02);
  }
  assert.equal(smoothMembership(.5,0,1),.5);
  assert.equal(smoothMembership(-1,0,1),0);assert.equal(smoothMembership(2,0,1),1);
  assert.ok(Math.abs(smoothMembership(.500001,0,1)-smoothMembership(.499999,0,1))<.000004);
});

test('configuration is validated, detached, versioned and changes scores deterministically',()=>{
  const config=structuredClone(colourClassificationConfig);
  const classifier=createColourClassifier(config),before=classifier('#3366cc');
  (config.wheel.hslAnchors as number[])[8]=235;
  assert.deepEqual(classifier('#3366cc'),before);
  assert.notDeepEqual(createColourClassifier(config)('#3366cc').hueFamily,before.hueFamily);
  for(const edit of [
    (v:any)=>v.wheel.hslAnchors[4]=0,
    (v:any)=>v.wheel.chromatic=[.03,.03],
    (v:any)=>v.tone.jewel.gates[0].band=[.9,.4,.6,.8],
    (v:any)=>v.temperature.warmWeights[1]=NaN,
    (v:any)=>v.style.vivid.gates[0].metric='feeling',
    (v:any)=>v.precision.decimals=100,
    (v:any)=>v.style.extra={},
    (v:any)=>v.version='unversioned',
  ]){const v=structuredClone(colourClassificationConfig);edit(v);assert.throws(()=>createColourClassifier(v),{code:'colour.invalid'});}
});

test('scored output is finite, complete, immutable, repeatable and structurally validated',()=>{
  for(let r=0;r<=255;r+=51)for(let g=0;g<=255;g+=51)for(let b=0;b<=255;b+=51){
    const hex='#'+[r,g,b].map(n=>n.toString(16).padStart(2,'0')).join('');
    const c=classifyColour(hex);
    assert.deepEqual(classifyColour(hex),c);assert.deepEqual(validateColourClassification(c),c);
    assert.deepEqual(Object.keys(c.hueFamily),hueFamilyIds);
    for(const scores of [c.hueFamily,c.tone,c.temperature,c.style])for(const v of Object.values(scores))assert.ok(Number.isFinite(v)&&v>=0&&v<=1);
    assert.ok(Object.isFrozen(c)&&Object.isFrozen(c.style));
  }
  for(const edit of [(v:any)=>v.tone.jewel=Infinity,(v:any)=>delete v.hueFamily.blue,(v:any)=>v.hwb.h=360,(v:any)=>v.style.light=-1,(v:any)=>v.extra=1]){
    const v=structuredClone(classifyColour('#3366cc'));edit(v);assert.throws(()=>validateColourClassification(v),{code:'colour.invalid'});
  }
});
