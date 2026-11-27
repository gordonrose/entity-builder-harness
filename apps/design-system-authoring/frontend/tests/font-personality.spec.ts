import { test, expect } from "@playwright/test";
import {fontAssets,fontPersonality} from "@kanbien/design-catalogue";

const pilot = fontPersonality.fonts.filter(entry => entry.assessment !== null);
for (const entry of pilot) test("individual assessment and actual face: " + entry.id, async ({page}) => {
  const errors:string[]=[]; page.on("pageerror",error=>errors.push(error.message));
  await page.goto("/typography?view=fonts&font="+entry.id);
  await expect(page.getByLabel("Assessment font",{exact:true})).toHaveValue(entry.id);
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(page.getByTestId("personality-state")).toContainText("reviewed");
  await expect(page.getByTestId("personality-calibration-status")).toContainText("Design assessment");
  await expect(page.getByRole("columnheader", {name:"Assessor confidence", exact:true})).toBeVisible();
  await expect(page.getByTestId("personality-coverage")).toHaveText("240 agent-reviewed / 0 unassessed / 240 families");
  const specimen=page.getByTestId("personality-specimen");
  await expect(specimen).toHaveAttribute("data-font-id",entry.id);
  const font=fontAssets.find(font=>font.id===entry.id)!;
  for (const role of ["banner","heading","reading","interface"] as const) {
    const actual=await specimen.locator('[data-personality-role="'+role+'"]').evaluate(node=>{
      const style=getComputedStyle(node);
      return {family:style.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""),weight:style.fontWeight,style:style.fontStyle,size:style.fontSize};
    });
    expect(actual).toEqual({family:font.family,weight:String(entry.assessment!.instance.weight),style:entry.assessment!.instance.style,size:fontPersonality.specimen.sizes[role]+"px"});
  }
  // Read one complete rendered table per poll, retaining every endpoint assertion
  // without dozens of browser round trips for each of the 240 families.
  const expectedMatches=Object.entries(entry.assessment!.matches).map(([endpoint,match])=>({
    endpoint,fit:match.score===null?"Unscored":match.score+"/100",
    confidence:match.confidence,reason:match.reason,caveat:match.caveat,
    meters:match.score===null?[]:[{value:String(match.score),min:"0",max:"100",label:endpoint+" match"}],
  }));
  await expect.poll(()=>page.getByRole("region",{name:"Endpoint match ratings"})
    .locator("tbody tr").evaluateAll(rows=>rows.map(row=>{
      const cells=row.querySelectorAll("td");
      return {
        endpoint:row.getAttribute("data-testid")?.replace(/^match-/,""),
        fit:cells[0]?.textContent,confidence:cells[1]?.textContent,
        reason:cells[2]?.firstChild?.textContent,caveat:cells[2]?.querySelector("small")?.textContent,
        meters:Array.from(row.querySelectorAll("meter"),meter=>({
          value:meter.getAttribute("value"),min:meter.getAttribute("min"),
          max:meter.getAttribute("max"),label:meter.getAttribute("aria-label"),
        })),
      };
    }))).toEqual(expectedMatches);
  await page.getByText("Context, evidence & review",{exact:true}).click();
  await expect(page.getByRole("region",{name:"Font personality assessments"})).toContainText("2 recorded capture(s)");
  expect(errors).toEqual([]);
});
test("switching completed assessments retains the specimen and uses keyboard controls",async({page})=>{
  await page.goto("/typography?view=fonts&font=kablammo");
  const specimen=page.getByTestId("personality-specimen");
  await specimen.evaluate(node=>node.setAttribute("data-retained","yes"));
  const select=page.getByLabel("Assessment font",{exact:true});
  await select.selectOption("inter");
  await expect(specimen).toHaveAttribute("data-retained","yes");
  await expect(specimen).toHaveAttribute("data-font-id","inter");
  await expect(page.getByTestId("personality-state")).toContainText("reviewed");
  await expect(page.getByTestId("personality-calibration-status")).toContainText("not measured accuracy");
  expect(await specimen.locator('[data-personality-role="reading"]').evaluate(node => getComputedStyle(node).fontWeight)).toBe("400");
  await expect(page.getByRole("region",{name:"Endpoint match ratings"}).getByRole("meter")).toHaveCount(18);
  await expect(page.getByTestId("match-playful")).toContainText("0/100");
  await expect(page.getByTestId("match-serious")).toContainText("50/100");
  await select.focus();await select.press("Home");await expect(select).toBeFocused();
  await expect(specimen).not.toHaveAttribute("data-font-id","inter");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
});
test("assessment mode preserves coordinated pairing choice and does not load unused pilot faces",async({page})=>{
  const unused:string[]=[];
  page.on("request",request=>{if(/(?:kablammo|uncial-antiqua|zen-dots|megrim|bodoni-moda|caveat|oi)-latin.*\.woff2/.test(request.url()))unused.push(request.url());});
  await page.goto("/typography");
  await page.getByLabel("Reference direction",{exact:true}).selectOption("playful");
  await page.getByLabel("Font pairing",{exact:true}).selectOption("1");
  await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
  // This selected coordinated pairing legitimately loads Kablammo.
  unused.length=0;
  await page.getByLabel("Typography view",{exact:true}).selectOption("fonts");
  await expect(page.getByLabel("Assessment font",{exact:true})).toBeVisible();
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  expect(unused).toEqual([]);
  await page.getByLabel("Typography view",{exact:true}).selectOption("pairings");
  await expect(page.getByTestId("typography-sheet")).toHaveAttribute("data-ds-calibration","playful--alternate");
  await expect(page.getByLabel("Font pairing",{exact:true})).toHaveValue("1");
});
test("one selected font loads without eager catalogue downloads",async({page})=>{
  const requests:string[]=[];
  page.on("request",request=>{if(request.url().includes(".woff2"))requests.push(request.url());});
  await page.goto("/typography?view=fonts&font=kablammo");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  expect(requests.length).toBeGreaterThan(0);
  expect(requests.every(url=>url.includes("kablammo"))).toBe(true);
  await page.getByLabel("Assessment font",{exact:true}).selectOption("zen-dots");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  expect(requests.every(url=>url.includes("kablammo")||url.includes("zen-dots"))).toBe(true);
});
test("font failure remains visible and reload recovers without changing scores",async({page})=>{
  await page.route("**/*kablammo*.woff2",route=>route.abort());
  await page.goto("/typography?view=fonts&font=kablammo");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","failed");
  await expect(page.getByTestId("match-playful")).toContainText("100/100");
  await page.unroute("**/*kablammo*.woff2");await page.reload();
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(page.getByTestId("match-playful")).toContainText("100/100");
});
for(const width of [320,768,1440])test("assessment enlarged RTL containment at "+width,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.goto("/typography?view=fonts&font=oi");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await page.evaluate(()=>{document.documentElement.dir="rtl";document.documentElement.style.fontSize="200%";});
  expect(await page.getByTestId("personality-specimen").locator('[data-personality-role="reading"]').evaluate(node=>getComputedStyle(node).fontSize)).toBe("32px");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  const table=page.getByRole("region",{name:"Endpoint match ratings"});
  await table.focus();await expect(table).toBeFocused();
  await page.getByRole("button",{name:"Hide settings",exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});
