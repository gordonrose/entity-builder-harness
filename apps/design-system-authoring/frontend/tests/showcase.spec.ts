import {selectChoice} from './fixtures/design-authoring';
import {test,expect,type Page} from "./fixtures/design-authoring";
import AxeBuilder from "@axe-core/playwright";import {writeFileSync} from "node:fs";
import {chooseTheme,openDesign,waitForDesign} from './fixtures/design-authoring';
const scope=(page:Page)=>page.locator("#showcase-content [data-ds-layout-direction]");
async function start(page:Page){
 test.setTimeout(90000);await openDesign(page,"/showcase");await expect(scope(page)).toHaveAttribute("data-ds-layout-direction","neutral",{timeout:30000});
 const menu=page.locator('dialog#showcase-menu[open]');
 if(await menu.isVisible())await menu.getByRole('button',{name:'Close showcase',exact:true}).click();
 else await page.getByRole('button',{name:'Hide menu',exact:true}).click();
 await selectChoice(page,'Colour source','catalogue');await selectChoice(page,'Reference direction','neutral');
}
for(const id of["neutral","minimalist","maximalist","historical","futuristic","playful"])test("coherent typography colour and both layouts: "+id,async({page},info)=>{
 await start(page);await page.getByRole("combobox",{name:"Reference direction",exact:true}).selectOption(id);
 for(const variant of["editorial","campaign"]){await page.getByRole("combobox",{name:"Layout variant",exact:true}).selectOption(variant);await expect(scope(page)).toHaveAttribute("data-ds-layout-direction",id);await expect(scope(page)).toHaveAttribute("data-ds-layout-variant",variant);await expect(page.locator("#showcase-content [data-ds-colour-recipe]")).toHaveAttribute("data-ds-colour-recipe",id==="neutral"?"neutral--slate-copper":id+"--near-white");await expect(page.getByRole("heading",{level:1})).toHaveText("Make room for possibility.");
  const metrics=await scope(page).evaluate(n=>({space:getComputedStyle(n).getPropertyValue("--ds-page-section-space"),wide:getComputedStyle(n).getPropertyValue("--ds-container-maximum-wide"),font:getComputedStyle(n.querySelector("h1")!).fontFamily,heroMinimum:getComputedStyle(n.querySelector('[data-page-section="hero"]')!).minBlockSize}));expect(parseFloat(metrics.space)).toBeGreaterThan(0);expect(parseFloat(metrics.wide)).toBeGreaterThan(0);expect(metrics.font).not.toBe("");expect(parseFloat(metrics.heroMinimum)).toBeGreaterThan(0);writeFileSync(info.outputPath(variant+"-metrics.json"),JSON.stringify(metrics,null,2));
 }
 await page.screenshot({path:info.outputPath(id+"-campaign.png")});
});
test("opposite layouts actually alter whitespace, reading width and hero proportions",async({page})=>{
 await page.setViewportSize({width:1920,height:1000});await start(page);
 const metrics=()=>scope(page).evaluate(n=>({space:parseFloat(getComputedStyle(n).getPropertyValue("--ds-page-section-space")),hero:parseFloat(getComputedStyle(n.querySelector('[data-page-section="hero"]')!).minBlockSize),reading:n.querySelector('[aria-labelledby="showcase-story"] .ds-page-section-content')!.getBoundingClientRect().width,font:getComputedStyle(n.querySelector('h1')!).fontFamily,palette:n.closest('[data-ds-colour-family]')!.getAttribute("data-ds-colour-family")}));
 await selectChoice(page,"Reference direction","minimalist");await expect(scope(page)).toHaveAttribute("data-ds-layout-direction","minimalist");const minimal=await metrics();
 await selectChoice(page,"Reference direction","maximalist");await expect(scope(page)).toHaveAttribute("data-ds-layout-direction","maximalist");const maximal=await metrics();expect(minimal.space).toBeGreaterThan(maximal.space);expect(minimal.hero).toBeLessThan(maximal.hero);expect(minimal.reading).toBeLessThan(maximal.reading);expect(minimal.font).not.toBe(maximal.font);expect(minimal.palette).not.toBe(maximal.palette);
});
test("pairing, theme, direction and layout switches retain notes and settings focus",async({page})=>{
 await start(page);const notes=page.getByRole("textbox",{name:"Your notes",exact:true});await notes.fill("Keep this note through every design change");await notes.evaluate(n=>n.setAttribute("data-retained","yes"));
 const pairs=page.getByRole("combobox",{name:"Font pairing",exact:true}),other=await pairs.locator("option").nth(1).getAttribute("value");if(!other)throw Error("Expected eligible alternate pairing");await pairs.focus();await pairs.selectOption(other);await expect(pairs).toBeFocused();
 for(const theme of["dark","desert","light"]){await chooseTheme(page,theme);await expect(page.locator("#showcase-content [data-ds-colour-theme]")).toHaveAttribute("data-ds-colour-theme",theme);}
 await selectChoice(page,"Reference direction","historical");await selectChoice(page,"Layout variant","editorial");await expect(notes).toHaveValue("Keep this note through every design change");await expect(notes).toHaveAttribute("data-retained","yes");
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();await expect(page.getByRole("complementary",{name:"Showcase settings"})).toHaveCount(0);await page.getByRole("button",{name:"Show settings",exact:true}).click();await expect(page.getByRole("combobox",{name:"Layout variant",exact:true})).toHaveValue("editorial");
});
for(const theme of["light","dark","desert"])test("whole showcase keyboard, reflow and enlarged spacing: "+theme,async({page},info)=>{
 await start(page);await chooseTheme(page,theme);await page.getByRole("combobox",{name:"Reference direction",exact:true}).selectOption(theme==="light"?"maximalist":"historical");
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();await page.setViewportSize({width:320,height:1000});await page.addStyleTag({content:"html{font-size:200%!important}p{margin-block-end:2em!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}"});
 const main=page.getByRole('main',{name:'Combined design showcase'});await main.focus();await expect(main).toBeFocused();await page.keyboard.press('Tab');await expect(main.getByRole('link',{name:'Explore an idea',exact:true})).toBeFocused();
 const overflow=await main.evaluate(n=>{const bounds=n.getBoundingClientRect();return{document:document.documentElement.scrollWidth-innerWidth,main:n.scrollWidth-n.clientWidth,bounds:{left:bounds.left,right:bounds.right,width:bounds.width},nodes:[...n.querySelectorAll('*')].flatMap(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width&&r.right>bounds.right+.5?[{tag:e.tagName,class:e.className,left:r.left,right:r.right,width:r.width,box:s.boxSizing,padding:s.padding,border:s.borderWidth}]:[];}).slice(0,12)};});
 expect(overflow.document,JSON.stringify(overflow)).toBeLessThanOrEqual(1);expect(overflow.main,JSON.stringify(overflow)).toBeLessThanOrEqual(1);
 const result=await new AxeBuilder({page}).analyze();writeFileSync(info.outputPath(theme+"-axe.json"),JSON.stringify(result,null,2));expect(result.violations).toEqual([]);await page.screenshot({path:info.outputPath(theme+"-narrow.png")});
});

test("hero side-aligned text sits at bottom and only centered text sits in middle",async({page},info)=>{
 await start(page);const hero=page.locator('[data-page-section="hero"]');await expect(hero).toHaveAttribute("data-page-text-align","start");const measurements=[];
 // Shared SSR tests cover the prop-to-attribute mapping; exercise its CSS states here.
 for(const dir of["ltr","rtl"])for(const align of["start","end","left","right","center"]){
  await hero.evaluate((n,state)=>{n.setAttribute("dir",state.dir);n.setAttribute("data-page-text-align",state.align);},{dir,align});
  const m=await hero.evaluate(n=>{const h=n.getBoundingClientRect(),c=n.querySelector(".ds-page-shell")!.getBoundingClientRect(),css=getComputedStyle(n);return {top:h.top,bottom:h.bottom,contentTop:c.top,contentBottom:c.bottom,padding:parseFloat(css.paddingBottom),textAlign:getComputedStyle(n.querySelector("h1")!).textAlign};});
  expect(m.textAlign).toBe(align);if(align==="center")expect(Math.abs((m.contentTop+m.contentBottom)/2-(m.top+m.bottom)/2)).toBeLessThan(1);else expect(Math.abs(m.contentBottom-(m.bottom-m.padding))).toBeLessThan(1);measurements.push({dir,align,...m});
 }writeFileSync(info.outputPath("hero-alignment.json"),JSON.stringify(measurements,null,2));
});
test("hero alignment preserves growing content at narrow enlarged sizes",async({page})=>{
 await start(page);await page.getByRole("button",{name:"Hide settings",exact:true}).click();await page.setViewportSize({width:320,height:480});await page.addStyleTag({content:"html{font-size:200%!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-block-end:2em!important}"});
 const hero=page.locator('[data-page-section="hero"]');for(const align of["right","center"]){await hero.evaluate((n,a)=>n.setAttribute("data-page-text-align",a),align);const m=await hero.evaluate(n=>({overflow:n.scrollHeight-n.clientHeight,height:n.getBoundingClientRect().height,content:n.querySelector(".ds-page-shell")!.getBoundingClientRect().height,padding:parseFloat(getComputedStyle(n).paddingTop)+parseFloat(getComputedStyle(n).paddingBottom)}));expect(m.overflow).toBeLessThanOrEqual(1);expect(m.height).toBeGreaterThanOrEqual(m.content+m.padding-1);expect(await page.getByRole("main").evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);}
});

for(const width of[1920,1280,390])test("story composition has a common spine and subordinate hierarchy: "+width,async({page},info)=>{
 await page.setViewportSize({width,height:1000});await start(page);await page.getByRole("button",{name:"Hide settings",exact:true}).click();await page.evaluate(()=>document.fonts.ready);
 const metrics=await scope(page).evaluate(n=>{const rect=(s:string)=>n.querySelector(s)!.getBoundingClientRect(),size=(s:string)=>parseFloat(getComputedStyle(n.querySelector(s)!).fontSize),h1=rect("h1"),intro=rect("#showcase-story"),section=rect("#showcase-principles"),reading=rect('[data-page-section="intro"] .ds-page-section-content'),frame=rect('[data-page-section="intro"] .ds-page-content'),paragraph=rect('[data-page-section="intro"] .ds-type--paragraph');return {heroStart:h1.left,introStart:intro.left,sectionStart:section.left,reading:reading.width,frame:frame.width,heroSize:size("h1"),sectionSize:size("#showcase-story"),cardSize:size(".ds-page-card h3"),bodySize:size('[data-page-section="intro"] .ds-type--paragraph'),headingGap:paragraph.top-intro.bottom};});
 expect(Math.abs(metrics.heroStart-metrics.introStart)).toBeLessThan(1);expect(Math.abs(metrics.heroStart-metrics.sectionStart)).toBeLessThan(1);expect(metrics.reading).toBeLessThanOrEqual(metrics.frame);expect(metrics.heroSize/metrics.sectionSize).toBeGreaterThanOrEqual(1.5);expect(metrics.sectionSize).toBeGreaterThanOrEqual(metrics.cardSize);expect(metrics.cardSize).toBeGreaterThan(metrics.bodySize);expect(metrics.headingGap).toBeGreaterThanOrEqual(16);expect(metrics.headingGap).toBeLessThanOrEqual(32);expect(await page.getByRole("main").evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);
 writeFileSync(info.outputPath("composition.json"),JSON.stringify(metrics,null,2));await page.screenshot({path:info.outputPath("opening.png")});await page.getByRole("heading",{name:"A clearer starting point.",exact:true}).scrollIntoViewIfNeeded();await page.screenshot({path:info.outputPath("story.png")});
});
