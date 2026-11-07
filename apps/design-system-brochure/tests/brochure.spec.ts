import {test,expect} from "@playwright/test";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
const manifest=JSON.parse(readFileSync(new URL("../../../products/kanbien-platform/design/generated/manifest.json",import.meta.url),"utf8"));
test("production brochure uses product registry, native selected fonts, unchanged content and disabled future controls",async({page})=>{
 const errors:string[]=[],assets:Promise<{status:number;hash:string;url:string}>[]=[];page.on("pageerror",e=>errors.push(e.message));
 page.on("response",response=>{if(/\.woff2(?:\?|$)/.test(response.url()))assets.push((async()=>({status:response.status(),hash:createHash("sha256").update(await response.body()).digest("hex"),url:response.url()}))());});
 await page.goto("/");const scope=page.getByTestId("brochure-design-scope"),title=scope.locator('[data-typography-role="title"]');
 await expect(scope).toHaveAttribute("data-ds-product","kanbien-platform");await expect(scope).toHaveAttribute("data-ds-design","kanbien-default");
 await title.evaluate(node=>node.setAttribute("data-retained","yes"));const before=await scope.innerText();
 const family=()=>title.evaluate(node=>getComputedStyle(node).fontFamily);expect(await family()).toContain("Inter Variable");
 const select=page.getByLabel("Design system",{exact:true});await select.focus();await select.press("End");
 await expect(scope).toHaveAttribute("data-ds-design","kanbien-editorial");expect(await family()).toContain("Lora Variable");
 await expect(title).toHaveAttribute("data-retained","yes");expect(await scope.innerText()).toBe(before);
 expect(await page.evaluate(async()=>{await document.fonts.ready;return (await document.fonts.load('italic 600 40px "Lora Variable"')).length;})).toBeGreaterThan(0);
 for(const label of ["Primary colour","Text direction","Viewport preview","Theme"])await expect(page.getByLabel(label,{exact:true})).toBeDisabled();
 const responses=await Promise.all(assets),hashes=new Set(manifest.fonts.flatMap((f:any)=>f.faces.map((face:any)=>face.sha256)));
 expect(responses.length).toBeGreaterThan(0);for(const asset of responses){expect(asset.status).toBe(200);expect(hashes.has(asset.hash)).toBe(true);expect(new URL(asset.url).origin).toBe(new URL(page.url()).origin);}
 const notice=await page.request.get(await page.getByRole("link",{name:"Font licences and notices"}).getAttribute("href")??"");expect(notice.status()).toBe(200);expect(await notice.text()).toContain("SIL OPEN FONT LICENSE");
 expect(errors).toEqual([]);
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
 await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:info.outputPath("brochure-wide.png")});
});
