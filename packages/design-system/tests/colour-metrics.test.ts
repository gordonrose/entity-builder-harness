import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {convertColourMetrics, maximumSrgbChroma} from "../02.resolvers/colour/colourMetrics.js";
import {contrastRatio, linearChannels, relativeLuminance} from "../02.resolvers/colour/convertColour.js";
const reference = JSON.parse(readFileSync(new URL("fixtures/colour-metrics-reference.json", import.meta.url), "utf8"));
const close = (a: number, b: number, tolerance = 2e-6) => assert.ok(Math.abs(a-b) <= tolerance, `${a} != ${b}`);

test("24 independent Color.js fixtures cover sRGB, OKLCH, HWB and gamut intersections", () => {
  for (const row of reference.rows) {
    const actual = convertColourMetrics(row.hex);
    close(actual.oklch.l, row.oklch[0]); close(actual.oklch.c, row.oklch[1]);
    if (actual.oklch.h !== null) {
      close(actual.oklch.h, row.oklch[2], .003);
      close(actual.maxChroma, row.maxChroma, 3e-6);
    }
    close(actual.hwb.w, row.hwb[1]); close(actual.hwb.b, row.hwb[2]);
    if (actual.hwb.h !== null) close(actual.hwb.h, row.hwb[0]);
    assert.ok(actual.relativeChroma >= 0 && actual.relativeChroma <= 1);
    assert.deepEqual(actual, convertColourMetrics(row.hex.toUpperCase()));
    assert.ok(Object.isFrozen(actual) && Object.isFrozen(actual.oklch));
  }
});

test("all 256 exact greys have undefined hue and standard HWB endpoints", () => {
  for (let i=0;i<256;i++) {
    const value = convertColourMetrics('#'+i.toString(16).padStart(2,'0').repeat(3));
    assert.equal(value.oklch.h,null); assert.equal(value.hwb.h,null); assert.equal(value.hsl.h,null);
    assert.equal(value.oklch.c,0); assert.equal(value.relativeChroma,0);
    close(value.hwb.w,100*i/255); close(value.hwb.b,100*(1-i/255));
  }
  assert.equal(relativeLuminance('#000000'),0); assert.equal(relativeLuminance('#ffffff'),1);
  assert.equal(contrastRatio('#000000','#ffffff'),21);
  close(relativeLuminance('#ff0000'),.2126);
});

test("gamut boundary is bounded, stable and immediately outside the sRGB cube", () => {
  for (const l of [.05,.2,.5,.8,.98]) for (let h=0;h<360;h+=15) {
    const c=maximumSrgbChroma(l,h);
    assert.ok(linearChannels({l,c,h}).every(v=>v>=-1.01e-7 && v<=1+1.01e-7));
    assert.ok(linearChannels({l,c:c+1e-5,h}).some(v=>v< -1e-7 || v>1+1e-7));
    close(c,maximumSrgbChroma(l,h+360),1e-9);
  }
  assert.equal(maximumSrgbChroma(0,30),0); assert.equal(maximumSrgbChroma(1,30),0);
  for(const input of ['#fff','red','#12345678','#gg0000',' #123456']) assert.throws(()=>convertColourMetrics(input),{code:'colour.invalid'});
  for(const [l,h] of [[NaN,0],[.5,Infinity],[-.1,20],[1.1,20]]) assert.throws(()=>maximumSrgbChroma(l!,h!),{code:'colour.invalid'});
});
