import { selectTypographyProfile } from "./typography-controls";
import { test, expect } from "@playwright/test";
import {typographyRoles} from "@kanbien/design-system";
import {brandProfiles,fontAssets} from "@kanbien/design-catalogue";


test("page-first header is sticky, minimizable and keeps navigation below editable controls", async ({page}, info) => {
  await page.goto("/__fixtures/typography");
  for (const id of ["font-settings", "profile-description", "layout-settings"])
    expect(await page.getByTestId(id).evaluate(element => (element as HTMLDetailsElement).open)).toBe(false);
  await expect(page.getByRole("searchbox", {name: "Search profiles", exact: true})).toHaveCount(0);
  await expect(page.getByRole("combobox", {name: "Brand typography profile", exact: true})).toHaveCount(0);
  const header = page.getByRole("banner", {name: "Typography preview controls"});
  const navigation = page.getByRole("navigation", {name: "Design specimens"});
  const controls = page.locator(".preview-header-controls");
  const boxes = await Promise.all([controls.boundingBox(), navigation.boundingBox()]);
  expect(boxes[1]!.y).toBeGreaterThanOrEqual(boxes[0]!.y + boxes[0]!.height - 1);
  await page.evaluate(() => window.scrollTo(0, 1200));
  expect((await header.boundingBox())!.y).toBe(0);
  const expandedHeight = (await header.boundingBox())!.height;
  await page.getByRole("button", {name: "Minimize controls", exact: true}).click();
  await expect(controls).toBeHidden();
  expect((await header.boundingBox())!.height).toBeLessThan(expandedHeight);
  await expect(navigation).toBeVisible();
  await page.getByRole("button", {name: "Expand controls", exact: true}).press("Enter");
  await expect(controls).toBeVisible();
  await selectTypographyProfile(page, "grand-storyteller");
  await page.getByTestId("font-settings").locator(":scope > summary").click();
  const profile = brandProfiles.find(profile => profile.id === "grand-storyteller")!;
  const alternateScale = profile.allowedPresets.find(preset => preset !== profile.defaultPreset)!;
  await page.getByLabel("Type scale", {exact: true}).selectOption(alternateScale);
  await expect(page.getByLabel("Type scale", {exact: true})).toHaveValue(alternateScale);
  await page.screenshot({path: info.outputPath("expanded-header.png")});
  await page.getByRole("button", {name: "Minimize controls", exact: true}).click();
  await page.getByTestId("typography-specimen").scrollIntoViewIfNeeded();
  await page.screenshot({path: info.outputPath("minimized-header.png")});
  await page.getByRole("link", {name: "Layout foundations", exact: true}).click();
  await expect(page).toHaveURL(/\/$/);
});

test("each style reports its requested family and actual size, including responsive and enlarged changes", async ({page}) => {
  await page.goto("/__fixtures/typography");
  const specimen = page.getByTestId("typography-specimen");
  for (const role of typographyRoles) {
    const row = specimen.locator('[data-preview-role="' + role + '"]').first();
    const actual = await row.locator('[data-typography-role="' + role + '"]').first().evaluate(element => {
      const css = getComputedStyle(element);
      return css.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g, "") + " · " + css.fontSize;
    });
    await expect(row.locator(".typography-font-details")).toHaveText(actual);
    await expect(row.getByRole("button")).toHaveText("Switch");
  }
  await page.getByTestId("layout-settings").locator(":scope > summary").click();
  const title = specimen.getByTestId("title-font-details");
  const initial = await title.textContent();
  await page.getByLabel("Enlarge specimen text", {exact: true}).check();
  await expect(title).not.toHaveText(initial!);
  await selectTypographyProfile(page, "grand-storyteller");
  await page.getByLabel("Enlarge specimen text", {exact: true}).uncheck();
  const banner = specimen.getByTestId("banner-font-details");
  const wide = await banner.textContent();
  await page.setViewportSize({width: 320, height: 900});
  await expect(banner).not.toHaveText(wide!);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
});

test("Switch cycles only that role through approved fonts and resets on profile, scale, pairing and design changes", async ({page}) => {
  await page.goto("/__fixtures/typography");
  await selectTypographyProfile(page, "grand-storyteller");
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state", "ready");
  const specimen = page.getByTestId("typography-specimen");
  const banner = specimen.locator('[data-typography-role="banner"]');
  const otherFonts = () => specimen.locator('[data-typography-role]:not([data-typography-role="banner"])')
    .evaluateAll(elements => elements.map(element => ({text: element.textContent, family: getComputedStyle(element).fontFamily, size: getComputedStyle(element).fontSize})));
  const initial = await banner.evaluate(element => ({family: getComputedStyle(element).fontFamily, tag: element.tagName, text: element.textContent}));
  const others = await otherFonts();
  const button = specimen.getByRole("button", {name: "Switch banner font", exact: true});
  const profile = brandProfiles.find(profile => profile.id === "grand-storyteller")!;
  const approved = new Set(profile.pairings.filter(pair => pair.recommended).map(pair => pair.banner));
  for (let i = 0; i < approved.size; i++) {
    await button.click();
    if (i < approved.size - 1) {
      await expect(specimen.getByTestId("banner-font-loading-status")).toHaveAttribute("data-font-load-state", "ready");
      expect(await banner.evaluate(element => getComputedStyle(element).fontFamily)).not.toBe(initial.family);
    }
    expect(await otherFonts()).toEqual(others);
    expect(await banner.evaluate(element => ({tag: element.tagName, text: element.textContent}))).toEqual({tag: initial.tag, text: initial.text});
  }
  expect(await banner.evaluate(element => getComputedStyle(element).fontFamily)).toBe(initial.family);
  await expect(specimen.getByTestId("banner-font-loading-status")).toHaveCount(0);
  for (const action of ["scale", "pairing", "profile", "design"]) {
    await selectTypographyProfile(page, "grand-storyteller");
    await button.click();
    await expect(specimen.getByTestId("banner-font-loading-status")).toHaveCount(1);
    if (action === "profile") await selectTypographyProfile(page, "voice-2222");
    else if (action === "design") {
      await page.getByTestId("layout-settings").locator(":scope > summary").click();
      await page.getByLabel("Design system", {exact: true}).selectOption("design-two");
    } else {
      const settings = page.getByTestId("font-settings");
      if (!await settings.evaluate(element => (element as HTMLDetailsElement).open)) await settings.locator(":scope > summary").click();
      await page.getByLabel(action === "scale" ? "Type scale" : "Font pairing", {exact: true}).selectOption(action === "scale" ? profile.allowedPresets.find(preset => preset !== profile.defaultPreset)! : profile.pairings.filter(pair => pair.recommended)[1]!.id);
    }
    await expect(specimen.getByTestId("banner-font-loading-status")).toHaveCount(0);
  }
});

test("original mode can explore one neutral alternative without changing the global selection or shared roles", async ({page}) => {
  await page.goto("/__fixtures/typography");
  const specimen = page.getByTestId("typography-specimen");
  const title = specimen.locator('[data-typography-role="title"]');
  const before = await title.evaluate(element => getComputedStyle(element).fontFamily);
  const paragraph = specimen.locator('[data-preview-role="paragraph"] [data-typography-role]');
  const reading = await paragraph.evaluate(element => getComputedStyle(element).fontFamily);
  await specimen.getByRole("button", {name: "Switch title font", exact: true}).click();
  await expect(specimen.getByTestId("title-font-loading-status")).toHaveAttribute("data-font-load-state", "ready");
  expect(await title.evaluate(element => getComputedStyle(element).fontFamily)).not.toBe(before);
  expect(await paragraph.evaluate(element => getComputedStyle(element).fontFamily)).toBe(reading);
  await expect(page.getByTestId("brand-profile-name")).toHaveAttribute("data-profile", "");
  for (const name of ["Switch eyebrow font", "Switch inline code font", "Switch code block font"])
    await expect(specimen.getByRole("button", {name, exact: true})).toBeDisabled();
  await page.reload();
  expect(await title.evaluate(element => getComputedStyle(element).fontFamily)).toBe(before);
});

test("a failed local font request reports fallback safely and a reset removes its obsolete status", async ({page}) => {
  await page.goto("/__fixtures/typography");
  await selectTypographyProfile(page, "grand-storyteller");
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state", "ready");
  const profile = brandProfiles.find(profile => profile.id === "grand-storyteller")!;
  const current = profile.pairings.find(pair => pair.id === profile.defaultPairing)!;
  const next = profile.pairings.find(pair => pair.recommended && pair.banner !== current.banner)!;
  const asset = fontAssets.find(font => font.id === next.banner)!;
  await page.route("**/" + asset.faces[0]!.file, route => route.abort());
  const specimen = page.getByTestId("typography-specimen");
  await specimen.getByRole("button", {name: "Switch banner font", exact: true}).click();
  await expect(specimen.getByTestId("banner-font-loading-status")).toHaveAttribute("data-font-load-state", "failed");
  await expect(specimen.getByTestId("banner-font-loading-status")).toContainText("fallback");
  await selectTypographyProfile(page, "");
  await expect(specimen.getByTestId("banner-font-loading-status")).toHaveCount(0);
});

test("minimized and expanded controls remain contained and keyboard usable in narrow RTL enlarged text", async ({page}, info) => {
  await page.setViewportSize({width: 320, height: 900});
  await page.goto("/__fixtures/typography");
  await page.evaluate(() => document.documentElement.style.fontSize = "32px");
  await page.getByTestId("layout-settings").locator(":scope > summary").click();
  await page.getByLabel("Direction", {exact: true}).selectOption("rtl");
  await page.getByLabel("Enlarge specimen text", {exact: true}).check();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await page.getByRole("button", {name: "Minimize controls", exact: true}).press("Enter");
  const specimen = page.getByTestId("typography-specimen");
  await specimen.getByRole("button", {name: "Switch banner font", exact: true}).press("Enter");
  await expect(specimen.getByTestId("banner-font-loading-status")).toHaveAttribute("data-font-load-state", "ready");
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await page.getByRole("button", {name: "Expand controls", exact: true}).press("Enter");
  await expect(page.getByLabel("Direction", {exact: true})).toHaveValue("rtl");
  await page.screenshot({path: info.outputPath("narrow-rtl-header.png")});
});

for (const role of typographyRoles.filter(role => role !== "code" && role !== "eyebrow")) test(role + ": Switch isolates approved alternatives and keeps the computed inspector current", async ({page}) => {
  await page.goto("/__fixtures/typography");
  await page.getByText("Computed typography role settings", {exact: true}).click();
  const specimen = page.getByTestId("typography-specimen");
    await selectTypographyProfile(page, "grand-storyteller");
    const row = specimen.locator('[data-preview-role="' + role + '"]');
    const button = row.getByRole("button");
    const otherFamilies = () => specimen.locator('[data-typography-role]:not([data-typography-role="' + role + '"])')
      .evaluateAll(elements => elements.map(element => ({family: getComputedStyle(element).fontFamily, size: getComputedStyle(element).fontSize})));
    const before = await otherFamilies();
    const original = await row.locator('[data-typography-role="' + role + '"]').evaluate(element => getComputedStyle(element).fontFamily);
    await expect(button).toBeEnabled();
    await button.click();
    await expect(row.getByTestId(role + "-font-loading-status")).toHaveAttribute("data-font-load-state", "ready");
    expect(await otherFamilies()).toEqual(before);
    const family = await row.locator('[data-typography-role="' + role + '"]').evaluate(element => getComputedStyle(element).fontFamily);
    expect(family).not.toBe(original);
    await expect(page.locator('[data-computed-role="' + role + '"] [data-font-field="family"]')).toHaveText(family);
});

test("reset during a delayed local face load cannot publish an obsolete result", async ({page}) => {
  await page.goto("/__fixtures/typography");
  await selectTypographyProfile(page, "grand-storyteller");
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state", "ready");
  const profile = brandProfiles.find(profile => profile.id === "grand-storyteller")!;
  const current = profile.pairings.find(pair => pair.id === profile.defaultPairing)!;
  const next = profile.pairings.find(pair => pair.recommended && pair.banner !== current.banner)!;
  const asset = fontAssets.find(font => font.id === next.banner)!;
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  let arrived!: () => void;
  const requested = new Promise<void>(resolve => { arrived = resolve; });
  await page.route("**/" + asset.faces[0]!.file, async route => { arrived(); await pending; await route.continue(); });
  const specimen = page.getByTestId("typography-specimen");
  await specimen.getByRole("button", {name: "Switch banner font", exact: true}).click();
  await requested;
  await expect(specimen.getByTestId("banner-font-loading-status")).toHaveAttribute("data-font-load-state", "loading");
  await selectTypographyProfile(page, "");
  release();
  await page.evaluate(async () => { await document.fonts.ready; });
  await expect(specimen.getByTestId("banner-font-loading-status")).toHaveCount(0);
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state", "system");
  expect(await specimen.locator('[data-typography-role="banner"]').evaluate(element => getComputedStyle(element).fontFamily)).toContain("system-ui");
});
