import test from 'node:test';
import assert from 'node:assert/strict';
import {generateHarmony,generateAllHarmonies,harmonyTypes,harmonyDefaults,HarmonyInputError,convertColourMetrics,toSrgbHex,maximumSrgbChroma,type HarmonyColour,type HarmonyResult,type HarmonyType,type HarmonyOptions} from '@kanbien/design-system/colour';
import {linearChannels} from '../02.resolvers/colour/convertColour.js';
import {harmonyOffsets,normalizeHarmonyHue} from '../02.resolvers/colour/harmonyGeometry.js';

function ok(result:HarmonyResult):asserts result is Extract<HarmonyResult,{status:'ok'}> {assert.equal(result.status,'ok',JSON.stringify(result));}
const near=(a:number,b:number,tolerance=1e-9)=>assert.ok(Math.abs(a-b)<=tolerance,`${a} != ${b}`);
const circular=(a:number,b:number)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
const examples=['#ff0000','#00FF00','#0000ff','#FFFF00','#00ffff','#FFC0CB','#301934','#004d40','#8b4513','#e2725b','#808182','#000000','#ffffff','#fffefd','#010002'];

test('all seven wheel geometries use declared offsets, exact source membership and wrap at360',()=>{
  const offsets:Partial<Record<HarmonyType,number[]>>={complementary:[0,180],analogous:[330,0,30],triadic:[0,120,240],splitComplementary:[0,150,210],squareTetradic:[0,90,180,270],rectangularTetradic:[0,60,180,240],doubleSplitComplementary:[345,15,165,195]};
  for(const [type,expected] of Object.entries(offsets)){
    for(const seed of ['#ff0000',toSrgbHex({l:.6,c:.1,h:359}).hex,toSrgbHex({l:.6,c:.1,h:1}).hex]){
      const source=convertColourMetrics(seed).oklch,result=generateHarmony(seed,type as HarmonyType);ok(result);
      assert.equal(result.wheel,'oklch');assert.equal(result.colours.length,expected.length);
      assert.deepEqual(result.colours.map(c=>c.hueOffset),expected);
      result.colours.forEach((colour,i)=>{
        near(colour.requestedOklch.l,source.l);near(colour.requestedOklch.c,source.c);
        near(circular(colour.requestedOklch.h!,normalizeHarmonyHue(source.h!+expected[i]!)),0);
        assert.equal(colour.role,expected[i]===0?'source':'generated');
        if(colour.role==='source')assert.equal(colour.hex,seed);
      });
    }
  }
  assert.equal(normalizeHarmonyHue(-720),0);assert.equal(normalizeHarmonyHue(1081),1);
  assert.deepEqual(harmonyOffsets('analogous',45),[315,0,45]);
  assert.deepEqual(harmonyOffsets('splitComplementary',20),[0,160,200]);
  assert.deepEqual(harmonyOffsets('rectangularTetradic',80),[0,80,180,260]);
  assert.deepEqual(harmonyOffsets('doubleSplitComplementary',25),[335,25,155,205]);
});

test('public entry generates ten deterministic, finite sRGB results for saturated, pastel, deep and extreme inputs',()=>{
  for(const hex of examples){
    const results=generateAllHarmonies(hex);
    assert.deepEqual(results.map(r=>r.type),harmonyTypes);
    assert.deepEqual(results,generateAllHarmonies(hex));
    for(const result of results){
      assert.equal(result.sourceHex,hex);assert.ok(Object.isFrozen(result));
      if(result.status==='undefinedHue'){assert.ok(harmonyTypes.indexOf(result.type)<7);assert.deepEqual(result.colours,[]);continue;}
      ok(result);assert.equal(result.colours.length,result.requestedCount);
      assert.ok(Object.isFrozen(result.colours));
      for(const colour of result.colours){
        assert.match(colour.hex,/^#[\da-f]{6}$/i);assert.ok(Object.isFrozen(colour));
        assert.deepEqual(colour.actualOklch,convertColourMetrics(colour.hex).oklch);
        for(const coords of [colour.requestedOklch,colour.balancedOklch,colour.actualOklch]){
          assert.ok(Number.isFinite(coords.l)&&coords.l>=0&&coords.l<=1);
          assert.ok(Number.isFinite(coords.c)&&coords.c>=0&&coords.c<=.4);
          assert.ok(coords.h===null||(Number.isFinite(coords.h)&&coords.h>=0&&coords.h<360));
        }
        assert.ok(linearChannels({...colour.actualOklch,h:colour.actualOklch.h??0}).every(n=>n>=-1e-6&&n<=1+1e-6));
        assert.equal(colour.balanceAdjusted,false);
      }
    }
  }
});

test('gamut mapping reports requested versus quantised actual and perceptual balancing never moves hue geometry',()=>{
  const raw=generateHarmony('#FF0000','triadic'),balanced=generateHarmony('#FF0000','triadic',{balance:'perceptual'});ok(raw);ok(balanced);
  assert.ok(raw.colours.some(c=>c.gamutAdjusted));
  const ceiling=Math.min(...raw.colours.map(c=>Math.min(c.requestedOklch.c,maximumSrgbChroma(c.requestedOklch.l,c.requestedOklch.h!))));
  for(let i=0;i<raw.colours.length;i++){
    const a:HarmonyColour=raw.colours[i]!,b:HarmonyColour=balanced.colours[i]!;
    assert.deepEqual(b.requestedOklch,a.requestedOklch);near(b.balancedOklch.h!,a.requestedOklch.h!);near(b.balancedOklch.l,a.requestedOklch.l);
    if(b.role==='source'){assert.equal(b.hex,'#FF0000');assert.equal(b.balanceAdjusted,false);}
    else {near(b.balancedOklch.c,ceiling);assert.ok(b.balanceAdjusted);}
    near(b.actualOklch.l,b.balancedOklch.l,.003);
    assert.ok(circular(b.actualOklch.h!,b.balancedOklch.h!)<2);
  }
  const double=generateHarmony('#2468aC','doubleSplitComplementary',{balance:'perceptual'});ok(double);
  assert.equal(double.colours.filter(c=>c.role==='source').length,0);
  assert.ok(double.colours.every(c=>c.balancedOklch.c===double.colours[0]!.balancedOklch.c));
});

test('neutral hue is explicit and configurable; unsupported RYB never guesses a wheel',()=>{
  for(const hex of ['#000000','#ffffff','#808080','#808182']){
    for(const type of harmonyTypes.slice(0,7))assert.equal(generateHarmony(hex,type).status,'undefinedHue');
    for(const type of harmonyTypes.slice(7)){const result=generateHarmony(hex,type);ok(result);assert.equal(result.wheel,null);assert.equal(result.colours.filter(c=>c.hex===hex&&c.role==='source').length,1);}
  }
  const neutralish='#808182',chroma=convertColourMetrics(neutralish).oklch.c;
  assert.ok(chroma>1e-7&&chroma<.015);
  ok(generateHarmony(neutralish,'complementary',{meaningfulHueChroma:chroma/2}));
  assert.equal(generateHarmony('#808080','complementary',{meaningfulHueChroma:1e-7}).status,'undefinedHue');
  for(const type of harmonyTypes.slice(0,7)){
    const result=generateHarmony('#ff0000',type,{wheel:'ryb'});assert.equal(result.status,'unsupportedWheel');assert.deepEqual(result.colours,[]);
  }
});

test('monochromatic scales include exact source, ordered unique measured lightness and bounded requested chroma',()=>{
  for(const hex of examples)for(const steps of [2,5,12]){
    const result=generateHarmony(hex,'monochromatic',{steps});ok(result);
    assert.equal(result.distinctHexCount,steps);assert.equal(result.colours.filter(c=>c.role==='source'&&c.hex===hex).length,1);
    if(steps>=3){assert.ok(result.colours[0]!.actualOklch.l>=.95);assert.ok(result.colours.at(-1)!.actualOklch.l<=.09);}
    for(let i=1;i<steps;i++)assert.ok(result.colours[i-1]!.actualOklch.l>result.colours[i]!.actualOklch.l);
    for(const colour of result.colours.filter(c=>c.role==='generated')){
      if(colour.requestedOklch.c>0)near(colour.requestedOklch.h!,convertColourMetrics(hex).oklch.h!);
    }
  }
  const custom=generateHarmony('#804020','monochromatic',{steps:7,lightnessRange:[.1,.9],chromaRange:[.01,.12]});ok(custom);
  for(const colour of custom.colours.filter(c=>c.role==='generated'))assert.ok(colour.requestedOklch.c>=.01&&colour.requestedOklch.c<=.12);
});

test('tonal scale identifies actual tint/shade/tone operations and reallocates impossible operations at endpoints',()=>{
  for(const hex of examples){
    const source=convertColourMetrics(hex).oklch,result=generateHarmony(hex,'tonalScale');ok(result);
    assert.equal(result.colours.length,9);assert.equal(result.distinctHexCount,9);assert.equal(result.colours[0]!.hex,hex);
    for(const colour of result.colours.slice(1)){
      if(colour.operation==='tint')assert.ok(colour.actualOklch.l>source.l);
      else if(colour.operation==='shade')assert.ok(colour.actualOklch.l<source.l);
      else {assert.equal(colour.operation,'tone');assert.ok(colour.actualOklch.c<source.c);}
    }
  }
  const black=generateHarmony('#000000','tonalScale');ok(black);assert.deepEqual(black.unavailableOperations,['shade','tone']);
  const white=generateHarmony('#ffffff','tonalScale');ok(white);assert.deepEqual(white.unavailableOperations,['tint','tone']);
  const rich=generateHarmony('#e2725b','tonalScale',{steps:13,toneLightness:.6});ok(rich);
  assert.ok(['tint','shade','tone'].every(op=>rich.colours.some(c=>c.operation===op)));
});

test('neutral-accent has configurable light/dark foundations and enforces actual chroma ceilings',()=>{
  for(const hex of examples)for(const neutralMode of ['light','dark'] as const)for(const cap of [0,.005,.02]){
    const result=generateHarmony(hex,'neutralAccent',{neutralMode,neutralChroma:cap,neutralChromaThreshold:cap});ok(result);
    assert.equal(result.distinctHexCount,5);assert.equal(result.colours.at(-1)!.hex,hex);
    for(const colour of result.colours.slice(0,-1)){
      assert.equal(colour.operation,'neutral');assert.ok(colour.actualOklch.c<=cap);
      assert.ok(neutralMode==='light'?colour.actualOklch.l>.81:colour.actualOklch.l<.25);
    }
  }
});

test('bad options and degenerate angles reject safely; impossible quantised counts are explicit',()=>{
  for(const hex of ['#fff','not-a-colour','#00000000','#gggggg','url(secret)'])assert.throws(()=>generateHarmony(hex,'triadic'),{code:'colour.invalid'});
  assert.throws(()=>generateHarmony('#ff0000','secret' as HarmonyType),{code:'colour.harmony.invalid',reason:'type'});
  for(const type of ['analogous','splitComplementary','rectangularTetradic','doubleSplitComplementary'] as const){
    for(const angle of [0,1e-16,NaN,Infinity,-1,180])assert.throws(()=>generateHarmony('#ff0000',type,{angle}),HarmonyInputError);
    ok(generateHarmony('#ff0000',type,{angle:22.5}));
  }
  assert.throws(()=>generateHarmony('#ff0000','doubleSplitComplementary',{angle:90}),HarmonyInputError);
  for(const options of [{steps:1},{steps:33},{steps:2.5},{steps:NaN},{steps:null},{lightnessRange:null},{chromaRange:undefined},{lightnessRange:[.8,.2]},{lightnessRange:[0,2]},{chromaRange:[0,.5]},{unknown:'secret'},{angle:30},{balance:'perceptual'},{wheel:'ryb'},null]){
    assert.throws(()=>generateHarmony('#ff0000','monochromatic',options as HarmonyOptions),{code:'colour.harmony.invalid'});
  }
  const result=generateHarmony('#808080','monochromatic',{steps:5,lightnessRange:[.59987,.59988]});
  assert.equal(result.status,'insufficientDistinctColours');assert.deepEqual(result.colours,[]);
  assert.throws(()=>generateHarmony('#ff0000','monochromatic',{lightnessRange:[.7,.9]}),{reason:'range'});
  assert.throws(()=>generateHarmony('#ff0000','neutralAccent',{neutralChroma:.03,neutralChromaThreshold:.02}),{code:'colour.harmony.invalid'});
  assert.throws(()=>generateHarmony('#ff0000','tonalScale',{toneLightness:1}),{reason:'range'});
  const options={lightnessRange:[.1,.9] as const,chromaRange:[0,.2] as const,steps:5},before=structuredClone(options);
  generateHarmony('#804020','monochromatic',options);assert.deepEqual(options,before);
  assert.ok(Object.isFrozen(harmonyDefaults));assert.ok(Object.isFrozen(harmonyDefaults.lightnessRange));
});

test('maximum-size tonal requests stay unique and bounded for endpoint and chromatic seeds',()=>{
  for(const hex of ['#000000','#FFFFFF','#010002','#fffefd','#e2725b'])for(const type of ['monochromatic','tonalScale','neutralAccent'] as const){
    const result=generateHarmony(hex,type,{steps:32});ok(result);assert.equal(result.distinctHexCount,32);
  }
  const result=generateHarmony('#ff0000','neutralAccent',{lightnessRange:[.9,.99],neutralChroma:.005,neutralChromaThreshold:.005});ok(result);
  assert.ok(result.colours.some(c=>c.quantisationAdjusted));
  assert.ok(result.colours.filter(c=>c.role==='generated').every(c=>c.actualOklch.c<=.005));
});
