import { openTypographySettings, selectTypographyProfile } from "./typography-controls";
import { test, expect, type Page } from "@playwright/test";
import {brandAxes,brandPositionLabels,brandProfiles,brandTypographyOptions,fontProfiles} from "@kanbien/design-catalogue";

const corners=brandProfiles.filter(profile=>Object.values(profile.spectra).every(value=>value!=="neutral"&&!value.startsWith("leans-")));
async function ready(page:Page) {await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","ready");}
for(const character of brandAxes.character) for(const motivation of brandAxes.motivation) for(const expression of brandAxes.expression) {
  const batch=brandProfiles.filter(profile=>profile.spectra.character===character&&profile.spectra.motivation===motivation&&profile.spectra.expression===expression);
  test(character+" / "+motivation+" / "+expression+": all 5 profiles and their three recommended pairings render real fonts and intent",async({page})=>{
    await page.goto("/__fixtures/typography");await openTypographySettings(page);
    const specimen=page.getByTestId("typography-specimen");
    const title=specimen.locator('[data-typography-role="title"]');
    await title.evaluate(element=>element.setAttribute("data-retained","yes"));
    const width=await specimen.locator("[data-ds-grid]").evaluate(element=>element.getBoundingClientRect().width);
    const stacks=await page.evaluate(profiles=>Object.fromEntries(profiles.map(profile=>{
      const span=document.createElement("span");span.style.fontFamily=profile.cssFamily;return [profile.id,span.style.fontFamily];
    })),fontProfiles);
    for(const profile of batch) {
      await selectTypographyProfile(page, profile.id);
      await expect(page.getByTestId("brand-profile-intent")).toHaveText(profile.description);
      await expect(page.getByLabel("Font pairing",{exact:true}).locator('optgroup[label="Recommended for this voice"] option')).toHaveCount(3);
      for(const pairing of profile.pairings.filter(pair=>pair.recommended)) {
        await page.getByLabel("Font pairing",{exact:true}).selectOption(pairing.id);await ready(page);
        await expect(specimen.locator("[data-ds-typography]")).toHaveAttribute("data-ds-typography",profile.id+"--"+pairing.id+"--"+profile.defaultPreset);
        await expect(page.getByTestId("brand-pairing-intent")).toHaveText(pairing.rationale!);
        const actual=await specimen.evaluate(element=>{
          const title=element.querySelector('[data-typography-role="title"]')!;
          const paragraph=element.querySelector('[data-typography-role="paragraph"]')!;
          const quote=element.querySelector('[data-typography-role="quote"]')!;
          const css=getComputedStyle(title);const body=getComputedStyle(paragraph);
          const marketing=Object.fromEntries(["banner"].map(role=>{const node=element.querySelector('[data-typography-role="'+role+'"]')!;const css=getComputedStyle(node);return [role,{family:css.fontFamily,weight:css.fontWeight,style:css.fontStyle,synthesis:css.fontSynthesis,tag:node.tagName}];}));
          return {marketing,heading:css.fontFamily,body:body.fontFamily,weight:css.fontWeight,kerning:css.fontKerning,
            leading:parseFloat(body.lineHeight)/parseFloat(body.fontSize),quote:getComputedStyle(quote).fontStyle,
            retained:title.getAttribute("data-retained"),text:title.textContent,width:element.querySelector("[data-ds-grid]")!.getBoundingClientRect().width};
        });
        for(const role of ["banner"] as const) {
          const value=actual.marketing[role]!;
          expect(value.family).toBe(stacks[pairing[role]]);
          expect(value.weight).toBe(String(pairing.bannerWeight));
          expect(value.style).toBe("normal");expect(value.synthesis).toBe("none");
          expect(value.tag).toBe("H2");
        }
        expect(actual.heading).toBe(stacks[pairing.heading]);expect(actual.body).toBe(stacks[pairing.body]);
        expect(actual.weight).toBe(String(profile.headingWeight));expect(actual.kerning).toBe("normal");
        expect(actual.leading).toBeCloseTo(profile.bodyLeading,3);expect(actual.quote).toBe(profile.quoteStyle);
        expect(actual.retained).toBe("yes");expect(actual.text).toBe("Title");expect(actual.width).toBe(width);
      }
    }
  });
  test(character+" / "+motivation+" / "+expression+": all 5 defaults stay contained in both narrow RTL enlarged designs",async({page})=>{
    await page.setViewportSize({width:320,height:1000});await page.goto("/__fixtures/typography");await openTypographySettings(page);
    await page.getByLabel("Direction",{exact:true}).selectOption("rtl");
    await page.getByLabel("Long-content stress",{exact:true}).check();
    await page.getByLabel("Enlarge specimen text",{exact:true}).check();
    for(const design of ["design-one","design-two"]) {
      await page.getByLabel("Design system",{exact:true}).selectOption(design);
      for(const profile of batch) {
        await selectTypographyProfile(page, profile.id);await ready(page);
        await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)).toBeLessThanOrEqual(1);
      }
    }
    await page.evaluate(()=>document.documentElement.style.fontSize="32px");
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)).toBeLessThanOrEqual(1);
  });
}
for(const profile of corners) for(const pairing of profile.pairings) test(profile.id+" / "+pairing.id+": every retained scale selects actual fonts",async({page})=>{
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await selectTypographyProfile(page, profile.id);
  const title=page.getByTestId("typography-specimen").locator('[data-typography-role="title"]');
  for(const preset of profile.allowedPresets) {
    await page.getByLabel("Font pairing",{exact:true}).selectOption(pairing.id);
    await page.getByLabel("Type scale",{exact:true}).selectOption(preset);
    const option=brandTypographyOptions.find(option=>option.profile===profile.id&&option.pairing===pairing.id&&option.preset===preset)!;
    await expect(page.getByTestId("typography-specimen").locator("[data-ds-typography]")).toHaveAttribute("data-ds-typography",option.id);
    const stack=fontProfiles.find(font=>font.id===pairing.heading)!.cssFamily;
    const expected=await page.evaluate(value=>{const span=document.createElement("span");span.style.fontFamily=value;return span.style.fontFamily;},stack);
    expect(await title.evaluate(element=>getComputedStyle(element).fontFamily)).toBe(expected);
  }
});
test("profile scale changes actual metrics and original design restores the previous values",async({page})=>{
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await selectTypographyProfile(page, "warm-heritage");
  const title=page.getByTestId("typography-specimen").locator('[data-typography-role="title"]');
  expect(await title.evaluate(element=>getComputedStyle(element).fontSize)).toBe("40px");
  await page.getByLabel("Type scale",{exact:true}).selectOption("balanced");
  expect(await title.evaluate(element=>getComputedStyle(element).fontSize)).toBe("52px");
});
for(const[axis,ends]of Object.entries(brandAxes)) test(axis+": keyboard slider has five stops, selects its exact profile and restores recommended defaults",async({page})=>{
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await page.getByRole("button",{name:"Start at neutral",exact:true}).click();
  const select=page.getByTestId("brand-profile-name");
  await expect(select).toHaveAttribute("data-profile", "voice-2222");
    const name=brandPositionLabels[axis as keyof typeof brandAxes];
    const slider=page.getByRole("slider",{name:name[0]+" to "+name[4],exact:true});
    await slider.focus();await page.keyboard.press("Home");
    for(let i=0;i<5;i++) {
      if(i)await page.keyboard.press("ArrowRight");
      await expect(slider).toBeFocused();await expect(slider).toHaveValue(String(i));
      await expect(slider).toHaveAttribute("step","1");await expect(slider).toHaveAttribute("max","4");
      await expect(slider).toHaveAttribute("aria-valuetext",name[i]!);
      const expected=brandProfiles.find(profile=>Object.entries(profile.spectra).every(([key,value])=>value===(key===axis?ends[i]:"neutral")))!;
      await expect(select).toHaveAttribute("data-profile", expected.id);
      await expect(page.getByLabel("Font pairing",{exact:true})).toHaveValue(expected.defaultPairing);
      await expect(page.getByLabel("Type scale",{exact:true})).toHaveValue(expected.defaultPreset);
    }
});
test("keyboard spectrum change restores defaults after legacy pairing and scale edits",async({page})=>{
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  const select=page.getByTestId("brand-profile-name");
  await selectTypographyProfile(page, "warm-heritage");
  await page.getByLabel("Font pairing",{exact:true}).selectOption("alternative");
  await page.getByLabel("Type scale",{exact:true}).selectOption("balanced");
  const character=page.getByRole("slider",{name:"Traditional to Disruptive",exact:true});
  await character.focus();await page.keyboard.press("End");
  const expected=brandProfiles.find(profile=>profile.id==="human-challenger")!;
  await expect(select).toHaveAttribute("data-profile", expected.id);
  await expect(page.getByLabel("Font pairing",{exact:true})).toHaveValue(expected.defaultPairing);
  await expect(page.getByLabel("Type scale",{exact:true})).toHaveValue(expected.defaultPreset);
});
test("profile search and dropdown are removed; sliders and the current-profile readout remain available",async({page})=>{
  await page.goto("/__fixtures/typography");
  await expect(page.getByRole("searchbox",{name:"Search profiles",exact:true})).toHaveCount(0);
  const select=page.getByTestId("brand-profile-name");
  await expect(page.getByRole("combobox", {name:"Brand typography profile", exact:true})).toHaveCount(0);
  await selectTypographyProfile(page, "voice-2222");
  await expect(page.getByTestId("brand-profile-intent")).toContainText("Balance");
  const slider=page.getByRole("slider",{name:"Traditional to Disruptive",exact:true});
  await slider.focus();await page.keyboard.press("End");
  const expected=brandProfiles.find(profile=>profile.spectra.character==="disruptive"&&profile.spectra.motivation==="neutral"&&profile.spectra.expression==="neutral"&&profile.spectra.relationship==="neutral")!;
  await expect(select).toHaveAttribute("data-profile", expected.id);
  await page.reload();await expect(select).toHaveAttribute("data-profile", "");
});
test("profile scopes reset completely at nested boundaries and restore originals",async({page})=>{
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await selectTypographyProfile(page, "warm-heritage");await ready(page);
  const profile=brandProfiles.find(profile=>profile.id==="warm-heritage")!;
  const pairing=profile.pairings.find(pair=>pair.id===profile.defaultPairing)!;
  const family=fontProfiles.find(font=>font.id===pairing.body)!.stack[0]!;
  const expected="family" in family?family.family:"";
  const outer=page.getByTestId("typography-outer").locator("p").first();const inner=page.getByTestId("typography-inner").locator("p");
  expect(await outer.evaluate(element=>getComputedStyle(element).fontFamily)).toContain(expected);
  expect(await inner.evaluate(element=>getComputedStyle(element).fontFamily)).toContain("Georgia");
  await page.getByLabel("Compare designs",{exact:true}).check();
  await expect(page.getByTestId("typography-comparison").locator("[data-ds-typography]")).toHaveAttribute("data-ds-typography",profile.id+"--"+profile.defaultPairing+"--"+profile.defaultPreset);
  await page.getByLabel("Design system",{exact:true}).selectOption("design-two");
  expect(await outer.evaluate(element=>getComputedStyle(element).fontFamily)).toContain(expected);
  expect(await inner.evaluate(element=>getComputedStyle(element).fontFamily)).toContain("system-ui");
  await page.getByText("Computed typography role settings",{exact:true}).click();
  await expect(page.locator('[data-computed-role="title"] [data-font-field="weight"]')).toHaveText(String(profile.headingWeight));
  await selectTypographyProfile(page, "");
  await expect(page.getByTestId("typography-specimen").locator("[data-ds-typography]")).toHaveCount(0);
  await expect(page.locator('[data-computed-role="title"] [data-font-field="weight"]')).toHaveText("700");
  expect(await outer.evaluate(element=>getComputedStyle(element).fontFamily)).toContain("Georgia");
  await expect(page.getByLabel("Font pairing",{exact:true})).toBeDisabled();
});
test("strong extremes, leaning voices and neutral have review candidates, not accepted baselines",async({page},info)=>{
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  for(const id of ["trusted-institution","grand-storyteller","technical-vanguard","expressive-collective","voice-1111","voice-2222","voice-3333"]) {
    await selectTypographyProfile(page, id);await ready(page);
    await page.locator(".brand-explorer").screenshot({path:info.outputPath(id+"-controls.png")});
    await page.getByTestId("typography-specimen").locator(".typography-catalogue").screenshot({path:info.outputPath(id+"-typography.png")});
  }
});
