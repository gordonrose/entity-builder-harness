import {openDesign,selectChoice,closeCatalogueMenu} from './fixtures/design-authoring';
import {test,expect,type Page} from "./fixtures/design-authoring";import AxeBuilder from "@axe-core/playwright";import {writeFileSync} from "node:fs";
async function openLayout(page:Page){await openDesign(page,"/");await closeCatalogueMenu(page);}
async function start(page:Page){await openLayout(page);await page.getByLabel("Simulate viewport size",{exact:true}).check();const frame=page.frameLocator('iframe[title="Layout preview"]');await expect(frame.getByTestId("region-template")).toHaveAttribute("data-ds-region-mode","viewport-minimum");return frame;}
async function range(page:Page,name:string,value:number){const input=page.getByRole("slider",{name,exact:true});await input.evaluate((element,next)=>{const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")!.set!;setter.call(element,String(next));element.dispatchEvent(new Event("input",{bubbles:true}));element.dispatchEvent(new Event("change",{bubbles:true}));},value);await expect(input).toHaveValue(String(value));}
for(const width of[1440,320])test(`columns fill the selected region height, including responsive rows: ${width}`,async({page},info)=>{
 await page.setViewportSize({width,height:1000});await start(page);await range(page,'Preview viewport width',width);await range(page,'Preview viewport height',1000);
 const frame=page.frameLocator('iframe[title="Layout preview"]'),region=frame.getByTestId("region-template"),primary=frame.getByTestId("primary-specimen"),grid=primary.locator("[data-ds-grid]");
 await page.getByLabel("Composition",{exact:true}).selectOption("four");await selectChoice(page,"Height template","hero-full-screen");await page.getByLabel("Show 24-track overlay",{exact:true}).check();
 await expect(grid).toHaveAttribute("data-composition","four");await expect(region).toHaveAttribute("data-ds-region","hero-full-screen");
 const filled=()=>region.evaluate(n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n),grid=n.querySelector("[data-ds-grid]")!.getBoundingClientRect(),items=[...n.querySelectorAll("[data-ds-grid] > [data-ds-grid-item]")].map(i=>i.getBoundingClientRect());return Math.abs(grid.top-r.top-parseFloat(s.paddingTop))+Math.abs(r.bottom-parseFloat(s.paddingBottom)-grid.bottom)+Math.abs(Math.max(...items.map(i=>i.bottom))-grid.bottom);});
 await expect.poll(filled).toBeLessThan(1);const before=await region.evaluate(n=>n.getBoundingClientRect().height);await grid.evaluate(n=>n.setAttribute("data-retained","yes"));await range(page,"Height (% of viewport)",70);
 await expect.poll(()=>region.evaluate(n=>n.getBoundingClientRect().height)).toBeLessThan(before);await expect.poll(filled).toBeLessThan(1);await expect(grid).toHaveAttribute("data-retained","yes");
 await expect.poll(()=>primary.evaluate(n=>{const g=n.querySelector("[data-ds-grid]")!.getBoundingClientRect(),o=n.querySelector(".track-overlay")!.getBoundingClientRect();return Math.abs(g.top-o.top)+Math.abs(g.height-o.height)+Math.abs(g.width-o.width);})).toBeLessThan(1);
 await page.getByLabel("Compare designs",{exact:true}).check();await expect(frame.getByTestId("comparison-specimen")).toBeVisible();
 await expect.poll(()=>region.evaluate(n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n);return [...n.querySelectorAll(".region-grid [data-ds-grid]")].every(g=>{const b=g.getBoundingClientRect();return Math.abs(b.top-r.top-parseFloat(s.paddingTop))+Math.abs(r.bottom-parseFloat(s.paddingBottom)-b.bottom)<1;});})).toBe(true);
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();await expect.poll(filled).toBeLessThan(1);await page.screenshot({path:info.outputPath("columns-fill-height.png")});
});
test("one flush live canvas combines columns and viewport height without remounting",async({page},info)=>{
 await openLayout(page);await expect(page.getByRole("combobox",{name:"Layout laboratory",exact:true})).toHaveCount(0);await expect(page.getByLabel("Simulate viewport size",{exact:true})).not.toBeChecked();
 const iframe=page.locator('iframe[title="Layout preview"]'),frame=page.frameLocator('iframe[title="Layout preview"]'),region=frame.getByTestId("region-template"),grid=frame.getByTestId("primary-specimen").locator("[data-ds-grid]");
 await page.getByLabel("Composition",{exact:true}).selectOption("four");await expect(grid).toHaveAttribute("data-composition","four");await expect(grid.locator(":scope > [data-ds-grid-item]")).toHaveCount(4);
 const edges=await iframe.evaluate(n=>{const f=n.getBoundingClientRect(),allocation=n.closest('[data-shell-slot="main"]')!.getBoundingClientRect(),main=getComputedStyle(n.parentElement!);return{top:f.top-allocation.top,left:f.left-allocation.left,right:allocation.right-f.right,bottom:allocation.bottom-f.bottom,padding:main.padding,margin:main.margin};});
 for(const edge of[edges.top,edges.left,edges.right,edges.bottom])expect(Math.abs(edge)).toBeLessThanOrEqual(1);expect(edges.padding).toBe("0px");expect(edges.margin).toBe("0px");
 await range(page,"Height (% of viewport)",70);await expect.poll(()=>region.evaluate(n=>Math.abs(n.getBoundingClientRect().height-Math.max(320,Math.min(960,innerHeight*.7))))).toBeLessThan(1);
 await grid.evaluate(n=>n.setAttribute("data-retained","yes"));await page.getByRole("button",{name:"Hide settings",exact:true}).click();await expect(grid).toHaveAttribute("data-retained","yes");await expect.poll(()=>iframe.evaluate(n=>Math.abs(n.getBoundingClientRect().width-n.closest('[data-shell-slot="main"]')!.clientWidth))).toBeLessThan(1);
 await page.setViewportSize({width:1440,height:700});await expect.poll(()=>region.evaluate(n=>Math.abs(n.getBoundingClientRect().height-Math.max(320,Math.min(960,innerHeight*.7))))).toBeLessThan(1);
 await page.screenshot({path:info.outputPath("layout-live-viewport.png")});
});
test("real iframe viewport and registered overrides drive hero sizing while retaining content",async({page},info)=>{
 const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));const frame=await start(page),region=frame.getByTestId("region-template"),content=frame.getByTestId("retained-region-content");
 await content.evaluate(n=>n.setAttribute("data-retained","yes"));await range(page,"Preview viewport height",1000);await range(page,"Height (% of viewport)",70);
 await expect.poll(()=>region.evaluate(n=>n.getBoundingClientRect().height)).toBe(700);expect(await region.evaluate(()=>innerHeight)).toBe(1000);
 await range(page,"Preview viewport height",240);await expect.poll(()=>region.evaluate(n=>n.getBoundingClientRect().height)).toBe(320);
 await selectChoice(page,"Height template","hero-full-screen");await range(page,"Preview viewport height",640);await expect.poll(()=>region.evaluate(n=>n.getBoundingClientRect().height)).toBe(640);
 await expect(content).toHaveAttribute("data-retained","yes");await expect(page.getByTestId("region-metrics")).toContainText("640px");await page.screenshot({path:info.outputPath("region-hero.png")});expect(errors).toEqual([]);
});
test("content/minimum grow, fixed/bounded scroll and parent-fill uses intrinsic neighbouring tracks",async({page},info)=>{
 const frame=await start(page),region=frame.getByTestId("region-template"),choice=page.getByRole("combobox",{name:"Height template",exact:true});
 await choice.selectOption("section-content");await expect(region).toHaveAttribute("data-ds-region-mode","content");const short=await region.evaluate(n=>n.getBoundingClientRect().height);await page.getByLabel("Long-content stress",{exact:true}).check();await expect.poll(()=>region.evaluate(n=>n.getBoundingClientRect().height)).toBeGreaterThan(short+500);
 await choice.selectOption("dashboard-row-standard");await expect(region).toHaveAttribute("data-ds-region-mode","minimum");expect(await region.evaluate(n=>n.getBoundingClientRect().height)).toBeGreaterThan(256);
 await choice.selectOption("navigation-compact");await expect(region).toHaveAttribute("data-ds-region-mode","fixed");expect(await region.evaluate(n=>n.getBoundingClientRect().height)).toBe(64);await region.focus();await region.press("PageDown");await expect.poll(()=>region.evaluate(n=>n.scrollTop)).toBeGreaterThan(0);
 await range(page,"Template height",10);await expect.poll(()=>region.evaluate(n=>n.getBoundingClientRect().height)).toBe(160);
 await range(page,"Preview viewport height",500);await choice.selectOption("overlay-contained");await expect(region).toHaveAttribute("data-ds-region-mode","bounded");await expect.poll(()=>region.evaluate(n=>n.getBoundingClientRect().height)).toBe(468);
 await choice.selectOption("panel-fill-available");await expect(region).toHaveAttribute("data-ds-region-mode","fill-parent");const g=await region.evaluate(n=>{const parent=n.parentElement!,h=parent.querySelector("header")!.getBoundingClientRect().height,f=parent.querySelector("footer")!.getBoundingClientRect().height;return{height:n.getBoundingClientRect().height,available:innerHeight-h-f,overflow:n.scrollHeight>n.clientHeight};});expect(g.height).toBeCloseTo(g.available,0);expect(g.overflow).toBe(true);await page.screenshot({path:info.outputPath("region-fill.png")});
});
test("untrusted frame messages cannot change registered settings or fake measurement output",async({page})=>{
 const frame=await start(page),region=frame.getByTestId("region-template");await expect(page.getByTestId("region-metrics")).toContainText("Actual viewport");const before=await page.getByTestId("region-metrics").textContent();
 const layout={design:"design-one",composition:"three",width:"full",placement:"center",available:1920,overlay:false,compare:false,direction:"ltr",longContent:false,enlarged:false};
 await page.evaluate(layout=>{window.postMessage({type:"kanbien.region-measurements/v1",template:"hero-half-screen",viewportWidth:1,viewportHeight:1,height:1,scrollHeight:1},location.origin);const target=document.querySelector<HTMLIFrameElement>("iframe")!.contentWindow!;for(const patch of[{template:"unknown"},{layout:{...layout,composition:"bad"}},{layout:{...layout,available:Infinity}},{layout:{...layout,extra:true}}])target.postMessage({type:"kanbien.region-settings/v2",template:"navigation-compact",layout,percent:null,sizeRem:null,...patch},location.origin);},layout);
 await region.evaluate((_,layout)=>window.postMessage({type:"kanbien.region-settings/v2",template:"navigation-compact",layout,percent:null,sizeRem:null},location.origin),layout);await expect(region).toHaveAttribute("data-ds-region","hero-half-screen");await expect(page.getByTestId("region-metrics")).toHaveText(before!);
});
test("viewport lab supports named keyboard scrolling, narrow/enlarged content and whole-page scans",async({page},info)=>{
 const frame=await start(page),region=frame.getByTestId("region-template");await selectChoice(page,"Height template","panel-fill-available");await page.getByLabel("Long-content stress",{exact:true}).check();await page.getByLabel("Enlarge specimen text",{exact:true}).check();
 for(const narrow of[false,true]){
  if(narrow){await page.setViewportSize({width:320,height:900});await range(page,"Preview viewport width",320);await page.addStyleTag({content:"html{font-size:200%!important}p{margin-block-end:2em!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}"});await region.evaluate(n=>{const s=n.ownerDocument.createElement("style");s.textContent="html{font-size:200%!important}p{margin-block-end:2em!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}";n.ownerDocument.head.append(s);});}
  await page.getByRole("button",{name:"Hide settings",exact:true}).click();expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);expect(await region.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await region.focus();await region.press("PageDown");await expect.poll(()=>region.evaluate(n=>n.scrollTop)).toBeGreaterThan(0);
  const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]).analyze();writeFileSync(info.outputPath(`region-${narrow?"narrow":"desktop"}-axe.json`),JSON.stringify(result,null,2));expect(result.violations).toEqual([]);if(result.incomplete.length)info.annotations.push({type:"needs-review",description:result.incomplete.map(r=>r.id).join(", ")});
  await page.getByRole("button",{name:"Show settings",exact:true}).click();
 }
 await page.screenshot({path:info.outputPath("region-narrow.png"),fullPage:true});
});
