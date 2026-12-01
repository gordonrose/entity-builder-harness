import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as conversions from '../colour/conversions.js';
import * as resolverConversions from '../02.resolvers/colour/convertColour.js';
import {resolveColours,toOklch,toSrgbHex,contrastRatio,ColourInputError,validateColourPolicy,validateColourSelection} from "../colour/index.js";
const policy={primaryChroma:.16,secondaryChroma:.11,neutralChroma:.008,secondaryHueOffset:30,referenceHue:265,surfaceTone:0,treatment:"quiet"};
test('public and resolver conversion paths share the runtime implementation',()=>{
 assert.equal(toOklch,conversions.toOklch);assert.equal(toSrgbHex,conversions.toSrgbHex);
 for(const key of ['toOklch','toSrgbHex','linearChannels','rgb','relativeLuminance','contrastRatio'] as const)
  assert.equal(resolverConversions[key],conversions[key]);
});
test("sRGB reference conversion, quantisation and contrast are correct",()=>{
 assert.equal(contrastRatio("#000000","#FFFFFF"),21);assert.equal(contrastRatio("#123456","#123456"),1);
 assert.ok(Math.abs(contrastRatio("#767676","#FFFFFF")-4.5422249596)<1e-7);
 assert.ok(contrastRatio("#777777","#FFFFFF")<4.5);
 for(const hex of ["#FF0000","#00FF00","#0000FF","#000000","#FFFFFF","#808080","#2563EB"])
  assert.equal(toSrgbHex(toOklch(hex)).hex,hex);
 const red=toOklch("#FF0000");assert.ok(Math.abs(red.l-.62795536)<1e-7);assert.ok(Math.abs(red.c-.2576833)<1e-6);
 assert.equal(toSrgbHex({l:.5,c:.4,h:150}).gamutReduced,true);
});
test("custom extremes, explicit secondary, deterministic output, complete roles and monotonic lightness",()=>{
 for(const primary of ["#000000","#FFFFFF","#808080","#FFFF00","#00FFFF","#FF00FF","#000001"]){
  const selection={primary,secondary:"#EA580C",theme:"light"};const result=resolveColours(selection,policy);
  assert.deepEqual(result,resolveColours(selection,policy));assert.equal(result.selection.primary,primary);assert.equal(result.selection.secondary,"#EA580C");
  assert.equal(Object.keys(result.roles).length,28);assert.equal(Object.keys(result.variables).length,28);
  for(const pair of result.pairs)assert.ok(pair.ratio>=pair.minimum);
  for(const family of Object.values(result.families))for(let i=1;i<family.length;i++)assert.ok(toOklch(family[i-1]!.hex).l>toOklch(family[i]!.hex).l);
 }
 const neutral=resolveColours({primary:"#FFFFFF",secondary:null,theme:"light"},policy);
 assert.ok(neutral.adjustments.some(n=>n.startsWith("Near-achromatic primary")));
});
test("invalid inputs reject without echoing supplied values or mutating source",()=>{
 for(const primary of ["SENSITIVE_CANARY","red","#fff","#12345678","#GG0000","url(secret)",null])
  assert.throws(()=>resolveColours({primary,secondary:null,theme:"light"},policy),e=>e instanceof ColourInputError&&!e.message.includes("SENSITIVE_CANARY"));
 for(const value of [{primary:"#2563EB",secondary:null,theme:"dark"},{primary:"#2563EB",theme:"light"},{primary:"#2563EB",secondary:null,theme:"light",style:"bad"}])
  assert.throws(()=>validateColourSelection(value),ColourInputError);
 for(const patch of [{neutralChroma:NaN},{primaryChroma:Infinity},{surfaceTone:1.1},{treatment:{}},{surprise:1}])assert.throws(()=>validateColourPolicy({...policy,...patch}),ColourInputError);
 const removedV2={...policy,schema:"kanbien.colour-policy/v2",strategy:"same-hue",application:"light",secondaryHueOffset:0,
  accentChroma:.08,accentHueOffset:0,accentUsage:"subtle",highlightChroma:.1,shadowChroma:.3};
 assert.throws(()=>validateColourPolicy(removedV2),ColourInputError);
 const before=structuredClone(policy);resolveColours({primary:"#2563EB",secondary:null,theme:"light"},policy);assert.deepEqual(policy,before);
});
test("shared browser colour closure has no Node, React or catalogue dependency",()=>{
 const source=readFileSync(new URL("../colour/index.ts",import.meta.url),"utf8");assert.doesNotMatch(source,/from ["'](?:node:|react|@kanbien\/design-catalogue)/);
});
