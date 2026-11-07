import { test, expect, type Page } from "@playwright/test";
async function geometry(page:Page) {
  return page.getByTestId("primary-specimen").evaluate(host=>{
    const grid=host.querySelector<HTMLElement>("[data-ds-grid]")!;
    const rect=grid.getBoundingClientRect();
    const items=Array.from(grid.children).map(item=>{
      const box=item.getBoundingClientRect();
      return {x:box.x,y:box.y,width:box.width,height:box.height,text:item.textContent};
    });
    const shell=host.querySelector<HTMLElement>(".ds-page-shell")!;
    return {width:rect.width,left:rect.left,right:rect.right,items,gap:parseFloat(getComputedStyle(grid).columnGap),
      padding:parseFloat(getComputedStyle(shell).paddingInlineStart),hostWidth:host.getBoundingClientRect().width,
      overflow:document.documentElement.scrollWidth>window.innerWidth};
  });
}
async function available(page:Page, width:number) {
  const range=page.getByRole("slider",{name:/Specimen maximum width/});
  await range.evaluate((element, value) => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setter.call(element, String(value));
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
  }, width);
  await expect(range).toHaveValue(String(width));
}
const counts={single:1,two:2,three:3,four:4,six:6,eight:8,twelve:12,"main-sidebar":2} as const;

for(const design of ["design-one","design-two"]) {
  for(const viewport of [320,768,1440]) {
    test(`${design}: all compositions at ${viewport}px`,async({page})=>{
      await page.setViewportSize({width:viewport,height:1000});
      const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
      await page.goto("/");
      await page.getByLabel("Design system",{exact:true}).selectOption(design);
      await page.getByLabel("Page width",{exact:true}).selectOption("full");
      await available(page,1920);
      for(const [composition,count] of Object.entries(counts)) {
        await page.getByLabel("Composition",{exact:true}).selectOption(composition);
        const g=await geometry(page);
        expect(g.items).toHaveLength(count);
        expect(g.overflow).toBe(false);
        expect(g.gap*23).toBeLessThan(g.width);
        const columns=g.width<640?1:g.width<1024?(count===1?1:count<=4?2:4):count;
        const expected=(g.width-(columns-1)*g.gap)/columns;
        for(const [index,item]of g.items.entries()) {
          expect(item.width).toBeGreaterThan(0);
          if(composition==="main-sidebar" && g.width>=1024) {
            const track=(g.width-23*g.gap)/24;
            const span=index===0?16:8;
            expect(item.width).toBeCloseTo(track*span+(span-1)*g.gap,0);
          } else expect(item.width).toBeCloseTo(expected,0);
          expect(item.x).toBeGreaterThanOrEqual(g.left-1);
          expect(item.x+item.width).toBeLessThanOrEqual(g.right+1);
        }
      }
      await page.getByLabel("Long-content stress",{exact:true}).check();
      await page.getByLabel("Enlarge specimen text",{exact:true}).check();
      expect((await geometry(page)).overflow).toBe(false);
      expect(errors).toEqual([]);
    });
  }
}
test("container transition edges use available width inside a wide viewport",async({page})=>{
  await page.setViewportSize({width:1800,height:1000});await page.goto("/");
  await page.getByLabel("Page width",{exact:true}).selectOption("full");
  await page.getByLabel("Composition",{exact:true}).selectOption("four");
  for(const [content,columns] of [[639,1],[640,2],[1023,2],[1024,4]] as const) {
    await available(page,content+48);
    const g=await geometry(page);
    expect(g.width).toBeCloseTo(content,0);
    expect(g.items[0]!.width).toBeCloseTo((content-(columns-1)*g.gap)/columns,0);
  }
});
test("switching design preserves nodes/content and changes measured configuration",async({page})=>{
  await page.setViewportSize({width:1800,height:1000});await page.goto("/");
  await available(page,1800);
  await page.getByLabel("Page width",{exact:true}).selectOption("full");
  const first=page.getByTestId("primary-specimen").locator("[data-ds-grid-item]").first();
  await first.evaluate(node=>node.setAttribute("data-preserved","yes"));
  const before=await geometry(page);
  await page.getByLabel("Design system",{exact:true}).selectOption("design-two");
  const after=await geometry(page);
  expect(before.padding).toBe(24);expect(after.padding).toBe(40);
  expect(before.gap).toBe(16);expect(after.gap).toBe(8);
  expect(after.items.map(i=>i.text)).toEqual(before.items.map(i=>i.text));
  await expect(first).toHaveAttribute("data-preserved","yes");
  for(const [mode,maximum]of [["reading",832],["wide",1520]] as const) {
    await page.getByLabel("Page width",{exact:true}).selectOption(mode);
    expect((await geometry(page)).width).toBeCloseTo(maximum,0);
  }
});
test("adjacent/nested designs isolate values and nested grids use their own width",async({page})=>{
  await page.goto("/");await page.getByLabel("Compare designs",{exact:true}).check();
  const paddings=await page.locator(".specimen-comparison .ds-page-shell").evaluateAll(nodes=>nodes.map(n=>parseFloat(getComputedStyle(n).paddingInlineStart)));
  expect(paddings).toEqual([24,40]);
  const nested=await page.getByTestId("nested-design").locator(".ds-page-shell").evaluate(n=>parseFloat(getComputedStyle(n).paddingInlineStart));
  expect(nested).toBe(40);
  const boxes=await page.getByTestId("nested-grid").locator(":scope > [data-ds-grid-item]").evaluateAll(nodes=>nodes.map(n=>({y:n.getBoundingClientRect().y,width:n.getBoundingClientRect().width})));
  expect(boxes[1]!.y).toBeGreaterThan(boxes[0]!.y);
});
test("overlay follows actual tracks through resize and right-to-left placement",async({page})=>{
  await page.goto("/");await page.getByLabel("Show 24-track overlay",{exact:true}).check();
  for(const direction of ["ltr","rtl"]) {
    await page.getByLabel("Direction",{exact:true}).selectOption(direction);
    await available(page,700);
    await expect(page.getByTestId("track-overlay")).toBeVisible();
    await expect.poll(async()=> {
      return page.getByTestId("primary-specimen").evaluate(host=>{
        const grid=host.querySelector("[data-ds-grid]")!.getBoundingClientRect();
        const overlay=host.querySelector(".track-overlay")!.getBoundingClientRect();
        return Math.abs(grid.left-overlay.left)+Math.abs(grid.width-overlay.width);
      });
    }).toBeLessThan(1);
    const tracks=await page.getByTestId("track-overlay").locator(".track-overlay-column").count();
    expect(tracks).toBe(24);
    const g=await geometry(page);
    expect(g.overflow).toBe(false);
    if(direction==="rtl") expect(g.items[0]!.x).toBeGreaterThan(g.items[1]!.x);
  }
});
test("controls are labelled, keyboard-operable and the page tolerates enlarged root text",async({page})=>{
  await page.goto("/");
  const design=page.getByLabel("Design system",{exact:true});
  await design.focus();await expect(design).toBeFocused();
  await design.press("ArrowDown");await design.press("Enter");
  await expect(design).toHaveValue("design-two");
  const slider=page.getByRole("slider",{name:"Specimen maximum width",exact:true});
  await slider.focus(); await slider.press("Home");
  await expect(slider).toHaveValue("240");
  await slider.press("End");
  await expect(slider).toHaveValue("1920");
  await page.evaluate(()=>{document.documentElement.style.fontSize="200%";});
  await page.getByLabel("Long-content stress",{exact:true}).check();
  expect((await geometry(page)).overflow).toBe(false);
});

test("reading container placement is independent of grid composition and text direction",async({page})=>{
  await page.setViewportSize({width:1800,height:1000});await page.goto("/");
  await available(page,1700);
  await page.getByLabel("Page width",{exact:true}).selectOption("reading");
  const centered=await geometry(page);
  await page.getByLabel("Container placement",{exact:true}).selectOption("start");
  const start=await geometry(page);
  expect(start.width).toBeCloseTo(centered.width,0);
  expect(start.left).toBeLessThan(centered.left-100);
  await page.getByLabel("Direction",{exact:true}).selectOption("rtl");
  const rtl=await geometry(page);
  expect(rtl.width).toBeCloseTo(start.width,0);
  expect(rtl.left).toBeGreaterThan(centered.left+100);
});

