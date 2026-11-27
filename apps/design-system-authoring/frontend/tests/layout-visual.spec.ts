import { test, expect } from "@playwright/test";
import { openTypographySettings } from "./typography-controls";
test("capture typography review candidates with stable repeated rendering", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/__fixtures/typography");
  await openTypographySettings(page);
  for (const design of ["design-one", "design-two"]) {
    await page.getByLabel("Design system", { exact: true }).selectOption(design);
    const specimen = page.getByTestId("typography-specimen");
    const image = await specimen.screenshot({ animations: "disabled" });
    expect(image.equals(await specimen.screenshot({ animations: "disabled" }))).toBe(true);
    await testInfo.attach(`${design}-typography-review`, { body: image, contentType: "image/png" });
    await page.screenshot({ path: testInfo.outputPath(`${design}-typography.png`), fullPage: true, animations: "disabled" });
  }
});
test("capture deterministic review candidates without approving baselines",async({page},testInfo)=>{
  await page.setViewportSize({width:1440,height:1000});await page.goto("/__fixtures/layout-legacy");
  for(const design of ["design-one","design-two"]) {
    await page.getByLabel("Design system",{exact:true}).selectOption(design);
    await page.getByLabel("Show 24-track overlay",{exact:true}).check();
    await expect(page.getByTestId("track-overlay")).toBeVisible();
    const image=await page.getByTestId("primary-specimen").screenshot({animations:"disabled"});
    const repeated=await page.getByTestId("primary-specimen").screenshot({animations:"disabled"});
    expect(image.equals(repeated)).toBe(true);
    await testInfo.attach(`${design}-layout-review`,{body:image,contentType:"image/png"});
    await page.screenshot({path:testInfo.outputPath(`${design}-page.png`),fullPage:true,animations:"disabled"});
  }
});

