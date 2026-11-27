import {test,expect} from "@playwright/test";
import {createHash} from "node:crypto";
import {writeFileSync,readFileSync} from "node:fs";
import {fontAssets,fontPersonality,selectFontCandidates,typographyCalibrations} from "@kanbien/design-catalogue";


test("candidate view searches the assessed catalogue and exposes fit, conditions and secondary signals",async({page})=>{
 await page.goto("/typography?view=candidates");
 await expect(page.getByTestId("candidate-coverage")).toHaveText("240 assessed families / 132 used in 95 pairings / 108 not yet paired");
 await page.getByLabel("Usage role",{exact:true}).selectOption("banner");
 const expected=selectFontCandidates(fontPersonality,fontAssets,{endpoint:"urban",role:"banner"});if(!expected.ok)throw Error("Expected valid query");
 await expect(page.getByTestId("candidate-count")).toHaveText(`${expected.candidates.length} matches / ${expected.eligible} role-eligible / 240 considered`);
 const candidate=page.getByTestId("candidate-monoton");await expect(candidate).toContainText(expected.candidates.find(font=>font.id==="monoton")!.match.score+"/100");
 await expect(candidate).toContainText("Assessor confidence: high");await expect(candidate).toContainText("Other strong signals:");
 await expect(candidate.getByTestId("candidate-specimen")).toHaveText(fontPersonality.specimen.banner);
 await expect(candidate.getByTestId("candidate-font-status")).toHaveAttribute("data-font-load-state","ready");
 expect(await candidate.getByTestId("candidate-specimen").evaluate(node=>getComputedStyle(node).fontFamily)).toContain("Monoton");
 await candidate.getByText("All other endpoint judgments",{exact:true}).click();await expect(candidate.locator("dt")).toHaveCount(17);
 const appearance=typographyCalibrations.flatMap(anchor=>anchor.pairings.map(pairing=>({anchor:anchor.id,pairing})))
  .find(({pairing})=>pairing.roles.banner.font==="monoton")!;
 await candidate.getByRole("link",{name:"Open a paired specimen"}).click();
 await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue(appearance.anchor);
 await expect(page.getByTestId("typography-sheet")).toHaveAttribute("data-ds-calibration",appearance.pairing.id);
 expect(await page.getByTestId("typography-sheet").locator('[data-typography-role="banner"]').evaluate(node=>getComputedStyle(node).fontFamily)).toContain("Monoton");
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
});
test("restricted display is explicit, actual specimen links work and reading cannot opt in",async({page})=>{
 await page.goto("/typography?view=candidates");await page.getByLabel("Target extreme",{exact:true}).selectOption("romantic");
 await page.getByLabel("Usage role",{exact:true}).selectOption("banner");
 await expect(page.getByTestId("candidate-alex-brush")).toHaveCount(0);
 const conditional=page.getByRole("checkbox",{name:"Include restricted short-large display candidates"});await conditional.check();
 await expect(page.getByTestId("candidate-alex-brush")).toContainText("banner: restricted");
 await page.getByLabel("Usage role",{exact:true}).selectOption("reading");await expect(conditional).not.toBeChecked();await expect(conditional).toBeDisabled();
 await page.getByLabel("Usage role",{exact:true}).selectOption("banner");await conditional.check();
 await page.getByTestId("candidate-alex-brush").getByRole("link",{name:"Inspect actual font specimen"}).click();
 await expect(page.getByLabel("Assessment font",{exact:true})).toHaveValue("alex-brush");
 await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
});
test("empty shortlist is honest and candidate view retains selected pairing",async({page})=>{
 await page.goto("/typography?direction=historical&pairing=historical--deco-editorial");
 await page.getByLabel("Typography view",{exact:true}).selectOption("candidates");
 await page.getByLabel("Target extreme",{exact:true}).selectOption("horror");await page.getByLabel("Usage role",{exact:true}).selectOption("reading");
 await page.getByLabel("Minimum authored fit",{exact:true}).selectOption("100");
 await expect(page.getByTestId("candidate-empty")).toBeVisible();
 await page.getByLabel("Typography view",{exact:true}).selectOption("pairings");
 await expect(page.getByTestId("typography-sheet")).toHaveAttribute("data-ds-calibration","historical--deco-editorial");
});
test("candidate controls remain keyboard usable and contained with narrow enlarged RTL text",async({page})=>{
 await page.setViewportSize({width:320,height:900});await page.goto("/typography?view=candidates");
 await expect(page.getByTestId("candidate-count")).toBeVisible();
 const target=page.getByLabel("Target extreme",{exact:true});await target.focus();await target.press("Home");await expect(target).toHaveValue("conventional");
 await page.evaluate(()=>{document.documentElement.dir="rtl";document.documentElement.style.fontSize="200%";});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});
test("candidate specimens use the assessed native face and existing sample for every usage role",async({page})=>{
 await page.goto("/typography?view=candidates");
 await page.getByLabel("Target extreme",{exact:true}).selectOption("rational");
 for(const role of ["banner","heading","reading","interface"] as const){
  await page.getByLabel("Usage role",{exact:true}).selectOption(role);
  const result=selectFontCandidates(fontPersonality,fontAssets,{endpoint:"rational",role});
  if(!result.ok||!result.candidates.length)throw Error("Expected role-eligible candidates");
  const candidate=result.candidates[0]!,asset=fontAssets.find(font=>font.id===candidate.id)!;
  const card=page.getByTestId("candidate-"+candidate.id),sample=card.getByTestId("candidate-specimen");
  await expect(sample).toHaveText(fontPersonality.specimen[role]);
  await expect(card.getByTestId("candidate-font-status")).toHaveAttribute("data-font-load-state","ready");
  expect(await sample.evaluate(node=>{const s=getComputedStyle(node);return {
   family:s.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""),weight:s.fontWeight,style:s.fontStyle,size:s.fontSize,synthesis:s.fontSynthesis,
  };})).toEqual({family:asset.family,weight:String(candidate.instance.weight),style:candidate.instance.style,
   size:fontPersonality.specimen.sizes[role]+"px",synthesis:"none"});
 }
});
test("candidate specimens disclose a failed bundled font rather than implying fallback is the assessed face",async({page})=>{
 await page.route(/monoton.*\.woff2/,route=>route.abort());
 await page.goto("/typography?view=candidates");
 const card=page.getByTestId("candidate-monoton");
 await expect(card.getByTestId("candidate-font-status")).toHaveAttribute("data-font-load-state","failed");
 await expect(card.getByTestId("candidate-font-status")).toContainText("fallback faces");
 await expect(card.getByTestId("candidate-specimen")).toBeVisible();
});
for(const anchor of typographyCalibrations)for(const choice of anchor.pairings.slice(3))test("new paired review: "+choice.id,async({page},info)=>{
 const errors:string[]=[],pending:Promise<{url:string;status:number;sha256:string}>[]=[];
 page.on("pageerror",error=>errors.push(error.message));
 page.on("response",response=>{if(/\.woff2(?:\?|$)/.test(response.url()))pending.push((async()=>({url:response.url(),status:response.status(),sha256:createHash("sha256").update(await response.body()).digest("hex")}))());});
 await page.setViewportSize({width:1440,height:1200});
 await page.goto("/typography?direction="+anchor.id+"&pairing="+choice.id);
 const sheet=page.getByTestId("typography-sheet");await expect(sheet).toHaveAttribute("data-ds-calibration",choice.id);
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
 const metrics=[];
 for(const [sample,role] of [["banner","banner"],["heading-2","heading"],["paragraph","reading"],["helper","interface"]] as const){
  const actual=await sheet.locator('[data-typography-role="'+sample+'"]').first().evaluate(node=>{const s=getComputedStyle(node);return {family:s.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""),weight:s.fontWeight,style:s.fontStyle,size:s.fontSize,leading:s.lineHeight};});
  expect({family:actual.family,weight:actual.weight,style:actual.style}).toEqual({family:choice.roles[role].family,weight:String(choice.roles[role].weight),style:choice.roles[role].style});metrics.push({role,...actual});
 }
 const capture=info.outputPath("paired.png");
 await page.screenshot({path:capture});await page.screenshot({path:info.outputPath("full.png"),fullPage:true});
 await page.setViewportSize({width:320,height:900});await page.evaluate(()=>{document.documentElement.dir="rtl";document.documentElement.style.fontSize="200%";});
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);expect(overflow).toBeLessThanOrEqual(1);
 await page.screenshot({path:info.outputPath("narrow-rtl-enlarged.png"),fullPage:true});
 const responses=await Promise.all(pending);
 for(const role of Object.values(choice.roles)){
  const asset=fontAssets.find(font=>font.id===role.font)!;
  const face=asset.faces.find(face=>face.style===role.style&&role.weight>=face.minimumWeight&&role.weight<=face.maximumWeight)!;
  expect(responses.some(r=>r.status===200&&r.sha256===face.sha256&&new URL(r.url).origin===new URL(page.url()).origin)).toBe(true);
 }
 expect(errors).toEqual([]);
 writeFileSync(info.outputPath("capture.json"),JSON.stringify({id:choice.id,metrics,overflow,responses,errors,capture,sha256:createHash("sha256").update(readFileSync(capture)).digest("hex")},null,2));
});
