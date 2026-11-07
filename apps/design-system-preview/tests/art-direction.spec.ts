import { test, expect } from "@playwright/test";
import {artDirection,brandProfiles,brandTypographyOptions,bundledFontFamilies} from "@kanbien/design-catalogue";


test("art direction exposes all five definitions and nineteen proposed boards without implying approval", async ({page}) => {
  await page.goto("/__fixtures/art-direction");
  await expect(page.getByRole("heading", {name: "Brand art direction", exact: true})).toBeVisible();
  await expect(page.getByRole("link", {name: "Art direction", exact: true})).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("link", {name: "Layout foundations", exact: true})).not.toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("group", {name: "Choose a reference direction"}).getByRole("button")).toHaveCount(19);
  await expect(page.getByTestId("art-direction-brief")).toHaveAttribute("data-review-status", "proposed");
  await page.getByText("Nine spectra / all five positions", {exact: true}).click();
  for (const axis of artDirection.axes) {
    const section = page.getByRole("region", {name: axis.label, exact: true});
    await expect(section.locator("ol > li")).toHaveCount(5);
    await expect(section).toContainText(axis.question);
    await expect(section).toContainText(axis.notImplied[0]);
  }
  await page.getByText("Expression rules / display, reading and interface", {exact: true}).click();
  for (const policy of artDirection.rolePolicies) {
    const region = page.getByRole("region", {name: policy.label, exact: true});
    await expect(region).toContainText(policy.purpose);
    await expect(region).toContainText(policy.require[0]);
    await expect(region).toContainText(policy.forbid[0]);
  }
  await page.getByText("Assumed context and non-negotiable requirements", {exact: true}).click();
  await expect(page.getByText(artDirection.invariants[3], {exact: true})).toBeVisible();
  await expect(page.getByText(/default assumptions, not audience research/)).toBeVisible();
});

for (const reference of artDirection.references) test(`reference ${reference.id}: role-specific brief, explicit sample state and independent neutral scope`, async ({page}) => {
  const errors: string[] = []; page.on("pageerror", error => errors.push(error.message));
  await page.goto("/__fixtures/art-direction");
  await page.getByLabel("Legacy comparison", {exact: true}).check();
  await page.getByRole("button", {name: reference.label, exact: true}).click();
  const brief = page.getByTestId("art-direction-brief");
  await expect(brief).toHaveAttribute("data-reference", reference.id);
  await expect(brief).toContainText(reference.intent);
  await expect(page.getByTestId("art-review-question")).toHaveText(reference.reviewQuestion);
  await brief.getByText("Future subset guidance", {exact: true}).click();
  await expect(brief).toContainText("Conceptual directions — not implemented token values");
  await expect(brief).toContainText(reference.domains.colour);
  for (const channel of ["display", "reading", "interface"] as const) {
    const region = brief.getByRole("region", {name: channel + " requirements", exact: true});
    await expect(region).toContainText(reference.typography[channel].mustShow[0]);
    await region.getByText("Options and limits", {exact: true}).click();
    await expect(region).toContainText(reference.typography[channel].mustNot[0]);
  }
  await expect(page.getByTestId("art-sample-state")).toHaveAttribute("data-sample-state", reference.sample.kind);
  const selected = page.getByTestId("art-selected-sample");
  if (reference.sample.kind === "uncalibrated") {
    await expect(selected).toHaveCount(0);
    await expect(page.getByTestId("art-selected-font-status")).toHaveCount(0);
    await expect(page.getByTestId("art-sample-state")).toContainText(reference.sample.reason);
    await expect(page.getByTestId("art-neutral-sample")).toHaveAttribute("data-reference", "neutral");
    await expect(page.getByTestId("art-neutral-font-status")).toHaveAttribute("data-font-load-state", "ready");
    expect(errors).toEqual([]); return;
  }
  await expect(selected).toContainText("Legacy four-axis comparison");
  const profileId = reference.sample.profile;
  const profile = brandProfiles.find(profile => profile.id === profileId)!;
  const selection = brandTypographyOptions.find(option => option.profile === profile.id && option.pairing === profile.defaultPairing && option.preset === profile.defaultPreset)!;
  await expect(selected.locator("[data-ds-typography]")).toHaveAttribute("data-ds-typography", selection.id);
  await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state", "ready");
  const pairing = profile.pairings.find(pair => pair.id === selection.pairing)!;
  for (const [role, key] of [["banner","banner"],["heading-2","heading"],["paragraph","body"]] as const) {
    const element = selected.locator('[data-typography-role="' + role + '"]');
    const font = bundledFontFamilies.find(font => font.id === pairing[key])!;
    expect(await element.evaluate(element => getComputedStyle(element).fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g, ""))).toBe(font.family);
  }
  await expect(selected.locator('[data-typography-role="banner"]')).toHaveText(artDirection.sampleContent.banner);
  await expect(selected.locator('[data-typography-role="paragraph"]')).toHaveText(artDirection.sampleContent.body);
  await expect(selected.getByRole("region", {name: "Interface text example"})).toContainText(artDirection.sampleContent.interfaceHelp);
  expect(await selected.locator('[data-typography-role="banner"]').evaluate(element => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(48);
  if (reference.id === "neutral") await expect(page.getByTestId("art-neutral-sample")).toHaveCount(0);
  else {
    await expect(page.getByTestId("art-neutral-sample")).toHaveAttribute("data-reference", "neutral");
    await expect(page.getByTestId("art-neutral-sample").locator('[data-typography-role="paragraph"]')).toHaveText(artDirection.sampleContent.body);
    await expect(page.getByTestId("art-neutral-font-status")).toHaveAttribute("data-font-load-state", "ready");
  }
  expect(errors).toEqual([]);
});

test("reference selection is keyboard operable, not persisted, and leaves the existing typography route unchanged", async ({page}) => {
  await page.goto("/__fixtures/art-direction");
  const disruptive = page.getByRole("button", {name: artDirection.references.find(ref => ref.id === "disruptive")!.label, exact: true});
  await disruptive.focus(); await expect(disruptive).toBeFocused(); await disruptive.press("Enter");
  await expect(disruptive).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("art-direction-brief")).toHaveAttribute("data-reference", "disruptive");
  await page.reload();
  await expect(page.getByTestId("art-direction-brief")).toHaveAttribute("data-reference", "neutral");
  await page.getByRole("link", {name: "Typography", exact: true}).click();
  await expect(page.getByRole("heading", {name: "Kanbien / Typography", exact: true})).toBeVisible();
  await expect(page.getByTestId("typography-specimen").locator("[data-ds-typography]")).toHaveCount(0);
  await page.getByRole("link", {name: "Art direction", exact: true}).click();
  await expect(page.getByTestId("art-direction-brief")).toHaveAttribute("data-reference", "neutral");
});

test("reference boards remain contained at narrow, RTL and enlarged sizes and produce review candidates", async ({page}, info) => {
  await page.goto("/__fixtures/art-direction");
  await page.getByLabel("Legacy comparison", {exact: true}).check();
  await page.getByRole("button", {name: artDirection.references.find(ref => ref.id === "maximalist")!.label, exact: true}).click();
  await expect(page.getByTestId("art-selected-font-status")).toHaveAttribute("data-font-load-state", "ready");
  await page.getByTestId("art-selected-sample").scrollIntoViewIfNeeded();
  await page.screenshot({path: info.outputPath("art-direction-maximalist-desktop.png"), fullPage: true});
  await page.setViewportSize({width: 320, height: 900});
  await page.evaluate(() => { document.documentElement.dir = "rtl"; document.documentElement.style.fontSize = "200%"; });
  for (const title of ["Assumed context and non-negotiable requirements", "Nine spectra / all five positions", "Expression rules / display, reading and interface"]) {
    await page.getByText(title, {exact: true}).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
    await page.getByText(title, {exact: true}).click();
  }
  for (const id of ["disruptive", "maximalist", "approachable", "historical", "futuristic", "serious", "playful"]) {
    await page.getByRole("button", {name: artDirection.references.find(ref => ref.id === id)!.label, exact: true}).click();
    const ref = artDirection.references.find(ref => ref.id === id)!;
    await expect(page.getByTestId(ref.sample.kind === "uncalibrated" ? "art-neutral-font-status" : "art-selected-font-status")).toHaveAttribute("data-font-load-state", "ready");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  }
  await page.screenshot({path: info.outputPath("art-direction-accessible-narrow-rtl-enlarged.png"), fullPage: true});
});

test("legacy new-axis anchors remain explicitly uncalibrated when new proposals exist", async ({page}) => {
  await page.goto("/__fixtures/art-direction");
  await page.getByLabel("Legacy comparison", {exact: true}).check();
  for (const id of ["historical", "futuristic", "serious", "playful"] as const) {
    const button = page.getByRole("button", {name: artDirection.references.find(ref => ref.id === id)!.label, exact: true});
    await button.focus(); await button.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("art-sample-state")).toHaveAttribute("data-sample-state", "uncalibrated");
    await expect(page.getByTestId("art-selected-sample")).toHaveCount(0);
  }
  await page.reload();
  await expect(page.getByTestId("art-direction-brief")).toHaveAttribute("data-reference", "neutral");
});
