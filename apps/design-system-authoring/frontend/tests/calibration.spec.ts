import {test,expect} from "@playwright/test";
import {createElement as h} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {createHash} from "node:crypto";
import {Heading} from "@kanbien/design-system";
import {typographyCalibrations,artDirection,fontAssets,DesignProvider} from "@kanbien/design-catalogue";

for(const calibration of typographyCalibrations) test(`proposed ${calibration.id}: actual four-role faces, metrics and independent neutral comparison`,async({page})=>{
 const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/__fixtures/art-direction");
 await expect(page.getByLabel("Proposed calibration",{exact:true})).toBeChecked();
 await page.getByRole("button",{name:artDirection.references.find(r=>r.id===calibration.id)!.label,exact:true}).click();
 await expect(page.getByTestId("art-sample-state")).toHaveAttribute("data-sample-state","proposed-calibration");
 const sample=page.getByTestId("art-selected-sample");
 await expect(sample.locator("[data-ds-calibration]")).toHaveAttribute("data-ds-calibration",calibration.id);
 await expect(sample.locator("[data-ds-typography]")).toHaveCount(0);
 await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state","ready");
 for(const [channel,role] of [["banner","banner"],["heading","heading-2"],["reading","paragraph"],["interface","helper"]] as const){
  const face=calibration.roles[channel];const element=sample.locator('[data-typography-role="'+role+'"]').first();
  const actual=await element.evaluate(e=>{const s=getComputedStyle(e);return {family:s.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""),weight:s.fontWeight,style:s.fontStyle,leading:parseFloat(s.lineHeight)/parseFloat(s.fontSize),tracking:parseFloat(s.letterSpacing)||0,size:parseFloat(s.fontSize)}});
  expect(actual.family).toBe(face.family);expect(actual.weight).toBe(String(face.weight));expect(actual.style).toBe(face.style);
  expect(actual.leading).toBeCloseTo(face.leading,2);expect(actual.tracking/actual.size).toBeCloseTo(parseFloat(face.tracking),2);
  expect(await page.evaluate(async face=>(await document.fonts.load(face.style+" "+face.weight+" 20px "+JSON.stringify(face.family),"Common Ground")).length,face)).toBeGreaterThan(0);
 }
 await expect(page.getByTestId("calibration-rationale")).toContainText(calibration.rationale);
 await expect(page.getByTestId("calibration-rationale")).toContainText(calibration.watchFor);
 await page.getByText("Why these role choices?",{exact:true}).click();
 for(const face of Object.values(calibration.roles)) await expect(page.getByTestId("calibration-rationale")).toContainText(face.reason);
 if(calibration.id!=="neutral"){
  await expect(page.getByTestId("art-neutral-sample").locator("[data-ds-calibration]")).toHaveAttribute("data-ds-calibration","neutral");
  await expect(page.getByTestId("art-neutral-font-status")).toHaveAttribute("data-font-load-state","ready");
 }else await expect(page.getByTestId("art-neutral-sample")).toHaveCount(0);
 expect(errors).toEqual([]);
});
test("calibration mode switches by keyboard, preserves legacy meaning and resets on reload",async({page})=>{
 await page.goto("/__fixtures/art-direction");
 const historical=page.getByRole("button",{name:artDirection.references.find(r=>r.id==="historical")!.label,exact:true});
 await historical.focus();await historical.press("Space");
 await expect(page.getByTestId("art-selected-sample").locator("[data-ds-calibration]")).toHaveAttribute("data-ds-calibration","historical");
 await page.getByLabel("Legacy comparison",{exact:true}).check();
 await expect(page.getByTestId("art-sample-state")).toHaveAttribute("data-sample-state","uncalibrated");
 await expect(page.getByTestId("art-selected-sample")).toHaveCount(0);
 await page.getByLabel("Proposed calibration",{exact:true}).check();
 await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state","ready");
 await page.reload();
 await expect(page.getByTestId("art-direction-brief")).toHaveAttribute("data-reference","neutral");
 await expect(page.getByLabel("Proposed calibration",{exact:true})).toBeChecked();
});
test("real static/italic requests load matching same-origin assets without eager display downloads",async({page})=>{
 const requests:string[]=[];page.on("request",r=>{if(r.url().includes(".woff2"))requests.push(r.url())});
 await page.goto("/__fixtures/art-direction");
 await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state","ready");
 expect(requests.some(url=>url.includes("modak-latin"))).toBe(false);
 const response=page.waitForResponse(r=>r.url().includes("lilita-one-latin-400-normal.woff2"));
 await page.getByRole("button",{name:artDirection.references.find(r=>r.id==="playful")!.label,exact:true}).click();
 const loaded=await response;expect(new URL(loaded.url()).origin).toBe(new URL(page.url()).origin);
 expect(createHash("sha256").update(await loaded.body()).digest("hex")).toBe(fontAssets.find(f=>f.id==="lilita-one")!.faces[0]!.sha256);
 await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state","ready");
 await page.getByRole("button",{name:artDirection.references.find(r=>r.id==="emotional")!.label,exact:true}).click();
 await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state","ready");
 expect(requests.some(url=>url.includes("lora-latin-wght-italic"))).toBe(true);
 expect(requests.every(url=>new URL(url).origin===new URL(page.url()).origin)).toBe(true);
});
test("calibration load failure reports fallback and a clean reload can recover",async({page})=>{
 await page.route("**/*lilita-one*.woff2",route=>route.abort());
 await page.goto("/__fixtures/art-direction");
 await page.getByRole("button",{name:artDirection.references.find(r=>r.id==="playful")!.label,exact:true}).click();
 await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state","failed");
 await expect(page.getByTestId("art-selected-sample").locator('[data-typography-role="banner"]')).toHaveText(artDirection.sampleContent.banner);
 await page.unroute("**/*lilita-one*.woff2");await page.reload();
 await page.getByRole("button",{name:artDirection.references.find(r=>r.id==="playful")!.label,exact:true}).click();
 await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state","ready");
});
for(const ids of [["playful","historical","futuristic"],["emotional","maximalist","disruptive"]] as const)test("proposed narrow RTL/enlarged containment: "+ids.join(", "),async({page},info)=>{
 await page.goto("/__fixtures/art-direction");await page.setViewportSize({width:320,height:900});
 await page.evaluate(()=>{document.documentElement.dir="rtl";document.documentElement.style.fontSize="200%"});
 for(const id of ids){
  await page.getByRole("button",{name:artDirection.references.find(r=>r.id===id)!.label,exact:true}).click();
  await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(page.getByTestId("art-neutral-font-status")).toHaveAttribute("data-font-load-state","ready");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 }
 await page.screenshot({path:info.outputPath("proposed-"+ids[0]+"-narrow-rtl-enlarged.png"),fullPage:true});
});
test("public provider markup proves nested reset, adjacent independence and removal against actual CSS",async({page})=>{
 await page.goto("/__fixtures/art-direction");
 // Standalone server-rendered public-component fixture, not hidden application state.
 const fixture=renderToStaticMarkup(h(DesignProvider,{design:"design-one",calibration:"playful",id:"outer"},
  h(Heading,{level:2,variant:"banner",id:"outer-brand",children:"Common Ground"}),
  h(DesignProvider,{design:"design-two",id:"ordinary"},h(Heading,{level:2,variant:"banner",id:"ordinary-brand",children:"Common Ground"})),
  h(DesignProvider,{design:"design-one",calibration:"historical",id:"inner"},h(Heading,{level:2,variant:"banner",id:"inner-brand",children:"Common Ground"}))));
 await page.evaluate(html=>{const node=document.createElement("div");node.id="provider-fixture";node.innerHTML=html;document.body.append(node)},fixture);
 const font=async(id:string)=>page.locator("#"+id).evaluate(e=>getComputedStyle(e).fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""));
 expect(await font("outer-brand")).toBe(typographyCalibrations.find(r=>r.id==="playful")!.roles.banner.family);
 expect(await font("inner-brand")).toBe(typographyCalibrations.find(r=>r.id==="historical")!.roles.banner.family);
 const ordinary=await font("ordinary-brand");
 expect(ordinary).not.toBe(await font("outer-brand"));
 const reset=renderToStaticMarkup(h(DesignProvider,{design:"design-two",id:"reset"},h(Heading,{level:2,variant:"banner",id:"reset-brand",children:"Common Ground"})));
 await page.locator("#provider-fixture").evaluate((e,html)=>{e.innerHTML=html},reset);
 await expect(page.locator("#provider-fixture [data-ds-calibration]")).toHaveCount(0);
 expect(await font("reset-brand")).toBe(ordinary);
});
