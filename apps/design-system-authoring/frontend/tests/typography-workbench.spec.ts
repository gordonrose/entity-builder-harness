import { test, expect } from "@playwright/test";
import {typographyRoles} from "@kanbien/design-system";
import {artDirection,typographyCalibrations} from "@kanbien/design-catalogue";


test("one public typography page has nineteen cases, nine spectra and the full specimen", async ({page}) => {
  await page.goto("/typography");
  const choices = page.getByLabel("Reference direction", {exact:true});
  await expect(choices.locator("option")).toHaveCount(19);
  await expect(page.getByTestId("spectra-panel")).not.toHaveAttribute("open","");
  await page.getByTestId("spectra-panel").locator("summary").click();
  await expect(page.getByRole("slider")).toHaveCount(9);
  await expect(page.getByRole("link", {name:"Art direction",exact:true})).toHaveCount(0);
  await expect(page.getByRole("link", {name:"Typography",exact:true})).toHaveAttribute("aria-current","page");
  const sheet = page.getByTestId("typography-sheet");
  for (const role of typographyRoles) await expect(sheet.locator('[data-typography-role="'+role+'"]').first()).toBeVisible();
  for (const kind of ["ordered","unordered"] as const) {
    const lists = sheet.getByTestId("workbench-"+kind+"-list").locator("[data-list-marker]");
    const expected = kind === "ordered" ? ["decimal","lower-alpha","lower-roman","decimal","lower-alpha","lower-roman"] :
      ["disc","circle","square","hollow-square","disc","circle","square","hollow-square"];
    expect(await lists.evaluateAll(nodes=>nodes.map(node=>node.getAttribute("data-list-marker")))).toEqual(expected);
  }
  const inline = page.getByTestId("workbench-inline-styles");
  for (const tag of ["strong","em","s","u","mark","del","ins","sup","sub","code"]) await expect(inline.locator(tag)).toHaveCount(1);
  expect(await inline.locator("u").evaluate(node=>getComputedStyle(node).textDecorationLine)).toContain("underline");
  expect(await inline.locator("s").evaluate(node=>getComputedStyle(node).textDecorationLine)).toContain("line-through");
  expect(await inline.locator("em").evaluate(node=>getComputedStyle(node).fontStyle)).toBe("italic");
  await expect(page.getByText("Direction & rationale",{exact:true}).locator("..")).not.toHaveAttribute("open","");
});

for (const treatment of typographyCalibrations) test("actual unified treatment: "+treatment.id, async ({page}) => {
  const errors:string[] = []; page.on("pageerror", error=>errors.push(error.message));
  await page.goto("/typography");
  const sheet = page.getByTestId("typography-sheet");
  const title = sheet.locator('[data-typography-role="title"]');
  await title.evaluate(node=>node.setAttribute("data-retained","yes"));
  await page.getByLabel("Reference direction",{exact:true}).selectOption(treatment.id);
  await expect(sheet).toHaveAttribute("data-ds-calibration",treatment.id);
  await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(title).toHaveAttribute("data-retained","yes");
  for (const [role,channel] of [["banner","banner"],["heading-2","heading"],["paragraph","reading"],["caption","interface"]] as const) {
    const actual = await sheet.locator('[data-typography-role="'+role+'"]').first().evaluate(node=>{
      const s=getComputedStyle(node);return {family:s.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""),weight:s.fontWeight,style:s.fontStyle};
    });
    expect(actual).toEqual({family:treatment.roles[channel].family,weight:String(treatment.roles[channel].weight),style:treatment.roles[channel].style});
  }
  const computed = await sheet.locator('[data-typography-role="banner"]').evaluate(node=>{
    const s=getComputedStyle(node);return s.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,"")+" · "+s.fontSize+" · "+s.fontWeight+(s.fontStyle==="normal"?"":" · "+s.fontStyle);
  });
  await expect(page.getByTestId("metrics-banner")).toHaveText(computed);
  const ref=artDirection.references.find(ref=>ref.id===treatment.id)!;
  await page.getByTestId("spectra-panel").locator("summary").click();
  for(const axis of artDirection.axes) {
    const p=ref.spectra[axis.id];
    await expect(page.getByRole("slider",{name:axis.label,exact:true})).toHaveValue(p===axis.positions[0]!.id?"0":p===axis.positions[4]!.id?"2":"1");
  }
  await page.getByText("Direction & rationale",{exact:true}).click();
  await expect(page.getByRole("complementary",{name:"Typography settings"})).toContainText(treatment.rationale);
  await expect(page.getByRole("complementary",{name:"Typography settings"})).toContainText(treatment.watchFor);
  expect(errors).toEqual([]);
});

for(const axis of artDirection.axes) test(axis.id+": keyboard sliders select endpoints and reset other axes",async({page})=>{
  await page.goto("/typography");
  await page.getByLabel("Reference direction",{exact:true}).selectOption("playful");
  await page.getByTestId("spectra-panel").locator("summary").click();
  const slider=page.getByRole("slider",{name:axis.label,exact:true});
  for(const [key,index,value] of [["Home",0,"0"],["End",4,"2"]] as const) {
    await slider.focus(); await slider.press(key);
    const ref=artDirection.references.find(ref=>ref.spectra[axis.id]===axis.positions[index]!.id)!;
    await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue(ref.id);
    await expect(slider).toHaveValue(value);
    await expect(slider).toBeFocused();
    for(const other of artDirection.axes.filter(other=>other.id!==axis.id))
      await expect(page.getByRole("slider",{name:other.label,exact:true})).toHaveValue("1");
  }
  await slider.press("ArrowLeft");
  await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue("neutral");
});

test("sidebar collapses without changing content or treatment and header stays visible",async({page})=>{
  await page.goto("/typography");
  await page.getByLabel("Reference direction",{exact:true}).selectOption("historical");
  const sheet=page.getByTestId("typography-sheet");
  await page.getByRole("button",{name:"Hide settings",exact:true}).click();
  await expect(page.getByRole("complementary",{name:"Typography settings",includeHidden:true})).toBeHidden();
  await expect(sheet).toHaveAttribute("data-ds-calibration","historical");
  await page.evaluate(()=>window.scrollTo(0,1200));
  expect((await page.locator(".type-workbench-header").boundingBox())!.y).toBe(0);
  await page.getByRole("button",{name:"Show settings",exact:true}).press("Enter");
  await expect(page.getByRole("complementary",{name:"Typography settings"})).toBeVisible();
  await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue("historical");
});

for(const width of [320,768,1440]) test("responsive lists and enlarged RTL remain contained at "+width,async({page},info)=>{
  await page.setViewportSize({width,height:900});await page.goto("/typography");
  await page.getByLabel("Reference direction",{exact:true}).selectOption("playful");
  await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
  const a=page.getByTestId("workbench-ordered-list");const b=page.getByTestId("workbench-unordered-list");
  if(width===1440) {
    expect(Math.abs((await a.boundingBox())!.y-(await b.boundingBox())!.y)).toBeLessThan(60);
    expect((await b.boundingBox())!.x).toBeGreaterThan((await a.boundingBox())!.x);
  } else if(width===320) expect((await b.boundingBox())!.y).toBeGreaterThan((await a.boundingBox())!.y);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await page.evaluate(()=>{document.documentElement.dir="rtl";document.documentElement.style.fontSize="200%";});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await page.getByRole("button",{name:"Hide settings",exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  const code=page.getByRole("region",{name:"Typography configuration example"});
  await code.focus();await expect(code).toBeFocused();
  await page.screenshot({path:info.outputPath("typography-"+width+"-rtl-enlarged.png"),fullPage:true});
});

test("old art-direction link opens the same page; navigation and reload reset are explicit",async({page})=>{
  await page.goto("/art-direction");
  await expect(page).toHaveURL(/\/typography$/);
  await page.getByLabel("Reference direction",{exact:true}).selectOption("futuristic");
  await page.reload();await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue("neutral");
  await page.getByRole("link",{name:"Layout foundations",exact:true}).click();
  await page.getByRole("link",{name:"Typography",exact:true}).click();
  await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue("neutral");
});

test("font delivery failure remains visible and reload can recover",async({page})=>{
  await page.route("**/*lilita-one*.woff2",route=>route.abort());
  await page.goto("/typography");await page.getByLabel("Reference direction",{exact:true}).selectOption("playful");
  await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","failed");
  await expect(page.getByTestId("typography-sheet").locator('[data-typography-role="banner"]')).toHaveText("Make room for what matters.");
  await page.unroute("**/*lilita-one*.woff2");
  await page.reload();await page.getByLabel("Reference direction",{exact:true}).selectOption("playful");
  await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
});
