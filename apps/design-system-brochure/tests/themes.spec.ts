import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {writeFileSync} from "node:fs";
import {colourDefinitions} from "../../../products/kanbien-platform/design/generated/colours";
import {resolveColours} from "@kanbien/design-system/colour";

for(const selectedTheme of["dark","desert"]as const)for(const design of colourDefinitions.map(d=>d.designId))for(const width of[1440,320])test(`product-supported themes preserve the article and render accessible ${selectedTheme} roles: ${design}/${width}`,async({page},info)=>{
 await page.setViewportSize({width,height:1000});const errors:string[]=[];page.on("pageerror",error=>errors.push(error.message));
 await page.goto("/");const designs=page.getByLabel("Design system",{exact:true}),theme=page.getByLabel("Theme",{exact:true}),primary=page.getByLabel("Primary colour",{exact:true});
 await expect(theme).toBeEnabled();await expect(theme.locator("option")).toHaveCount(3);
 await designs.selectOption(design);await expect(theme).toBeEnabled();await expect(theme.locator("option")).toHaveCount(3);
 const scope=page.getByTestId("brochure-colour-scope"),article=page.getByRole("article"),hero=page.getByTestId("brochure-hero");
 await page.evaluate(async()=>{await document.fonts.ready;});
 const content=await article.textContent();await article.evaluate(n=>n.setAttribute("data-retained","yes"));await hero.evaluate(n=>n.setAttribute("data-retained","yes"));
 const geometry=()=>article.evaluate(n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n.querySelector("p")!);return{width:r.width,height:r.height,font:s.fontFamily,size:s.fontSize};});
 const before=await geometry(),light=await scope.evaluate(n=>getComputedStyle(n).backgroundColor),requested=await primary.inputValue();
 const chrome=await page.getByRole("complementary").evaluate(n=>getComputedStyle(n).backgroundColor);
 await theme.focus();await theme.press("Home");await theme.press("ArrowDown");if(selectedTheme==="desert")await theme.press("ArrowDown");await expect(theme).toHaveValue(selectedTheme);await expect(theme).toBeFocused();
 await expect(scope).toHaveAttribute("data-ds-colour-theme",selectedTheme);expect(await scope.evaluate(n=>getComputedStyle(n).backgroundColor)).not.toBe(light);
 expect(await geometry()).toEqual(before);expect(await article.textContent()).toBe(content);await expect(article).toHaveAttribute("data-retained","yes");await expect(hero).toHaveAttribute("data-retained","yes");await expect(primary).toHaveValue(requested);
 const definition=colourDefinitions.find(d=>d.designId===design)!,expected=resolveColours({...definition.selection,theme:selectedTheme},definition.policy);
 if(selectedTheme==="dark")for(const node of[scope,hero]){const channels=await node.evaluate(n=>(getComputedStyle(n).backgroundColor.match(/\d+/g)??[]).slice(0,3).map(Number));expect(channels).toHaveLength(3);expect(Math.max(...channels)).toBeLessThanOrEqual(44);}
 expect(await scope.evaluate((n,v)=>Object.fromEntries(Object.keys(v).map(key=>[key,getComputedStyle(n).getPropertyValue(key).trim()])),expected.variables)).toEqual(expected.variables);
 expect(await page.getByRole("complementary").evaluate(n=>getComputedStyle(n).backgroundColor)).toBe(chrome);
 const edges=await page.getByRole("main").evaluate(main=>{const hero=main.querySelector('[data-testid="brochure-hero"]')!,a=hero.querySelector("h1")!.getBoundingClientRect(),b=main.querySelector("article")!.getBoundingClientRect();return{left:Math.abs(a.left-b.left),top:Math.abs(hero.getBoundingClientRect().top-main.getBoundingClientRect().top)};});expect(edges.left).toBeLessThanOrEqual(1);expect(edges.top).toBeLessThanOrEqual(1);
 for(const closed of[false,true]){
  if(closed)await page.getByRole("button",{name:"Hide settings",exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]).analyze();
  const path=info.outputPath(`${selectedTheme}-${closed?"closed":"open"}-axe.json`);writeFileSync(path,JSON.stringify(results,null,2));await info.attach(`dark-${closed}`,{path,contentType:"application/json"});
  expect(results.violations).toEqual([]);if(results.incomplete.length)info.annotations.push({type:"needs-review",description:results.incomplete.map(r=>r.id).join(", ")});
 }
 await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:info.outputPath(selectedTheme+".png")});await page.getByRole("button",{name:"Show settings",exact:true}).click();
 await primary.fill("#ff00ff");await designs.selectOption(design==="kanbien-default"?"kanbien-editorial":"kanbien-default");await expect(theme).toBeEnabled();await expect(theme).toHaveValue("light");await designs.selectOption(design);await expect(theme).toHaveValue(selectedTheme);await expect(primary).toHaveValue("#ff00ff");
 await theme.focus();await page.evaluate(()=>scrollTo(0,250));const scroll=await page.evaluate(()=>scrollY);
 await theme.evaluate(n=>{(n as HTMLSelectElement).value="light";n.dispatchEvent(new Event("change",{bubbles:true}));});
 await expect(scope).toHaveAttribute("data-ds-colour-theme","light");expect(await page.evaluate(()=>scrollY)).toBe(scroll);await expect(theme).toBeFocused();
 await expect(article).toHaveAttribute("data-retained","yes");expect(await article.textContent()).toBe(content);
 expect(errors).toEqual([]);
});
