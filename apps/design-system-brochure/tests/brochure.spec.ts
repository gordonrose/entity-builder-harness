import {test,expect} from "@playwright/test";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
const manifest=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/generated/manifest.json",import.meta.url),"utf8"));
test("production brochure uses product registry, native selected fonts, unchanged content and disabled future controls",async({page})=>{
 const errors:string[]=[],assets:Promise<{status:number;hash:string;url:string}>[]=[];page.on("pageerror",e=>errors.push(e.message));
 page.on("response",response=>{if(/\.woff2(?:\?|$)/.test(response.url()))assets.push((async()=>({status:response.status(),hash:createHash("sha256").update(await response.body()).digest("hex"),url:response.url()}))());});
 await page.goto("/");const scope=page.getByTestId("brochure-design-scope"),title=scope.locator('[data-typography-role="title"]');
 const article=scope.getByRole("article",{name:"Make room for the work that matters"});
 await expect(article).toBeVisible();await expect(page.getByRole("heading",{level:1})).toHaveCount(1);
 await expect(article.getByRole("heading",{level:2})).toHaveCount(1);
 await expect(article.getByRole("heading",{level:3})).toHaveCount(4);
 const hero=page.getByTestId("brochure-hero"),banner=hero.locator('[data-typography-role="banner"]');
 await expect(hero.getByRole("heading",{level:1,name:"Make space for possibility"})).toBeVisible();
 await expect(banner).toHaveCount(1);
 await expect(scope.locator('[data-width="reading"]')).toHaveCount(2);
 await expect(article).toContainText("Monday morning");
 await expect(article.locator('p[data-typography-role="paragraph"]')).toHaveCount(13);
 await expect(article.getByRole("listitem")).toHaveCount(3);
 await expect(article.locator("blockquote")).toHaveCount(1);
 await expect(article.locator('pre,[data-typography-role="banner"]')).toHaveCount(0);
 await expect(scope).toHaveAttribute("data-ds-product","kanbien-platform");await expect(scope).toHaveAttribute("data-ds-design","kanbien-default");
 const colour=()=>scope.evaluate(node=>({text:getComputedStyle(node).color,surface:getComputedStyle(node).backgroundColor}));
 const initialColour=await colour();expect(initialColour.surface).not.toBe("rgba(0, 0, 0, 0)");
 await title.evaluate(node=>node.setAttribute("data-retained","yes"));const before=await scope.innerText();
 const family=()=>title.evaluate(node=>getComputedStyle(node).fontFamily);expect(await family()).toContain("Inter Variable");
 const select=page.getByLabel("Design system",{exact:true});await select.focus();await select.press("Home");await select.press("ArrowDown");
 await expect(scope).toHaveAttribute("data-ds-design","kanbien-editorial");expect(await family()).toContain("Lora Variable");
 expect(await colour()).not.toEqual(initialColour);
 await expect(title).toHaveAttribute("data-retained","yes");expect(await scope.innerText()).toBe(before);
 expect(await page.evaluate(async()=>{await document.fonts.ready;return (await document.fonts.load('italic 600 40px "Lora Variable"')).length;})).toBeGreaterThan(0);
 const complete=[
  ["minimalist","Inter Variable","Inter Variable","32px","40rem","Inter Variable"],
  ["authoritative","Literata Variable","Source Sans 3 Variable","40px","44rem","Bodoni Moda Variable"],
  ["historical","EB Garamond Variable","Literata Variable","32px","42rem","UnifrakturCook"],
  ["futuristic","Electrolize","Exo 2 Variable","24px","46rem","Stalinist One"],
  ["playful","Bubblegum Sans","Figtree Variable","24px","42rem","Emilys Candy"],
  ["romantic","Bellefair","Petrona Variable","40px","40rem","Italiana"],
 ];
 await expect(select.locator("option")).toHaveCount(8);
 const palettes=new Set<string>();
 for(const [direction,heading,body,gutter,reading,display]of complete){
  const id="kanbien-"+direction;await select.selectOption(id);await expect(select).toBeFocused();
  await expect(scope).toHaveAttribute("data-ds-design",id);await expect(title).toHaveAttribute("data-retained","yes");expect(await scope.innerText()).toBe(before);
  expect(await family()).toContain(heading!);
  const paragraph=article.locator('p[data-typography-role="paragraph"]').first();expect(await paragraph.evaluate(n=>getComputedStyle(n).fontFamily)).toContain(body!);
  expect(await banner.evaluate(n=>getComputedStyle(n).fontFamily)).toContain(display!);
  for(const node of[banner,title,paragraph])expect(await node.evaluate(async n=>{const s=getComputedStyle(n);return(await document.fonts.load(`${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`)).length;})).toBeGreaterThan(0);
  const values=await scope.evaluate(n=>{const s=getComputedStyle(n);return{gutter:s.getPropertyValue("--ds-layout-page-gutter").trim(),reading:s.getPropertyValue("--ds-layout-container-reading-max").trim()};});
  expect(values).toEqual({gutter,reading});
  const selected=manifest.designs.find((d:any)=>d.id===id)!;
  await expect(page.getByTestId("brochure-colour-scope")).toHaveAttribute("data-ds-colour-family",selected.colour.mapping.family);
  await expect(page.getByTestId("brochure-colour-scope")).toHaveAttribute("data-ds-colour-primary",selected.colour.resolved.primary);
  palettes.add(await page.getByTestId("brochure-colour-scope").evaluate(n=>{const s=getComputedStyle(n);return JSON.stringify(["--ds-colour-surface-page","--ds-colour-action-primary-background","--ds-colour-accent-background"].map(key=>s.getPropertyValue(key).trim()));}));
  const painting=await page.getByRole("main").evaluate(main=>{
   const canvas=main.closest('[data-testid="brochure-colour-scope"]')!,design=main.closest('[data-testid="brochure-design-scope"]')!,hero=main.querySelector('[data-testid="brochure-hero"]')!,footer=main.querySelector("footer")!,m=getComputedStyle(main),h=getComputedStyle(hero),a=canvas.getBoundingClientRect(),b=design.getBoundingClientRect();
   const rgb=(value:string)=>{const node=document.createElement("span");node.style.color=value;main.append(node);const result=getComputedStyle(node).color;node.remove();return result;};
   return {insideCanvas:canvas.contains(main),insideDesign:design.contains(main),footerInside:canvas.contains(footer),surface:m.backgroundColor,expectedSurface:rgb(m.getPropertyValue("--ds-colour-surface-page")),heroBackground:h.backgroundColor,expectedHeroBackground:rgb(m.getPropertyValue("--ds-colour-banner-background")),heroText:h.color,expectedHeroText:rgb(m.getPropertyValue("--ds-colour-banner-foreground")),topDifference:Math.abs(a.top-b.top),bottomDifference:Math.abs(a.bottom-b.bottom)};
  });
  expect(painting.insideCanvas&&painting.insideDesign&&painting.footerInside).toBe(true);
  expect(painting.surface).toBe(painting.expectedSurface);expect(painting.heroBackground).toBe(painting.expectedHeroBackground);expect(painting.heroText).toBe(painting.expectedHeroText);
  expect(painting.topDifference).toBeLessThanOrEqual(1);expect(painting.bottomDifference).toBeLessThanOrEqual(1);
 }
 expect(palettes.size).toBe(6);
 await expect(page.getByLabel("Primary colour",{exact:true})).toBeEnabled();
 for(const label of ["Text direction","Viewport preview"])await expect(page.getByLabel(label,{exact:true})).toBeDisabled();
 await expect(page.getByLabel("Theme",{exact:true})).toBeEnabled();
 const responses=await Promise.all(assets),hashes=new Set(manifest.fonts.flatMap((f:any)=>f.faces.map((face:any)=>face.sha256)));
 expect(responses.length).toBeGreaterThan(0);for(const asset of responses){expect(asset.status).toBe(200);expect(hashes.has(asset.hash)).toBe(true);expect(new URL(asset.url).origin).toBe(new URL(page.url()).origin);}
 const notice=await page.request.get(await page.getByRole("link",{name:"Font licences and notices"}).getAttribute("href")??"");expect(notice.status()).toBe(200);expect(await notice.text()).toContain("SIL OPEN FONT LICENSE");
 expect(errors).toEqual([]);
});
test("hero and article share one reading column and the banner starts flush with the content frame",async({page},info)=>{
 await page.goto("/");
 const select=page.getByLabel("Design system",{exact:true});
 const ids=await select.locator("option").evaluateAll(options=>options.map(option=>(option as HTMLOptionElement).value));
 for(const width of[1440,320]){
  await page.setViewportSize({width,height:1000});
  for(const id of ids){
   await select.selectOption(id);
   await page.evaluate(async()=>{await document.fonts.ready;});
   for(const closed of[false,true]){
    if(closed)await page.getByRole("button",{name:"Hide settings",exact:true}).click();
    const geometry=await page.getByRole("main").evaluate(main=>{
     const hero=main.querySelector('[data-testid="brochure-hero"]')!,article=main.querySelector("article")!;
     const body=article.querySelector('p[data-typography-role="paragraph"]')!.getBoundingClientRect();
     const text=[...hero.querySelectorAll("h1,p"),article.querySelector('[data-typography-role="title"]')!];
     const frames=[main,main.closest('[data-testid="brochure-colour-scope"]')!,main.closest('[data-testid="brochure-design-scope"]')!];
     const banner=hero.getBoundingClientRect();
     return {textOffsets:text.map(node=>{const r=node.getBoundingClientRect();return{left:Math.abs(r.left-body.left),right:Math.abs(r.right-body.right)};}),frameOffsets:frames.map(frame=>{const r=frame.getBoundingClientRect();return{top:Math.abs(banner.top-r.top),left:Math.abs(banner.left-r.left),right:Math.abs(banner.right-r.right)};})};
    });
    for(const offset of geometry.textOffsets){expect(offset.left,`${id}/${width}/${closed}: text left`).toBeLessThanOrEqual(1);expect(offset.right,`${id}/${width}/${closed}: text right`).toBeLessThanOrEqual(1);}
    for(const offset of geometry.frameOffsets)for(const edge of["top","left","right"]as const)expect(offset[edge],`${id}/${width}/${closed}: banner ${edge}`).toBeLessThanOrEqual(1);
    if(id==="kanbien-default"){
     await page.evaluate(()=>scrollTo(0,0));
     await page.screenshot({path:info.outputPath(`aligned-${width}-${closed?"closed":"open"}.png`)});
    }
    if(closed)await page.getByRole("button",{name:"Show settings",exact:true}).click();
   }
  }
 }
});
test("sidebar collapse preserves design and expands the real specimen without losing keyboard focus",async({page})=>{
 await page.goto("/");await page.getByLabel("Design system",{exact:true}).selectOption("kanbien-editorial");
 const scope=page.getByTestId("brochure-design-scope"),before=(await scope.boundingBox())!.width;
 const button=page.getByRole("button",{name:"Hide settings",exact:true});await button.focus();await button.press("Enter");
 await expect(page.getByRole("button",{name:"Show settings",exact:true})).toBeFocused();await expect(page.getByRole("complementary")).toBeHidden();
 expect((await scope.boundingBox())!.width).toBeGreaterThan(before);await expect(scope).toHaveAttribute("data-ds-design","kanbien-editorial");
 await page.getByRole("button",{name:"Show settings",exact:true}).press("Space");await expect(page.getByLabel("Design system",{exact:true})).toHaveValue("kanbien-editorial");
});
test("ordinary narrow resizing remains contained; no viewport or theme simulation is claimed",async({page},info)=>{
 await page.setViewportSize({width:320,height:900});await page.goto("/");await page.getByRole("button",{name:"Hide settings",exact:true}).click();
 await page.getByTestId("brochure-design-scope").evaluate(async()=>{await document.fonts.ready;});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.screenshot({path:info.outputPath("brochure-narrow.png"),fullPage:true});
 await page.getByRole("button",{name:"Show settings",exact:true}).click();await page.getByLabel("Design system",{exact:true}).selectOption("kanbien-editorial");
 await page.getByRole("button",{name:"Hide settings",exact:true}).click();
 await page.getByTestId("brochure-design-scope").evaluate(async()=>{await document.fonts.ready;});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.screenshot({path:info.outputPath("brochure-editorial-narrow.png"),fullPage:true});
 await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:info.outputPath("brochure-wide.png")});
});
