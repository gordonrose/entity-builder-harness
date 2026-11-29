import {test,expect} from "@playwright/test";

async function expectEvidenceBehindTheScenes(page:import("@playwright/test").Page) {
  await expect(page.getByTestId("automated-font-evidence")).toHaveCount(0);
  await expect(page.getByTestId("font-measurements")).toHaveCount(0);
  await expect(page.locator('[aria-label="Automated endpoint evidence"]')).toHaveCount(0);
  await expect(page.getByRole("columnheader",{name:"Evidence status",exact:true})).toHaveCount(0);
  await expect(page.getByText("Measurement provenance & limits",{exact:true})).toHaveCount(0);
  await expect(page.getByText("Measured facts & evidence-backed directions",{exact:true})).toHaveCount(0);
}

test("automated evidence stays behind the scenes while assessed fonts retain their specimens and ratings",async({page})=>{
  const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto("/typography?view=fonts&font=zen-dots");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(page.getByTestId("personality-specimen")).toHaveAttribute("data-font-id","zen-dots");
  await expect(page.getByTestId("match-futuristic")).toContainText("100/100");
  await expectEvidenceBehindTheScenes(page);
  await page.getByLabel("Assessment font",{exact:true}).selectOption("quantico");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(page.getByTestId("match-futuristic")).toContainText("75/100");
  await expectEvidenceBehindTheScenes(page);
  expect(errors).toEqual([]);
});

test("switching collection assessments never exposes pipeline internals or changes authored ratings",async({page})=>{
  await page.goto("/typography?view=fonts&font=dm-sans");
  await expectEvidenceBehindTheScenes(page);
  await page.getByLabel("Assessment font",{exact:true}).selectOption("inter");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(page.getByTestId("match-playful")).toContainText("0/100");
  await expectEvidenceBehindTheScenes(page);
  await page.getByLabel("Assessment font",{exact:true}).selectOption("caveat");
  await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
  await expect(page.getByTestId("match-playful")).toContainText("25/100");
  await expectEvidenceBehindTheScenes(page);
});
