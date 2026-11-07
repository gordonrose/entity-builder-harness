import { openTypographySettings } from "./typography-controls";
import { test, expect, type Page } from "@playwright/test";
import {compositions,typographyRoles} from "@kanbien/design-system";
import {fontProfiles} from "@kanbien/design-catalogue";


async function available(page: Page, width: number) {
  await page.getByLabel("Specimen maximum width", { exact: true }).evaluate((element, value) => {
    const input = element as HTMLInputElement;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, String(value));
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }, width);
}
async function contained(page: Page) {
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
}
test("generated font profiles and computed role inspection track the selected design", async ({ page }) => {
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  await page.getByText("Font profiles and fallback stacks", {exact:true}).click();
  await expect(page.locator("[data-font-profile]")).toHaveCount(12);
  const search=page.getByRole("searchbox",{name:"Search font families",exact:true});
  await search.fill("Rubik Glitch");
  await expect(page.locator("[data-font-profile]")).toHaveCount(1);
  await expect(page.locator('[data-font-profile="rubik-glitch"] code')).toContainText("Rubik Glitch");
  await search.fill("NO_MATCH_CANARY");await expect(page.locator("[data-font-profile]")).toHaveCount(0);
  await search.fill("");await page.getByRole("button",{name:"Show all fallback stacks",exact:true}).click();
  await expect(page.locator("[data-font-profile]")).toHaveCount(fontProfiles.length);
  for (const profile of fontProfiles) {
    const card=page.locator(`[data-font-profile="${profile.id}"]`);
    await expect(card.locator("code")).toHaveText(profile.cssFamily);
    await expect(card.locator("li")).toHaveCount(profile.stack.length);
    const actual=await card.locator(".font-comparison-sample").evaluate(element=>getComputedStyle(element).fontFamily);
    const expected=await page.evaluate(value=>{const sample=document.createElement("span");sample.style.fontFamily=value;return sample.style.fontFamily;},profile.cssFamily);
    expect(actual).toBe(expected);
  }
  await page.getByText("Computed typography role settings", {exact:true}).click();
  await expect(page.locator("[data-computed-role]")).toHaveCount(typographyRoles.length);
  const title=page.locator('[data-computed-role="title"]');
  await expect(title.locator('[data-font-field="family"]')).toContainText("system-ui");
  await expect(title.locator('[data-font-field="weight"]')).toHaveText("700");
  await page.getByLabel("Design system",{exact:true}).selectOption("design-two");
  await expect(title.locator('[data-font-field="family"]')).toContainText("Georgia");
  await expect(page.locator('[data-computed-role="quote"] [data-font-field="style"]')).toHaveText("normal");
  await page.setViewportSize({width:320,height:1000});
  await page.getByLabel("Direction",{exact:true}).selectOption("rtl");
  await contained(page);
});
test("every native role and list consumes its configured v3 CSS variables without leaking scope", async ({ page }) => {
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  const overrides=typographyRoles.map(role=>`
    --ds-typography-${role}-font-family: cursive;
    --ds-typography-${role}-font-weight: 625.5;
    --ds-typography-${role}-font-style: oblique;
    --ds-typography-${role}-letter-spacing: -0.025em;
    --ds-typography-${role}-font-kerning: normal;`).join("\n");
  // A controlled consumer probe: generator unit fixtures separately prove these
  // values arrive from validated configuration, not arbitrary source CSS.
  await page.addStyleTag({content:`[data-testid="typography-specimen"] > [data-ds-design] {${overrides}}`});
  const sample=page.getByTestId("typography-specimen");
  for (const role of typographyRoles) {
    const value=await sample.locator(`[data-typography-role="${role}"]`).first().evaluate(element=>{
      const css=getComputedStyle(element);
      return {family:css.fontFamily,weight:css.fontWeight,style:css.fontStyle,kerning:css.fontKerning,
        tracking:Number.parseFloat(css.letterSpacing),size:Number.parseFloat(css.fontSize)};
    });
    expect(value.family).toBe("cursive");expect(value.weight).toBe("625.5");
    expect(value.style).toMatch(/^oblique/);expect(value.kerning).toBe("normal");
    expect(value.tracking).toBeCloseTo(value.size * -0.025,3);
  }
  const list=await sample.locator(".ds-list-scope").first().evaluate(element=>{
    const css=getComputedStyle(element);return {family:css.fontFamily,weight:css.fontWeight,style:css.fontStyle,kerning:css.fontKerning};
  });
  expect(list.family).toBe("cursive");expect(list.weight).toBe("625.5");
  expect(list.style).toMatch(/^oblique/);expect(list.kerning).toBe("normal");
  expect(await page.getByTestId("typography-inner").locator("p").evaluate(element=>getComputedStyle(element).fontFamily)).toContain("Georgia");
});
test("font comparison requests cover weight endpoints, fractional weight, style, tracking and kerning", async ({ page }) => {
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  await page.getByText("Weight, style, tracking and kerning comparisons",{exact:true}).click();
  for(const weight of [1,100,625.5,1000]) expect(await page.locator(`[data-font-weight="${weight}"]`)
    .evaluate(element=>getComputedStyle(element).fontWeight)).toBe(String(weight));
  for(const kerning of ["auto","normal","none"]) expect(await page.locator(`[data-font-kerning="${kerning}"]`)
    .evaluate(element=>getComputedStyle(element).fontKerning)).toBe(kerning);
  expect(await page.locator('[data-font-style="italic"]').evaluate(element=>getComputedStyle(element).fontStyle)).toBe("italic");
  expect(await page.locator('[data-font-style="oblique"]').evaluate(element=>getComputedStyle(element).fontStyle)).toMatch(/^oblique/);
  expect(await page.locator('[data-font-tracking="-0.05em"]').evaluate(element=>Number.parseFloat(getComputedStyle(element).letterSpacing))).toBeCloseTo(-0.9,3);
});
for (const design of ["design-one", "design-two"]) for (const viewport of [320, 768, 1440]) {
  test(`typography ${design} remains contained through every composition at ${viewport}px`, async ({ page }) => {
    await page.setViewportSize({ width: viewport, height: 1000 });
    await page.goto("/__fixtures/typography");await openTypographySettings(page);
    await page.getByLabel("Design system", { exact: true }).selectOption(design);
    await page.getByLabel("Page width", { exact: true }).selectOption("full");
    const specimen = page.getByTestId("typography-specimen");
    for (const composition of compositions) {
      await page.getByLabel("Composition", { exact: true }).selectOption(composition.id);
      const items = specimen.locator("[data-ds-grid] > [data-ds-grid-item]");
      await expect(items).toHaveCount(composition.columns);
      const bounds = await specimen.locator("[data-ds-grid]").evaluate(grid => {
        const outer = grid.getBoundingClientRect();
        return Array.from(grid.children).every(item => {
          const box = item.getBoundingClientRect();
          return box.left >= outer.left - 1 && box.right <= outer.right + 1;
        });
      });
      expect(bounds).toBe(true);
      await expect(items.first().locator('[data-typography-role="title"]')).toHaveText("Title");
      await contained(page);
    }
  });
}
test("typography uses native semantics and marker styles repeat through complete cycles", async ({ page }) => {
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  const sample = page.getByTestId("typography-specimen");
  for (const level of [1, 2, 3, 4, 5, 6]) {
    const heading = sample.locator(`[data-typography-role="heading-${level}"]`);
    expect(await heading.evaluate(node => node.tagName)).toBe(`H${level}`);
  }
  expect(await sample.locator('[data-typography-role="subtitle"]').evaluate(node => node.tagName)).toBe("P");
  expect(await sample.locator("blockquote").count()).toBe(1);
  await expect(sample.locator("pre")).toHaveAttribute("role", "region");
  await expect(sample.locator("pre")).toHaveAccessibleName("Grid source example");
  await expect(sample.locator("pre")).toHaveAttribute("tabindex", "0");
  await expect(sample.locator("code").first()).toHaveText('<Grid composition="two">');
  expect(await sample.locator("script").count()).toBe(0);
  const unordered = sample.getByTestId("unordered-cycle").locator("ul");
  const ordered = sample.getByTestId("ordered-cycle").locator("ol");
  await expect(unordered).toHaveCount(8);
  await expect(ordered).toHaveCount(6);
  expect(await unordered.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).listStyleType)))
    .toEqual(["disc", "circle", "square", "ds-hollow-square", "disc", "circle", "square", "ds-hollow-square"]);
  expect(await ordered.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).listStyleType)))
    .toEqual(["decimal", "lower-alpha", "lower-roman", "decimal", "lower-alpha", "lower-roman"]);
  expect(await ordered.first().evaluate(node => (node as HTMLOListElement).start)).toBe(1);
  for (const list of [unordered, ordered]) expect(await list.evaluateAll(nodes => nodes.every(node =>
    Array.from(node.children).every(child => child.tagName === "LI")))).toBe(true);
});
test("switching and adjacent/nested scopes change typography without replacing content or DOM", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  const specimen = page.getByTestId("typography-specimen");
  const title = specimen.locator('[data-typography-role="title"]');
  const content = await specimen.locator("[data-typography-role]").allTextContents();
  const eyebrow = specimen.locator('[data-typography-role="eyebrow"]');
  expect(await eyebrow.evaluate(node => getComputedStyle(node).textTransform)).toBe("uppercase");
  const before = await title.evaluate(node => {
    node.setAttribute("data-retained", "yes");
    return { size: getComputedStyle(node).fontSize, family: getComputedStyle(node).fontFamily };
  });
  await page.getByLabel("Design system", { exact: true }).selectOption("design-two");
  await expect(title).toHaveAttribute("data-retained", "yes");
  const after = await title.evaluate(node => ({ size: getComputedStyle(node).fontSize, family: getComputedStyle(node).fontFamily }));
  expect(after.size).not.toBe(before.size);
  expect(after.family).not.toBe(before.family);
  expect(after.family).toContain("Georgia");
  // CSS case is a design value; authored DOM text and component identity stay intact.
  expect(await specimen.locator("[data-typography-role]").allTextContents()).toEqual(content);
  expect(await eyebrow.evaluate(node => getComputedStyle(node).textTransform)).toBe("none");
  const outer = page.getByTestId("typography-outer").locator('[data-typography-role="paragraph"]').first();
  const inner = page.getByTestId("typography-inner").locator("p");
  expect(await outer.evaluate(node => getComputedStyle(node).fontFamily)).toContain("Georgia");
  expect(await inner.evaluate(node => getComputedStyle(node).fontFamily)).toContain("system-ui");
  await page.getByLabel("Compare designs", { exact: true }).check();
  expect(await page.getByTestId("typography-comparison").locator('[data-typography-role="title"]').evaluate(node => getComputedStyle(node).fontFamily)).toContain("system-ui");
});
test("typography stress supports narrow RTL, enlarged text and keyboard-local code scrolling", async ({ page }) => {
  for (const design of ["design-one", "design-two"]) {
    await page.setViewportSize({ width: 320, height: 1000 });
    await page.goto("/__fixtures/typography");await openTypographySettings(page);
    await page.getByLabel("Design system", { exact: true }).selectOption(design);
    await available(page, 240);
    await page.getByLabel("Long-content stress", { exact: true }).check();
    await page.getByLabel("Enlarge specimen text", { exact: true }).check();
    await contained(page);
    await page.getByLabel("Direction", { exact: true }).selectOption("rtl");
    await contained(page);
    const firstList = page.getByTestId("typography-specimen").getByTestId("unordered-cycle").locator("ul").first();
    expect(await firstList.evaluate(node => getComputedStyle(node).listStylePosition)).toBe("inside");
    await page.getByLabel("Direction", { exact: true }).selectOption("ltr");
    const code = page.getByRole("region", { name: "Grid source example", exact: true });
    expect(await code.evaluate(node => node.scrollWidth > node.clientWidth)).toBe(true);
    await code.focus();
    await expect(code).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => code.evaluate(node => node.scrollLeft)).toBeGreaterThan(0);
    await page.getByLabel("Enlarge specimen text", { exact: true }).uncheck();
    await page.evaluate(() => document.documentElement.style.fontSize = "32px");
    await contained(page);
  }
});
test("typography overlay and navigation reuse the layout inspector", async ({ page }) => {
  await page.goto("/__fixtures/art-direction");
  await page.getByRole("link", { name: "Typography", exact: true }).click();
  await expect(page).toHaveURL(/\/typography$/);
  await openTypographySettings(page);
  await page.getByLabel("Show 24-track overlay", { exact: true }).check();
  await expect(page.getByTestId("track-overlay").locator(".track-overlay-column")).toHaveCount(24);
  for (const width of ["reading", "wide", "full"]) {
    await page.getByLabel("Page width", { exact: true }).selectOption(width);
    const grid = await page.getByTestId("typography-specimen").locator("[data-ds-grid]").boundingBox();
    const overlay = await page.getByTestId("track-overlay").boundingBox();
    expect(Math.abs(grid!.width - overlay!.width)).toBeLessThan(1);
    expect(Math.abs(grid!.x - overlay!.x)).toBeLessThan(1);
  }
});
