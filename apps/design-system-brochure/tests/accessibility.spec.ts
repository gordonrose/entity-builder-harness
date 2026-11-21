import {test,expect,type Page,type Locator,type TestInfo} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {readFileSync,writeFileSync} from "node:fs";

const manifest=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/generated/manifest.json",import.meta.url),"utf8")) as {designs:{id:string;label:string}[]};
// Available A/AA rules plus best-practice checks; this is not every WCAG criterion.
const tags=["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"];
const scanner=(page:Page)=>new AxeBuilder({page}).withTags(tags);
async function retainScan(info:TestInfo,name:string,result:Awaited<ReturnType<AxeBuilder["analyze"]>>){
 const file=info.outputPath(`${name}.json`);
 writeFileSync(file,JSON.stringify(result,null,2));
 await info.attach(name,{path:file,contentType:"application/json"});
}
async function chooseDesign(page:Page,id:string){
 await page.getByLabel("Design system",{exact:true}).selectOption(id);
 await expect(page.getByTestId("brochure-design-scope")).toHaveAttribute("data-ds-design",id);
 await page.evaluate(async()=>{await document.fonts.ready;});
}
async function scanPage(page:Page,info:TestInfo,state:string){
 const result=await scanner(page).analyze();
 await retainScan(info,`axe-${state}`,result);
 if(result.incomplete.length)info.annotations.push({type:"accessibility-review-required",description:state+": "+result.incomplete.map(item=>item.id).join(", ")});
 expect(result.violations.map(item=>({id:item.id,targets:item.nodes.map(node=>node.target)})),`axe violations: ${state}`).toEqual([]);
}
async function expectFocusClear(page:Page,target:Locator){
 await expect(target).toBeFocused();
 const state=await target.evaluate(node=>{
  const box=node.getBoundingClientRect(),header=document.querySelector(".brochure-header")!,headerBox=header.getBoundingClientRect();
  const style=getComputedStyle(node),sticky=getComputedStyle(header).position==="sticky";
  return {top:box.top,bottom:box.bottom,height:box.height,viewHeight:innerHeight,
   covered:sticky&&!header.contains(node)&&!node.classList.contains("brochure-skip-link")&&box.top<headerBox.bottom-1,
   outline:style.outlineStyle,outlineWidth:parseFloat(style.outlineWidth)};
 });
 expect(state.top).toBeGreaterThanOrEqual(-1);expect(state.top).toBeLessThan(state.viewHeight);
 if(state.height<state.viewHeight)expect(state.bottom).toBeLessThanOrEqual(state.viewHeight+1);
 expect(state.covered).toBe(false);expect(state.outline).not.toBe("none");expect(state.outlineWidth).toBeGreaterThanOrEqual(2);
}
async function expectReadingIntact(page:Page,original:string){
 const article=page.getByRole("article",{name:"Make room for the work that matters"});
 expect(await article.textContent()).toBe(original);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 for(const region of[article,page.getByTestId("brochure-hero")]){
 const problems=await region.evaluate(root=>{
  const issues:string[]=[],bounds=root.getBoundingClientRect();
  const blocks=Array.from(root.querySelectorAll<HTMLElement>("h1,h2,h3,h4,h5,h6,p,blockquote,li"));
  let previous:DOMRect|undefined;
  for(const [index,block]of blocks.entries()){
   const box=block.getBoundingClientRect(),style=getComputedStyle(block);
   if(box.width<=0||box.height<=0)issues.push("missing block: "+block.tagName);
   if(previous&&previous.bottom>box.top+1)issues.push("overlapping blocks: "+index);
   if(["hidden","clip"].includes(style.overflowY)&&block.scrollHeight>block.clientHeight+1)issues.push("vertically clipped: "+index);
   if(["hidden","clip"].includes(style.overflowX)&&block.scrollWidth>block.clientWidth+1)issues.push("horizontally clipped: "+index);
   previous=box;
  }
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  for(let node=walker.nextNode();node;node=walker.nextNode()){
   if(!node.textContent?.trim())continue;
   const range=document.createRange();range.selectNodeContents(node);
   for(const box of Array.from(range.getClientRects()))if(box.width>0&&(box.left<bounds.left-1||box.right>bounds.right+1))issues.push("text outside reading column: "+node.textContent.slice(0,45));
  }
  return issues;
 });
 expect(problems).toEqual([]);
 }
}

for(const [index,design]of manifest.designs.entries()){
 for(const width of [1440,320])test(`whole-page accessibility: ${design.id}, ${width}px, settings open/closed`,async({page},info)=>{
  await page.setViewportSize({width,height:1000});await page.goto("/");await chooseDesign(page,design.id);
  await scanPage(page,info,"settings-open");
  await page.getByRole("button",{name:"Hide settings",exact:true}).click();
  await expect(page.getByRole("complementary")).toBeHidden();
  await scanPage(page,info,"settings-closed");
 });

 test(`keyboard route, skip destination and focus clearance: ${design.id}`,async({page})=>{
  await page.goto("/");
  const skip=page.getByRole("link",{name:"Skip to article",exact:true}),toggle=page.getByRole("button",{name:"Hide settings",exact:true});
  const select=page.getByLabel("Design system",{exact:true}),licences=page.getByRole("link",{name:"Font licences and notices"});
  await page.keyboard.press("Tab");await expectFocusClear(page,skip);
  await page.keyboard.press("Tab");await expectFocusClear(page,toggle);
  await page.keyboard.press("Tab");await expectFocusClear(page,select);
  await select.press("Home");for(let step=0;step<index;step++)await select.press("ArrowDown");
  await expect(select).toHaveValue(design.id);await expect(page.getByTestId("brochure-design-scope")).toHaveAttribute("data-ds-design",design.id);
  await page.keyboard.press("Shift+Tab");await toggle.press("Space");
  const show=page.getByRole("button",{name:"Show settings",exact:true});await expectFocusClear(page,show);
  await expect(page.getByRole("complementary")).toBeHidden();
  await page.keyboard.press("Tab");await expectFocusClear(page,licences);
  await page.keyboard.press("Shift+Tab");await expectFocusClear(page,show);await show.press("Enter");
  await page.keyboard.press("Tab");await expectFocusClear(page,select);await expect(select).toHaveValue(design.id);
  await page.keyboard.press("Shift+Tab");await page.keyboard.press("Shift+Tab");await expectFocusClear(page,skip);
  await skip.press("Enter");await expect(page).toHaveURL(/#brochure-content$/);
  await expectFocusClear(page,page.getByRole("main"));
  await page.keyboard.press("Tab");await expectFocusClear(page,licences);
  const primary=page.getByLabel("Primary colour",{exact:true});
  await page.keyboard.press("Shift+Tab");await expectFocusClear(page,primary);
  await page.emulateMedia({forcedColors:"active"});await expectFocusClear(page,primary);
  await page.keyboard.press("Shift+Tab");await expectFocusClear(page,select);
 });

 test(`text growth, reflow and spacing tolerance: ${design.id}`,async({page},info)=>{
  await page.setViewportSize({width:1280,height:1000});await page.goto("/");await chooseDesign(page,design.id);
  const original=(await page.getByRole("article").textContent())!;
  // Synthetic user text-size override, not deviceScaleFactor/CSS zoom or a claim of browser zoom testing.
  await page.evaluate(()=>{
   const sizes=Array.from(document.querySelectorAll<HTMLElement>("body *"))
    .filter(node=>!["SCRIPT","STYLE"].includes(node.tagName))
    .map(node=>({node,size:parseFloat(getComputedStyle(node).fontSize)}));
   for(const {node,size}of sizes)node.style.setProperty("font-size",`${size*2}px`,"important");
  });
  await expectReadingIntact(page,original);
  await page.getByRole("button",{name:"Hide settings",exact:true}).click();await expectReadingIntact(page,original);
  await page.screenshot({path:info.outputPath("200-percent-text.png")});

  await page.setViewportSize({width:320,height:900});await page.goto("/");await chooseDesign(page,design.id);
  await expectReadingIntact(page,original);
  await page.addStyleTag({content:"* {line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important} p {margin-block-end:2em!important}"});
  await expectReadingIntact(page,original);
  await page.getByRole("button",{name:"Hide settings",exact:true}).click();await expectReadingIntact(page,original);
  await page.screenshot({path:info.outputPath("320px-user-spacing.png")});
  await page.setViewportSize({width:1280,height:256});
  await page.getByRole("button",{name:"Show settings",exact:true}).click();
  expect(await page.locator(".brochure-header").evaluate(node=>getComputedStyle(node).position)).toBe("static");
  await page.keyboard.press("Tab");await expectFocusClear(page,page.getByLabel("Design system",{exact:true}));
 });
}

test("scanner detects an intentionally unnamed control in an isolated negative fixture",async({page},info)=>{
 await page.goto("/");
 await page.evaluate(()=>{
  const button=document.createElement("button");button.type="button";button.dataset.a11yNegative="unnamed-control";
  document.querySelector("main")!.append(button);
 });
 const result=await scanner(page).analyze();
 await retainScan(info,"intentional-negative-fixture",result);
 expect(result.violations.some(item=>item.id==="button-name"&&item.nodes.some(node=>node.html.includes("data-a11y-negative")))).toBe(true);
});
