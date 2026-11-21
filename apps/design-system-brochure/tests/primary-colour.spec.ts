import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {writeFileSync} from "node:fs";
import {colourDefinitions} from "../../../products/kanbien-platform/design/generated/colours";
import {resolveColours} from "@kanbien/design-system/colour";
test("compiled product consumes corrected surface families rather than catalogue-only fixes",async({page},info)=>{
 await page.goto("/");const select=page.getByLabel("Design system",{exact:true}),scope=page.getByTestId("brochure-colour-scope");
 const rgb=(hex:string)=>"rgb("+[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(", ")+")";
 for(const definition of colourDefinitions){
  await select.selectOption(definition.designId);
  const expected=resolveColours(definition.selection,definition.policy);
  expect(await page.getByRole("main").evaluate(n=>getComputedStyle(n).backgroundColor)).toBe(rgb(expected.surfacePalette.page.hex));
  expect(await page.getByTestId("brochure-hero").evaluate(n=>getComputedStyle(n).backgroundColor)).toBe(rgb(expected.surfacePalette.banner.hex));
  for(const name of["page","section","raised"]as const)expect(await scope.evaluate((n,name)=>getComputedStyle(n).getPropertyValue("--ds-colour-surface-"+name).trim(),name)).toBe(expected.surfacePalette[name].hex);
  if(definition.designId==="kanbien-default"){
   expect(expected.surfacePalette.page.hex).toBe("#EEF2F6");expect(expected.surfacePalette.section.hex).toBe("#DCE5EE");expect(expected.surfacePalette.raised.hex).toBe("#FFFFFF");
   await page.screenshot({path:info.outputPath("brochure-neutral-corrected.png")});
  }
  if(["kanbien-default","kanbien-minimalist","kanbien-playful"].includes(definition.designId)){
   const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]).analyze();
   writeFileSync(info.outputPath(definition.designId+"-surface-axe.json"),JSON.stringify(result,null,2));expect(result.violations).toEqual([]);
   if(result.incomplete.length)info.annotations.push({type:"needs-review",description:result.incomplete.map(r=>r.id).join(", ")});
  }
 }
});
test("primary picker regenerates the approved policy, keeps article/focus and remembers/reset choices per design",async({page},info)=>{
 await page.goto("/");const picker=page.getByLabel("Primary colour",{exact:true}),scope=page.getByTestId("brochure-colour-scope");
 const article=page.getByRole("article"),title=article.locator('[data-typography-role="title"]');await expect(picker).toBeEnabled();
 await expect(picker).toHaveValue("#2563eb");const content=await article.textContent();await title.evaluate(n=>n.setAttribute("data-retained","yes"));
 const shell=page.getByRole("complementary"),shellColour=await shell.evaluate(n=>getComputedStyle(n).backgroundColor);
 await picker.focus();await picker.fill("#ff0000");await expect(picker).toBeFocused();
 await expect(scope).toHaveAttribute("data-ds-colour-requested-primary","#FF0000");await expect(title).toHaveAttribute("data-retained","yes");expect(await article.textContent()).toBe(content);
 const definition=colourDefinitions.find(d=>d.designId==="kanbien-default")!;
 const expected=resolveColours({...definition.selection,primary:"#FF0000"},definition.policy);
 await expect(scope).toHaveAttribute("data-ds-colour-primary",expected.resolved.primary);await expect(page.locator("#brochure-resolved-colour")).toContainText(expected.resolved.primary);
 expect(expected.mapping).not.toBeNull();expect(expected.resolved.primary).not.toBe("#FF0000");
 expect(await scope.evaluate((node,variables)=>Object.fromEntries(Object.keys(variables).map(key=>[key,getComputedStyle(node).getPropertyValue(key).trim()])),expected.variables)).toEqual(expected.variables);
 expect(await shell.evaluate(n=>getComputedStyle(n).backgroundColor)).toBe(shellColour);
 const designs=page.getByLabel("Design system",{exact:true});await designs.selectOption("kanbien-editorial");await expect(picker).toHaveValue("#9333ea");
 await picker.fill("#00ffff");await designs.selectOption("kanbien-default");await expect(picker).toHaveValue("#ff0000");
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();await page.getByRole("button",{name:"Show settings",exact:true}).click();await expect(picker).toHaveValue("#ff0000");
 await page.getByRole("button",{name:"Reset primary colour",exact:true}).click();await expect(picker).toHaveValue("#2563eb");await expect(page.getByRole("button",{name:"Reset primary colour",exact:true})).toBeDisabled();
 await designs.selectOption("kanbien-editorial");await expect(picker).toHaveValue("#00ffff");await page.setViewportSize({width:320,height:900});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.screenshot({path:info.outputPath("brochure-custom-primary.png"),fullPage:true});
 await page.reload();await expect(picker).toHaveValue("#2563eb");
});
for(const [design,primary]of [["kanbien-default","#000000"],["kanbien-editorial","#ffffff"]])test(`custom primary whole-page accessibility: ${design} ${primary}`,async({page},info)=>{
 await page.goto("/");await page.getByLabel("Design system",{exact:true}).selectOption(design!);await page.getByLabel("Primary colour",{exact:true}).fill(primary!);
 const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]).analyze();
 const path=info.outputPath("custom-primary-axe.json");writeFileSync(path,JSON.stringify(result,null,2));await info.attach("custom-primary",{path,contentType:"application/json"});
 if(result.incomplete.length)info.annotations.push({type:"needs-review",description:result.incomplete.map(v=>v.id).join(", ")});
 expect(result.violations).toEqual([]);
});
