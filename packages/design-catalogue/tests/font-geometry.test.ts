import test from "node:test";
import assert from "node:assert/strict";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { bezierSignedArea,measureOutline,measureGeometry,type MeasurableFont } from "../02.resolvers/measureFontGeometry.js";
const safe=(action:()=>unknown)=>assert.throws(action,e=>e instanceof DesignConfigurationError&&e.code==="font-geometry.metric");
test("analytic area uses Bezier integrals, closing edges and signed holes, not bounding-box area",()=>{
  assert.equal(bezierSignedArea([[0,0],[2,0]]),0);
  assert.ok(Math.abs(bezierSignedArea([[0,0],[1,1],[2,0]])+2/3)<1e-12);
  assert.ok(Math.abs(bezierSignedArea([[0,0],[0,1],[1,1],[1,0]])+0.6)<1e-12);
  const shape=(scale:number)=>measureOutline(c=>{
    c.moveTo(0,0);c.lineTo(4*scale,0);c.lineTo(4*scale,4*scale);c.lineTo(0,4*scale);c.closePath();
    c.moveTo(scale,scale);c.lineTo(scale,3*scale);c.lineTo(3*scale,3*scale);c.lineTo(3*scale,scale);c.closePath();
  },scale);
  assert.deepEqual(shape(1),{outlineAreaEm2:12,contours:2,lines:8,curves:0});
  assert.deepEqual(shape(1000),shape(1));
  safe(()=>measureOutline(c=>c.lineTo(1,2),1000));
  safe(()=>measureOutline(c=>c.moveTo(NaN,0),1000));
  safe(()=>measureOutline(()=>{},0));
});
function synthetic(scale:number,missing=false):MeasurableFont {
  return {unitsPerEm:scale,hasGlyphForCodePoint:code=>!(missing&&code===120),
    glyphForCodePoint:()=>({advanceWidth:scale*.6,bbox:{minX:0,minY:0,maxX:scale*.5,maxY:scale*.7},
      path:{toFunction:()=>c=>{c.moveTo(0,0);c.lineTo(scale*.5,0);c.lineTo(scale*.5,scale*.7);c.lineTo(0,scale*.7);c.closePath();}}})};
}
test("em normalisation is scale invariant; exact missing glyphs remain unknown",()=>{
  const a=measureGeometry(synthetic(1000),"Hx");
  const b=measureGeometry(synthetic(2000),"Hx");
  assert.deepEqual({...a,unitsPerEm:0},{...b,unitsPerEm:0});
  assert.equal(a.xHeightEm,.7);assert.equal(a.capHeightEm,.7);assert.equal(a.meanAdvanceEm,.6);
  assert.equal(a.meanOutlineAreaEm2,.35);assert.equal(a.advanceCoefficientOfVariation,0);
  const missing=measureGeometry(synthetic(1000,true),"Hx");
  assert.deepEqual(missing.missingGlyphs,["x"]);assert.equal(missing.xHeightEm,null);
  assert.equal(missing.xToCapRatio,null);assert.equal(missing.meanAdvanceEm,null);
  assert.equal(missing.glyphs[1]!.outlineAreaEm2,null);
  safe(()=>measureGeometry(synthetic(0)));safe(()=>measureGeometry(synthetic(1000),"HH"));
});

test("optional geometry remains private and outside normal token generation",async()=>{
  const {readFileSync}=await import("node:fs");
  const {generatedArtifacts}=await import("../02.resolvers/buildTokens.js");
  const entry=readFileSync(new URL("../index.ts",import.meta.url),"utf8");
  const generator=readFileSync(new URL("../02.resolvers/buildTokens.ts",import.meta.url),"utf8");
  assert.doesNotMatch(entry,/fontEvidence|FontGeometry|font-evidence/);
  assert.doesNotMatch(generator,/fontEvidence|font-evidence|fontkit|measureFontGeometry/);
  assert.ok(!Object.keys(generatedArtifacts()).includes("font-evidence.ts"));
});
