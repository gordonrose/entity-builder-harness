import { test, expect } from "@playwright/test";
import { createHash } from "node:crypto";
import {typographyCalibrations,fontCurations,fontAssets} from "@kanbien/design-catalogue";

for(const anchor of typographyCalibrations) for(const [index,choice] of anchor.pairings.entries()) {
 test(anchor.id+" / "+choice.label+": actual coordinated face selection",async({page})=>{
  const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto("/typography");
  const select=page.getByLabel("Reference direction",{exact:true});await expect(select).toBeVisible();
  const title=page.getByTestId("typography-sheet").locator('[data-typography-role="title"]');
  await title.evaluate(node=>node.setAttribute("data-retained","yes"));
  await select.selectOption(anchor.id);
  const pair=page.getByLabel("Font pairing",{exact:true});await expect(pair.locator("option")).toHaveCount(anchor.pairings.length);
  await pair.selectOption(String(index));
  const sheet=page.getByTestId("typography-sheet");
  await expect(sheet).toHaveAttribute("data-ds-calibration",choice.id);
  await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(title).toHaveAttribute("data-retained","yes");
  for(const [role,key]of [["banner","banner"],["heading-2","heading"],["paragraph","reading"],["helper","interface"]]as const) {
   const actual=await sheet.locator('[data-typography-role="'+role+'"]').first().evaluate(node=>{
    const s=getComputedStyle(node);return {family:s.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""),weight:s.fontWeight,style:s.fontStyle};
   });
   const face=choice.roles[key];expect(actual).toEqual({family:face.family,weight:String(face.weight),style:face.style});
  }
  await page.getByText("Direction & rationale",{exact:true}).click();
  await expect(page.getByRole("complementary")).toContainText(choice.rationale);
  await expect(page.getByRole("complementary")).toContainText(choice.watchFor);
  await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue(anchor.id);
  expect(errors).toEqual([]);
 });
}
const added=fontAssets.filter(font=>fontCurations.some(c=>c.id===font.id));
for(let start=0;start<added.length;start+=8) test("new font delivery batch "+(start/8+1),async({page})=>{
 const fonts=added.slice(start,start+8);
 const pending:Promise<{url:string;status:number;sha:string}>[]=[];
 page.on("response",response=>{if(fonts.some(font=>response.url().includes(font.faces[0]!.file)))pending.push((async()=>({url:response.url(),status:response.status(),sha:createHash("sha256").update(await response.body()).digest("hex")}))());});
 await page.goto("/typography");
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
 expect(pending.length).toBe(0);
 const loaded=await page.evaluate(async requests=>Promise.all(requests.map(async font=>{
  const faces=await document.fonts.load(font.style+" "+font.weight+" 32px "+JSON.stringify(font.family),"Typography Aa 0123456789");
  return {id:font.id,loaded:faces.some(f=>f.status==="loaded"&&f.family.replace(/^["']|["']$/g,"")===font.family)};
 })),fonts.map(font=>({id:font.id,family:font.family,weight:font.weights[0]!,style:font.styles[0]!})));
 expect(loaded.every(f=>f.loaded)).toBe(true);
 const responses=await Promise.all(pending);
 for(const font of fonts) {
  const r=responses.find(r=>r.url.includes(font.faces[0]!.file));expect(r).toBeTruthy();
  expect(r!.status).toBe(200);expect(new URL(r!.url).origin).toBe(new URL(page.url()).origin);
  expect(r!.sha).toBe(font.faces[0]!.sha256);
 }
});
test("case changes reset pairing; collapse and reload have honest local state",async({page})=>{
 await page.goto("/typography");
 await page.getByLabel("Reference direction",{exact:true}).selectOption("playful");
 await page.getByLabel("Font pairing",{exact:true}).selectOption("1");
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();
 await expect(page.getByTestId("typography-sheet")).toHaveAttribute("data-ds-calibration","playful--alternate");
 await page.getByRole("button",{name:"Show settings",exact:true}).click();
 await expect(page.getByLabel("Font pairing",{exact:true})).toHaveValue("1");
 await page.getByLabel("Reference direction",{exact:true}).selectOption("historical");
 await expect(page.getByLabel("Font pairing",{exact:true})).toHaveValue("0");
 await expect(page.getByTestId("typography-sheet")).toHaveAttribute("data-ds-calibration","historical");
 await page.getByLabel("Font pairing",{exact:true}).selectOption("2");
 await page.reload();
 await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue("neutral");
 await expect(page.getByLabel("Font pairing",{exact:true})).toHaveValue("0");
});
for(const id of ["maximalist","historical","futuristic","playful","fantasy","sci-fi","horror","romantic","rural","urban"]as const)test(id+": alternative at narrow RTL/enlarged size",async({page},info)=>{
 await page.setViewportSize({width:320,height:900});await page.goto("/typography");
 await page.getByLabel("Reference direction",{exact:true}).selectOption(id);
 await page.getByLabel("Font pairing",{exact:true}).selectOption("1");
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
 await page.evaluate(()=>{document.documentElement.dir="rtl";document.documentElement.style.fontSize="200%";});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.screenshot({path:info.outputPath(id+"-alternative-rtl-enlarged.png"),fullPage:true});
});
