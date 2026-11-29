import {openDesign,waitForDesign,closeCatalogueMenu} from './fixtures/design-authoring';
import {test,expect,type Page,type Locator} from "./fixtures/design-authoring";
import {fontAssets,fontPersonality,selectFontCandidates,typographyCalibrations,type PersonalityRole,type PersonalityEndpoint} from "@kanbien/design-catalogue";

const row=(page:Page,label:string)=>page.getByRole("region",{name:label+" specimen",exact:true});
test('title and subtitle sit with the heading hierarchy rather than beside the banner',async({page})=>{
 await openDesign(page,'/typography?direction=neutral');
 const hierarchy=page.getByRole('region',{name:'Heading hierarchy',exact:true});
 await expect(hierarchy.getByRole('region',{name:'Title specimen',exact:true})).toHaveCount(1);
 await expect(hierarchy.getByRole('region',{name:'Subtitle specimen',exact:true})).toHaveCount(1);
 expect(await hierarchy.locator(':scope > section').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-label')))).toEqual([
  'Title specimen','Subtitle specimen','Heading 1 specimen','Heading 2 specimen','Heading 3 specimen','Heading 4 specimen','Heading 5 specimen','Heading 6 specimen',
 ]);
 const labels=await page.getByTestId('typography-sheet').locator('.type-workbench-row').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-label')));
 expect(labels.slice(0,3)).toEqual(['Banner specimen','Eyebrow specimen','Paragraph specimen']);
 expect(labels.indexOf('Title specimen')).toBeGreaterThan(labels.indexOf('Helper text specimen'));
 await expect(row(page,'Title').getByRole('button',{name:'Next Title font',exact:true})).toBeEnabled();
});
const specimen=(page:Page,role:string)=>page.getByTestId("typography-sheet").locator('[data-typography-role="'+role+'"]').first();
async function controls(page:Page,label:string) {
 const group=row(page,label).getByRole("group",{name:label+" font alternatives",exact:true});
 await expect(group).toHaveAttribute("data-font-controls","ready");return group;
}
async function cycleTo(page:Page,label:string,id:string) {
 const group=await controls(page,label),next=group.getByRole("button",{name:"Next "+label+" font",exact:true});
 for(let index=0;index<=240;index++) {
  const before=await group.getAttribute("data-selected-font");if(before===id)return;
  await expect(next).toBeEnabled();await next.click();await expect(group).not.toHaveAttribute("data-selected-font",before!);
 }
 throw Error("Requested font is outside the bounded eligible cycle");
}
async function metrics(target:Locator) {
 return target.evaluate(node=>{const s=getComputedStyle(node);return {
  family:s.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""),weight:s.fontWeight,
  style:s.fontStyle,size:s.fontSize,leading:s.lineHeight,tracking:s.letterSpacing,
 };});
}
function candidates(role:PersonalityRole,direction="neutral",conditioned=false) {
 const anchor=typographyCalibrations.find(anchor=>anchor.id===direction)!;
 const starting=anchor.roles[role].font;
 const result=selectFontCandidates(fontPersonality,fontAssets,{endpoint:direction==="neutral"?"conventional":direction as PersonalityEndpoint,
  role,minimumFit:direction==="neutral"?0:75,includeRestrictedDisplay:role==="banner"&&conditioned});
 if(!result.ok)throw Error("Expected valid assessed query");
 const allowed=new Set<string>(anchor.pairings.map(pairing=>pairing.roles[role].font));
 const choices=result.candidates.filter(font=>font.id!==starting&&(direction!=="neutral"||allowed.has(font.id)));
 if(direction==="neutral")choices.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 return choices;
}
async function rationale(page:Page) {
 const panel=page.getByText("Direction & rationale",{exact:true}).locator("..");
 if(await panel.getAttribute("open")===null)await panel.locator("summary").click();return panel;
}

test("spectra disclosure starts closed and preserves keyboard values across collapse and sidebar hide",async({page})=>{
 await openDesign(page,"/typography?direction=neutral");
 const panel=page.getByTestId("spectra-panel"),summary=panel.locator("summary");
 await expect(panel).not.toHaveAttribute("open","");await expect(page.getByRole("slider")).toHaveCount(0);
 await summary.focus();await summary.press("Enter");await expect(page.getByRole("slider")).toHaveCount(9);
 const slider=page.getByRole("slider").first();await slider.focus();await slider.press("End");
 const direction=await page.getByLabel("Reference direction",{exact:true}).inputValue();
 await summary.click();await expect(page.getByRole("slider")).toHaveCount(0);await summary.press("Enter");
 await expect(slider).toHaveValue("2");
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();await page.getByRole("button",{name:"Show settings",exact:true}).click();
 if(await panel.getAttribute("open")===null)await summary.click();await expect(slider).toHaveValue("2");await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue(direction);
});

test("compact previous-next buttons share the category line, with no Brand, dropdown or inline Details",async({page})=>{
 await openDesign(page,"/typography?direction=neutral");
 for(const label of ["Banner","Title","Eyebrow","Subtitle","Paragraph","Quote","Caption","Helper text","Heading 1","Inline styling"]) {
  const group=await controls(page,label);await expect(group.getByRole("button")).toHaveCount(2);await expect(group).toHaveText("");
  await expect(row(page,label).getByRole("combobox")).toHaveCount(0);await expect(row(page,label).locator("details")).toHaveCount(0);
  const header=row(page,label).locator(".type-workbench-row-heading");
  expect((await header.boundingBox())!.height).toBeLessThanOrEqual(60);
  expect((await group.boundingBox())!.y).toBeGreaterThanOrEqual((await header.boundingBox())!.y);
 }
 await expect(row(page,"Brand")).toHaveCount(0);await expect(row(page,"Code").getByRole("button")).toHaveCount(0);
 for(const level of [2,3,4,5,6])await expect(row(page,"Heading "+level).getByRole("button")).toHaveCount(0);
 const group=await controls(page,"Banner"),next=group.getByRole("button",{name:"Next Banner font",exact:true});
 await next.focus();await next.press("Enter");await expect(next).toBeFocused();await expect(group).not.toHaveAttribute("data-selected-font","");
 const previous=group.getByRole("button",{name:"Previous Banner font",exact:true});await previous.focus();await previous.press("Space");
 await expect(previous).toBeFocused();await expect(group).toHaveAttribute("data-selected-font","");
});

test("arrow cycles use exact neutral registered alternatives and strong direction-role matches without broadening",async({page})=>{
 await openDesign(page,"/typography?direction=neutral");
 for(const [label,role]of [["Banner","banner"],["Title","heading"],["Eyebrow","interface"],["Paragraph","reading"]] as const) {
  const group=await controls(page,label),expected=candidates(role);
  for(const font of expected){await group.getByRole("button",{name:"Next "+label+" font",exact:true}).click();await expect(group).toHaveAttribute("data-selected-font",font.id);}
  await group.getByRole("button",{name:"Next "+label+" font",exact:true}).click();await expect(group).toHaveAttribute("data-selected-font","");
  await group.getByRole("button",{name:"Previous "+label+" font",exact:true}).click();await expect(group).toHaveAttribute("data-selected-font",expected.at(-1)!.id);
  await group.getByRole("button",{name:"Next "+label+" font",exact:true}).click();await expect(group).toHaveAttribute("data-selected-font","");
 }
 await page.getByLabel("Reference direction",{exact:true}).selectOption("futuristic");
 const group=await controls(page,"Banner");
 for(const font of candidates("banner","futuristic")) {
  await group.getByRole("button",{name:"Next Banner font",exact:true}).click();await expect(group).toHaveAttribute("data-selected-font",font.id);
  expect(font.match.score).toBeGreaterThanOrEqual(75);
 }
 const body=await controls(page,"Paragraph"),before=await metrics(specimen(page,"paragraph"));
 await expect(body.getByRole("button")).toHaveCount(2);
 for(const button of await body.getByRole("button").all()){await expect(button).toBeDisabled();await expect(button).toHaveAttribute("title","No assessed alternatives match this direction and role");}
 expect(await metrics(specimen(page,"paragraph"))).toEqual(before);
});

test("combined changes isolate roles and Heading 1 inherits to all levels without changing sizes or spacing",async({page})=>{
 await openDesign(page,"/typography?direction=neutral");
 const original:Record<string,Awaited<ReturnType<typeof metrics>>>={};
 for(const role of ["banner","title","eyebrow","paragraph","heading-1","heading-2","heading-3","heading-4","heading-5","heading-6","subtitle","quote","caption","code"])
  original[role]=await metrics(specimen(page,role));
 const originalId=await page.getByTestId("typography-sheet").getAttribute("data-ds-calibration");
 for(const [label,role,eligibility]of [["Banner","banner","banner"],["Title","title","heading"],["Eyebrow","eyebrow","interface"],["Paragraph","paragraph","reading"],["Heading 1","heading-1","heading"]] as const) {
  const font=candidates(eligibility)[0]!;await cycleTo(page,label,font.id);
  const family=fontAssets.find(asset=>asset.id===font.id)!.family;
  expect(await metrics(specimen(page,role))).toMatchObject({family,weight:String(font.instance.weight),style:font.instance.style,size:original[role]!.size,leading:original[role]!.leading});
  await expect(row(page,label).locator(".type-workbench-label small")).toContainText(family);
 }
 const body=await metrics(specimen(page,"paragraph"));
 for(const kind of ["ordered","unordered"])expect((await metrics(page.getByTestId("workbench-"+kind+"-list").locator(".ds-list-scope").first())).family).toBe(body.family);
 expect((await metrics(page.getByTestId("workbench-inline-styles"))).family).toBe(body.family);
 for(const role of ["subtitle","quote","caption","code"])expect(await metrics(specimen(page,role))).toEqual(original[role]);
 const heading=await metrics(specimen(page,"heading-1"));
 for(const level of [2,3,4,5,6])expect(await metrics(specimen(page,"heading-"+level))).toMatchObject({family:heading.family,weight:heading.weight,style:heading.style,size:original["heading-"+level]!.size,leading:original["heading-"+level]!.leading});
 await expect(page.getByTestId("typography-sheet")).toHaveAttribute("data-ds-calibration",originalId!);
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
 await cycleTo(page,"Heading 1","");for(const level of [1,2,3,4,5,6])expect(await metrics(specimen(page,"heading-"+level))).toEqual(original["heading-"+level]);
 await expect(row(page,"Banner")).toContainText("experimenting");
});

test("restricted Banner remains opt-in behind sidebar rationale and is removed when disabled",async({page})=>{
 await openDesign(page,"/typography?direction=romantic");const original=await metrics(specimen(page,"banner"));
 const checkbox=page.getByRole("checkbox",{name:"Include restricted short-large display fonts",includeHidden:true});await expect(checkbox).toBeHidden();
 expect(candidates("banner","romantic").some(font=>font.id==="alex-brush")).toBe(false);
 const panel=await rationale(page);await checkbox.check();await cycleTo(page,"Banner","alex-brush");
 await expect(panel).toContainText("restricted display");await expect(panel).toContainText("Alex Brush");
 expect((await metrics(specimen(page,"banner"))).family).toBe("Alex Brush");
 await page.getByRole("link",{name:"Font candidates",exact:true}).click();await page.getByRole("link",{name:"Coordinated pairings",exact:true}).click();
 await expect(await controls(page,"Banner")).toHaveAttribute("data-selected-font","alex-brush");await rationale(page);await expect(checkbox).toBeChecked();
 await checkbox.uncheck();await expect(await controls(page,"Banner")).toHaveAttribute("data-selected-font","");expect(await metrics(specimen(page,"banner"))).toEqual(original);
 await expect(page.getByTestId("font-experiment-notice")).toHaveCount(0);
});

test("all restore, view retention, pairing/direction and reload resets remain explicit",async({page})=>{
 await openDesign(page,"/typography?direction=neutral");const reading=candidates("reading")[0]!.id;
 await cycleTo(page,"Banner",candidates("banner")[0]!.id);await cycleTo(page,"Paragraph",reading);
 await cycleTo(page,"Banner","");await expect(await controls(page,"Paragraph")).toHaveAttribute("data-selected-font",reading);
 await page.getByRole("link",{name:"Font candidates",exact:true}).click();await page.getByRole("link",{name:"Coordinated pairings",exact:true}).click();
 await expect(await controls(page,"Paragraph")).toHaveAttribute("data-selected-font",reading);
 await page.getByRole("button",{name:"Restore starting pairing",exact:true}).click();await expect(page.getByTestId("font-experiment-notice")).toHaveCount(0);
 await row(page,"Paragraph").getByRole("button",{name:"Next Paragraph font",exact:true}).click();await page.getByLabel("Font pairing",{exact:true}).selectOption("1");
 await expect(await controls(page,"Paragraph")).toHaveAttribute("data-selected-font","");
 await row(page,"Paragraph").getByRole("button",{name:"Next Paragraph font",exact:true}).click();await page.getByLabel("Reference direction",{exact:true}).selectOption("historical");
 await expect(await controls(page,"Paragraph")).toHaveAttribute("data-selected-font","");await expect(page.getByTestId("font-experiment-notice")).toHaveCount(0);
 await page.getByLabel("Reference direction",{exact:true}).selectOption("neutral");await cycleTo(page,"Paragraph",reading);await page.reload();await waitForDesign(page);
 await expect(page.getByTestId("font-experiment-notice")).toHaveCount(0);await expect(await controls(page,"Paragraph")).toHaveAttribute("data-selected-font","");
});

test("arrow controls do not eagerly load catalogue faces; failed chosen faces recover on restoration",async({page})=>{
 const delivered:string[]=[];page.on("response",response=>{if(/\.woff2(?:\?|$)/.test(response.url()))delivered.push(response.url());});
 await openDesign(page,"/typography?direction=neutral");await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");await controls(page,"Paragraph");
 expect(delivered.length).toBeLessThan(10);expect(delivered.some(url=>url.includes("source-serif-4"))).toBe(false);
 await page.route("**/*source-serif-4*.woff2",route=>route.abort());await cycleTo(page,"Paragraph","source-serif-4");
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","failed");
 await expect(specimen(page,"paragraph")).toContainText("Bring your ideas together");
 await cycleTo(page,"Paragraph","");await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
 await page.unroute("**/*source-serif-4*.woff2");await page.reload();await waitForDesign(page);await cycleTo(page,"Paragraph","source-serif-4");
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
});

for(const width of [320,1440])test("same-line arrows remain contained with enlarged RTL text at "+width,async({page},info)=>{
 await page.setViewportSize({width,height:1000});await openDesign(page,"/typography?direction=neutral");await closeCatalogueMenu(page);await cycleTo(page,"Banner","onest");
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
 await row(page,"Banner").scrollIntoViewIfNeeded();await page.screenshot({path:info.outputPath("font-arrows-"+width+".png")});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.evaluate(()=>{document.documentElement.dir="rtl";document.documentElement.style.fontSize="200%";});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await row(page,"Banner").scrollIntoViewIfNeeded();await page.screenshot({path:info.outputPath("font-arrows-"+width+"-rtl-enlarged.png")});
});
