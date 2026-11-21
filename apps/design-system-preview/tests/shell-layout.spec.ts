import {test,expect,type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {writeFileSync} from "node:fs";
const frame=(page:Page)=>page.frameLocator('iframe[title="Application shell preview"]');
async function start(page:Page,three=false){await page.goto("/?layout=shell");await expect(frame(page).locator("[data-ds-shell]")).toHaveAttribute("data-ds-shell","dashboard");if(!three){await page.getByLabel("Show third panel",{exact:true}).uncheck();await page.getByRole("combobox",{name:"Primary panel side",exact:true}).selectOption("start");}}
test("shell fractions share one24-track parent and fill remaining height in both directions",async({page},info)=>{
 await page.setViewportSize({width:1920,height:1000});await start(page);
 await expect(frame(page).locator("[data-ds-shell]")).toHaveAttribute("data-ds-shell","dashboard");
 const geometry=()=>frame(page).locator(".ds-shell-body").evaluate(n=>{const r=n.getBoundingClientRect();return {width:r.width,height:r.height,slots:Object.fromEntries([...n.children].map(c=>{const x=c.getBoundingClientRect();return[c.getAttribute("data-shell-slot"),{width:x.width,height:x.height,left:x.left,right:x.right,top:x.top}];}))} as {width:number;height:number;slots:Record<string,{width:number;height:number;left:number;right:number;top:number}>};});
 for(const [choice,tracks]of[["quarter",6],["sixth",4],["eighth",3]] as const){
  await page.getByRole("combobox",{name:"Primary panel width",exact:true}).selectOption(choice);
  await expect.poll(async()=>{const g=await geometry();return Math.abs(g.slots["primary-panel"]!.width-g.width*tracks/24);}).toBeLessThan(1);
  const g=await geometry();expect(g.slots["secondary-panel"]!.width).toBeCloseTo(g.width/6,0);expect(g.slots.main!.height).toBeCloseTo(g.height,0);expect(g.slots["primary-panel"]!.height).toBeCloseTo(g.height,0);expect(g.slots["primary-panel"]!.right).toBeCloseTo(g.slots.main!.left,0);
 }
 await page.getByRole("combobox",{name:"Reading direction",exact:true}).selectOption("rtl");await expect(frame(page).locator(".shell-demo-scope")).toHaveAttribute("dir","rtl");
 await expect.poll(async()=>{const g=await geometry();return g.slots["primary-panel"]!.left>g.slots.main!.left&&g.slots["secondary-panel"]!.left<g.slots.main!.left;}).toBe(true);
 await page.screenshot({path:info.outputPath("shell-rtl.png")});
});
test("independent non-modal overlays preserve main width, edits and focus after dismissal",async({page},info)=>{
 await page.setViewportSize({width:1920,height:1000});await start(page);
 const main=frame(page).locator('[data-shell-slot="main"]'),notes=frame(page).getByRole("textbox",{name:"Workspace notes"});
 await notes.fill("Retained workspace note");await notes.evaluate(n=>n.setAttribute("data-retained","yes"));
 await page.getByRole("combobox",{name:"Primary panel behaviour",exact:true}).selectOption("overlay");await page.getByRole("combobox",{name:"Secondary panel behaviour",exact:true}).selectOption("overlay");
 await expect(frame(page).locator('[data-shell-slot="secondary-panel"]')).toHaveAttribute("data-shell-mode","overlay");
 await expect.poll(()=>main.evaluate(n=>Math.abs(n.getBoundingClientRect().width-n.parentElement!.getBoundingClientRect().width))).toBeLessThan(1);
 await page.getByRole("combobox",{name:"Secondary panel side",exact:true}).selectOption("start");
 await expect.poll(()=>main.evaluate(n=>{const p=n.parentElement!.querySelector('[data-shell-slot="primary-panel"]')!.getBoundingClientRect(),s=n.parentElement!.querySelector('[data-shell-slot="secondary-panel"]')!.getBoundingClientRect();return Math.abs(s.left-p.right);})).toBeLessThan(1);
 await expect(page.getByRole("combobox",{name:"Design system",exact:true})).toHaveCount(0);await expect(notes).toHaveValue("Retained workspace note");await expect(notes).toHaveAttribute("data-retained","yes");
 await frame(page).getByRole("button",{name:"Close primary panel",exact:true}).click();await expect(frame(page).locator('[data-shell-slot="primary-panel"]')).toHaveCount(0);await expect(page.getByLabel("Show primary panel",{exact:true})).toBeFocused();await expect(page.getByLabel("Show primary panel",{exact:true})).not.toBeChecked();
 expect(await frame(page).getByRole("dialog").count()).toBe(0);await page.screenshot({path:info.outputPath("shell-overlay.png")});
});
test("toolbar rails are exact parent fractions outside adjacent navigation, with RTL and responsive tool rows",async({page},info)=>{
 await page.setViewportSize({width:1920,height:1000});await start(page);await expect(page.getByRole("combobox",{name:"Design system",exact:true})).toHaveCount(0);
 await page.getByLabel("Show start navigation",{exact:true}).check();await page.getByLabel("Show start toolbar",{exact:true}).check();await page.getByLabel("Show end toolbar",{exact:true}).check();await page.getByLabel("Show end navigation",{exact:true}).check();
 await page.getByRole("combobox",{name:"End toolbar width",exact:true}).selectOption("thirty-second");
 const body=frame(page).locator(".ds-shell-body"),measure=()=>body.evaluate(n=>{const b=n.getBoundingClientRect();return {width:b.width,slots:Object.fromEntries([...n.children].map(c=>{const r=c.getBoundingClientRect();return[c.getAttribute("data-shell-slot"),{width:r.width,left:r.left,right:r.right,top:r.top,bottom:r.bottom}];}))} as {width:number;slots:Record<string,{width:number;left:number;right:number;top:number;bottom:number}>};});
 await expect.poll(async()=>{const m=await measure();return Math.abs(m.slots["toolbar-end"]!.width-m.width/32);}).toBeLessThan(1);
 let m=await measure();expect(m.slots["toolbar-start"]!.width).toBeCloseTo(m.width/24,0);expect(m.slots["toolbar-start"]!.right).toBeCloseTo(m.slots["navigation-start"]!.left,0);expect(m.slots["navigation-end"]!.right).toBeCloseTo(m.slots["toolbar-end"]!.left,0);
 await page.getByRole("combobox",{name:"Reading direction",exact:true}).selectOption("rtl");await expect(frame(page).locator(".shell-demo-scope")).toHaveAttribute("dir","rtl");await expect.poll(async()=>{const x=await measure();return Math.abs(x.slots["toolbar-start"]!.left-x.slots["navigation-start"]!.right);}).toBeLessThan(1);
 await page.screenshot({path:info.outputPath("toolbar-rails.png")});await page.getByRole("button",{name:"Hide settings",exact:true}).click();await page.setViewportSize({width:320,height:1000});
 await expect.poll(async()=>{const x=await measure();return Math.abs(x.slots["toolbar-start"]!.width-x.width)<1&&x.slots["navigation-start"]!.top>=x.slots["toolbar-start"]!.bottom-1;}).toBe(true);
 await frame(page).getByRole("link",{name:"start tools: Workspace",exact:true}).focus();await frame(page).getByRole("link",{name:"start tools: Workspace",exact:true}).press("Tab");await expect(frame(page).getByRole("link",{name:"start tools: Search",exact:true})).toBeFocused();
 const result=await new AxeBuilder({page}).analyze();writeFileSync(info.outputPath("toolbar-narrow-axe.json"),JSON.stringify(result,null,2));expect(result.violations).toEqual([]);
});
test("wide panels use common-parent fractions and reject exhausted reflow or overlay budgets",async({page})=>{
 await page.setViewportSize({width:1920,height:1000});await start(page);await page.getByLabel("Show start navigation",{exact:true}).uncheck();await page.getByLabel("Show secondary panel",{exact:true}).uncheck();const body=frame(page).locator(".ds-shell-body");
 const widths=()=>body.evaluate(n=>({parent:n.getBoundingClientRect().width,panel:n.querySelector('[data-shell-slot="primary-panel"]')!.getBoundingClientRect().width,main:n.querySelector('[data-shell-slot="main"]')!.getBoundingClientRect().width}));
 for(const[choice,fraction]of[["third",1/3],["half",1/2],["two-thirds",2/3],["three-quarters",3/4]] as const){await page.getByRole("combobox",{name:"Primary panel width",exact:true}).selectOption(choice);await expect.poll(async()=>{const x=await widths();return Math.abs(x.panel-x.parent*fraction);}).toBeLessThan(1);}
 await expect(page.getByLabel("Show start toolbar",{exact:true})).toBeDisabled();await page.getByRole("combobox",{name:"Primary panel behaviour",exact:true}).selectOption("overlay");await page.getByLabel("Show secondary panel",{exact:true}).check();await page.getByRole("combobox",{name:"Secondary panel side",exact:true}).selectOption("start");await page.getByRole("combobox",{name:"Secondary panel behaviour",exact:true}).selectOption("overlay");
  await expect(page.getByRole("combobox",{name:"Secondary panel width",exact:true}).locator('option[value="third"]')).toHaveJSProperty("disabled",true);await expect.poll(async()=>{const x=await widths();return Math.abs(x.main-x.parent);}).toBeLessThan(1);
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();await page.setViewportSize({width:320,height:1000});
 await expect.poll(()=>body.evaluate(n=>{const p=n.querySelector('[data-shell-slot="primary-panel"]')!.getBoundingClientRect(),s=n.querySelector('[data-shell-slot="secondary-panel"]')!.getBoundingClientRect();return Math.abs(s.left-p.right);})).toBeLessThan(1);
});
for(const narrow of[false,true])test(`shell reflow, enlarged spacing and named keyboard scrolling: ${narrow?"narrow":"desktop"}`,async({page},info)=>{
 await start(page);await page.getByLabel("Long shell content",{exact:true}).check();await page.getByRole("button",{name:"Hide settings",exact:true}).click();
 const main=frame(page).locator('[data-shell-slot="main"]');await main.focus();await main.press("PageDown");await expect.poll(()=>main.evaluate(n=>n.scrollTop)).toBeGreaterThan(0);
  if(narrow){await page.setViewportSize({width:320,height:1000});const override="html{font-size:200%!important}p{margin-block-end:2em!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}";await page.addStyleTag({content:override});await main.evaluate((n,css)=>{const s=n.ownerDocument.createElement("style");s.textContent=css;n.ownerDocument.head.append(s);},override);
   await expect.poll(()=>main.evaluate(n=>{const b=n.parentElement!.getBoundingClientRect(),r=n.getBoundingClientRect(),nav=n.parentElement!.querySelector('[data-shell-slot="primary-panel"]')!.getBoundingClientRect();return Math.abs(b.width-r.width)<1&&r.top>=nav.bottom-1;})).toBe(true);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);expect(await main.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  const result=await new AxeBuilder({page}).analyze();writeFileSync(info.outputPath(narrow?"shell-narrow-axe.json":"shell-desktop-axe.json"),JSON.stringify(result,null,2));expect(result.violations).toEqual([]);
 await page.screenshot({path:info.outputPath("shell-narrow.png")});
});
test("shell frame rejects spoofed/malformed settings and original region lab remains available",async({page})=>{
 await start(page);const shell=frame(page).locator("[data-ds-shell]");
 await shell.evaluate(()=>window.postMessage({type:"kanbien.shell-settings/v1",template:"dashboard",policy:{},design:"design-one",direction:"ltr",longContent:false},location.origin));await expect(shell).toHaveAttribute("data-ds-shell","dashboard");
 await page.evaluate(()=>{const target=document.querySelector<HTMLIFrameElement>("iframe")!.contentWindow!;for(const policy of[{},null,{schema:"SENSITIVE_CANARY"}])target.postMessage({type:"kanbien.shell-settings/v1",template:"dashboard",policy,design:"design-one",direction:"ltr",longContent:false},location.origin);});await expect(shell).toHaveAttribute("data-ds-shell","dashboard");
 await page.getByRole("combobox",{name:"Layout specimen",exact:true}).selectOption("regions");await expect(page.getByRole("combobox",{name:"Design system",exact:true})).toHaveCount(0);const regions=page.frameLocator('iframe[title="Layout preview"]');await expect(regions.getByTestId("region-template")).toHaveAttribute("data-ds-region","hero-half-screen");await page.getByRole("combobox",{name:"Composition",exact:true}).selectOption("four");await expect(regions.getByTestId("primary-specimen").locator("[data-ds-grid]")).toHaveAttribute("data-composition","four");
});
test("short viewports keep a reachable middle and hidden-tools overlay dismissal restores visible focus",async({page})=>{
 await page.setViewportSize({width:1440,height:340});await start(page);
 await page.getByLabel("bottom navigation",{exact:true}).check();await page.getByRole("combobox",{name:"Primary panel behaviour",exact:true}).selectOption("overlay");
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();
 const shell=frame(page).locator("[data-ds-shell]");
 await expect.poll(()=>shell.evaluate(n=>{const body=n.querySelector(".ds-shell-body")!.getBoundingClientRect();return body.height>=Math.min(12*parseFloat(getComputedStyle(document.documentElement).fontSize),innerHeight)-1;})).toBe(true);
 expect(await shell.evaluate(()=>document.documentElement.scrollHeight>innerHeight)).toBe(true);
 await frame(page).getByRole("button",{name:"Close primary panel",exact:true}).click();await expect(page.getByRole("button",{name:"Show settings",exact:true})).toBeFocused();
});


test("ordered panels let an interposed squeeze panel separate overlays, with relative controls and RTL",async({page},info)=>{
 await page.setViewportSize({width:1920,height:1000});await start(page,true);
 await expect(page.getByRole("combobox",{name:"Shell template",exact:true}).locator('option[value="workspace"]')).toHaveCount(0);
 for(const name of["Primary panel","Secondary panel","Third panel"])await page.getByRole("combobox",{name:name+" side",exact:true}).selectOption("start");
 const notes=frame(page).getByRole("textbox",{name:"Workspace notes"});await notes.fill("Retained across three-panel rearrangement");await notes.evaluate(n=>n.setAttribute("data-retained","yes"));
 await page.getByRole("combobox",{name:"Primary panel behaviour",exact:true}).selectOption("overlay");await page.getByRole("combobox",{name:"Secondary panel behaviour",exact:true}).selectOption("overlay");
 const move=page.getByRole("button",{name:"Move third panel left",exact:true});await move.focus();await move.press("Enter");await expect(move).toBeFocused();
 const body=frame(page).locator(".ds-shell-body"),measure=()=>body.evaluate(n=>{const b=n.getBoundingClientRect();return {width:b.width,slots:Object.fromEntries([...n.children].map(c=>{const r=c.getBoundingClientRect();return[c.getAttribute("data-shell-slot"),{left:r.left,right:r.right,width:r.width}];}))};});
 await expect.poll(async()=>{const x=await measure();return Math.abs(x.slots["tertiary-panel"]!.left-x.slots["primary-panel"]!.right)+Math.abs(x.slots["secondary-panel"]!.left-x.slots["tertiary-panel"]!.right);}).toBeLessThan(1);
 let g=await measure();expect(g.slots.main!.width).toBeCloseTo(g.width*20/24,0);
 expect(await body.locator('[data-shell-slot]').evaluateAll(ns=>ns.map(n=>n.getAttribute("data-shell-slot")))).toEqual(["primary-panel","tertiary-panel","secondary-panel","main"]);
 await page.getByRole("combobox",{name:"Third panel relative to secondary panel",exact:true}).selectOption("right");await expect.poll(async()=>{const x=await measure();return Math.abs(x.slots["secondary-panel"]!.left-x.slots["primary-panel"]!.right);}).toBeLessThan(1);
 await page.getByRole("combobox",{name:"Third panel relative to secondary panel",exact:true}).selectOption("left");await page.getByRole("combobox",{name:"Reading direction",exact:true}).selectOption("rtl");await expect(frame(page).locator(".shell-demo-scope")).toHaveAttribute("dir","rtl");
 await expect.poll(async()=>{const x=await measure();return Math.abs(x.slots["tertiary-panel"]!.right-x.slots["primary-panel"]!.left)+Math.abs(x.slots["secondary-panel"]!.right-x.slots["tertiary-panel"]!.left);}).toBeLessThan(1);
 await expect(notes).toHaveValue("Retained across three-panel rearrangement");await expect(notes).toHaveAttribute("data-retained","yes");await page.screenshot({path:info.outputPath("three-panel-interposed-rtl.png")});
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();await page.setViewportSize({width:320,height:1000});
 await expect.poll(async()=>{const x=await measure();return Math.abs(x.slots["primary-panel"]!.left-x.slots["secondary-panel"]!.right);}).toBeLessThan(1);
 expect(await body.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await frame(page).getByRole("button",{name:"Close secondary panel",exact:true}).click();await expect(frame(page).locator('[data-shell-slot="secondary-panel"]')).toHaveCount(0);await expect(page.getByRole("button",{name:"Show settings",exact:true})).toBeFocused();
});
test("drag reorder and button alternatives preserve panel identities and shared DOM order",async({page})=>{
 await page.setViewportSize({width:1920,height:1000});await start(page,true);
 await page.locator('[data-panel-order="tertiary-panel"]').dragTo(page.locator('[data-panel-order="secondary-panel"]'));
 await expect.poll(()=>page.locator('[data-panel-order]').evaluateAll(ns=>ns.map(n=>n.getAttribute("data-panel-order")))).toEqual(["primary-panel","tertiary-panel","secondary-panel"]);
 const body=frame(page).locator(".ds-shell-body");await expect.poll(()=>body.locator('[data-shell-slot]').evaluateAll(ns=>ns.map(n=>n.getAttribute("data-shell-slot")))).toEqual(["main","primary-panel","tertiary-panel","secondary-panel"]);
 await page.getByRole("button",{name:"Move third panel right",exact:true}).click();await expect.poll(()=>body.locator('[data-shell-slot]').evaluateAll(ns=>ns.map(n=>n.getAttribute("data-shell-slot")))).toEqual(["main","primary-panel","secondary-panel","tertiary-panel"]);
});
test("three-panel overlap chains preserve main and reset orphaned neighbours on dismissal",async({page})=>{
 await page.setViewportSize({width:1920,height:1000});await start(page,true);
 for(const name of["Primary panel","Secondary panel","Third panel"])await page.getByRole("combobox",{name:name+" behaviour",exact:true}).selectOption("overlay");
 await page.getByRole("combobox",{name:"Secondary panel overlay placement",exact:true}).selectOption("over-previous");await page.getByRole("combobox",{name:"Primary panel overlay placement",exact:true}).selectOption("over-previous");
 const body=frame(page).locator(".ds-shell-body");await expect.poll(()=>body.evaluate(n=>{const p=n.querySelector('[data-shell-slot="primary-panel"]')!.getBoundingClientRect(),s=n.querySelector('[data-shell-slot="secondary-panel"]')!.getBoundingClientRect(),t=n.querySelector('[data-shell-slot="tertiary-panel"]')!.getBoundingClientRect();return Math.abs(p.right-s.right)+Math.abs(s.right-t.right);})).toBeLessThan(1);
 await expect.poll(()=>body.evaluate(n=>Math.abs(n.getBoundingClientRect().width-n.querySelector('[data-shell-slot="main"]')!.getBoundingClientRect().width))).toBeLessThan(1);
 // Primary is the inward/top panel; after it closes the next layer is reachable.
 await frame(page).getByRole("button",{name:"Close primary panel",exact:true}).click();await frame(page).getByRole("button",{name:"Close secondary panel",exact:true}).click();await frame(page).getByRole("button",{name:"Close third panel",exact:true}).click();await expect(body.locator('[data-shell-slot$="panel"]')).toHaveCount(0);
});
