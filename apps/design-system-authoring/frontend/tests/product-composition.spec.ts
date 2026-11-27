import {test,expect} from "@playwright/test";
test("catalogue product hosts the existing authoring app with its namespaced fixtures",async({page})=>{
 const errors:string[]=[];page.on("pageerror",error=>errors.push(error.message));await page.goto("/typography");
 const scope=page.getByTestId("typography-sheet");await expect(scope).toHaveAttribute("data-ds-product","design-system-catalogue");
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
 await expect(page.getByRole("region",{name:"Brand specimen",exact:true})).toHaveCount(0);
 expect(await page.getByLabel("Typography view",{exact:true}).locator("option").allTextContents()).toEqual(["Coordinated pairings","Font candidates","Font assessments"]);
 const banner=page.getByTestId("metrics-banner"),before=await banner.textContent();
 await page.getByRole("group",{name:"Banner font alternatives",exact:true}).getByRole("button",{name:"Next Banner font",exact:true}).click();await expect(banner).not.toHaveText(before!);
 await page.getByRole("button",{name:"Previous Banner font",exact:true}).click();await expect(banner).toHaveText(before!);expect(errors).toEqual([]);
});
test("catalogue ratings remain available in their own product, not the brochure",async({page})=>{
 await page.goto("/typography?view=fonts&font=inter");await expect(page.getByLabel("Assessment font",{exact:true})).toHaveValue("inter");
 await expect(page.getByTestId("personality-coverage")).toHaveText("240 agent-reviewed / 0 unassessed / 240 families");
 await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
 await expect(page.getByTestId("personality-specimen").locator("[data-personality-role]")).toHaveCount(4);
 await expect(page.getByRole("region",{name:"Endpoint match ratings"}).getByRole("meter")).toHaveCount(18);
});
