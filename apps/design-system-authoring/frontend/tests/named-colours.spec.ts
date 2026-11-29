import {openDesign,selectChoice,waitForDesign} from './fixtures/design-authoring';
import {test, expect} from "./fixtures/design-authoring";
import AxeBuilder from "@axe-core/playwright";
import {readFileSync, writeFileSync} from "node:fs";
import {contrastRatio} from "@kanbien/design-system/colour";

const index = JSON.parse(readFileSync(new URL("../../../../packages/colour-catalogue/01.tokens/generated/named-colours-index.json", import.meta.url), "utf8")) as {
  colours: {name:string;hex:string;category:string;lightness:number;tone:Record<string,number>}[];
};

test("complete collection: cumulative scrolling, category/search and sidebar retention", async ({page}) => {
  const errors: string[] = []; page.on("pageerror", error => errors.push(error.message));
  await openDesign(page,"/colour/named-colours");
  await expect(page.getByRole("heading", {name: "Named colours", exact: true, level: 1})).toBeVisible();
  const cards = page.locator(".named-colour-card");
  await expect(cards).toHaveCount(96);
  await expect(page.getByRole("status", {name:"Colour results"})).toContainText("32,004 colours");
  await expect(page.getByRole('link',{name:'Named colours',exact:true})).toHaveAttribute('aria-current','page');
  const first = await cards.first().textContent();
  await page.locator(".named-colour-load-more").scrollIntoViewIfNeeded();
  await expect(cards).toHaveCount(192);
  await expect(cards.first()).toHaveText(first!);
  await page.locator(".named-colour-load-more").scrollIntoViewIfNeeded();
  await expect(cards).toHaveCount(288);
  expect(await cards.locator("h2").allTextContents()).toEqual(index.colours.slice(0,288).map(c=>c.name));
  const category = page.getByRole("combobox", {name: "Colour category", exact: true});
  await category.selectOption("green");
  await expect(page.getByRole("status", {name:"Colour results"})).toContainText("Showing 1–96");
  await expect(cards).toHaveCount(96);
  expect(await cards.locator(".named-colour-caption>span").allTextContents()).toEqual(Array(96).fill("green"));
  const search = page.getByRole("searchbox", {name: "Search name or HEX", exact: true});
  await category.selectOption("all"); await search.fill("#ff0000");
  await expect(cards).toHaveCount(1); await expect(cards.first()).toContainText("Red");
  expect(await cards.first().locator(".named-colour-swatch").evaluate(n => getComputedStyle(n).backgroundColor)).toBe("rgb(255, 0, 0)");
  await page.getByRole("button", {name: "Hide settings", exact: true}).click(); await page.getByRole("button", {name: "Show settings", exact: true}).click();
  await expect(search).toHaveValue("#ff0000");
  await search.fill("not-a-real-colour-12345"); await expect(cards).toHaveCount(0); await expect(page.getByText("No colours match these filters.", {exact: false})).toBeVisible();
  await expect(page.getByRole("button", {name: "Load more colours", exact: true})).toBeDisabled();
  await page.getByRole('link',{name:'Colour composer',exact:true}).click();
  await waitForDesign(page);
  await expect(page.getByRole("heading", {name: "Build a colour relationship", exact: true})).toBeVisible();
  expect(errors).toEqual([]);
});

test("tone filters use stored scores, combine with category/search and sort by perceptual lightness", async ({page}) => {
  await openDesign(page,"/colour/named-colours");
  const cards=page.locator(".named-colour-card"),tone=page.getByRole("combobox",{name:"Colour tone",exact:true});
  await expect(cards).toHaveCount(96);
  for(const id of ['pastel','neon','jewel','earth']){
    await tone.selectOption(id);
    const expected=index.colours.filter(c=>c.tone[id]!>=.5);
    await expect(page.getByRole("status", {name:"Colour results"})).toContainText(expected.length.toLocaleString('en-GB')+' colours');
    await expect(cards.locator('h2')).toHaveText(expected.slice(0,96).map(c=>c.name));
  }
  await tone.selectOption('pastel');
  await selectChoice(page,'Colour category','pink');
  await page.getByRole('searchbox',{name:'Search name or HEX',exact:true}).fill('pink');
  const expected=index.colours.filter(c=>c.tone.pastel!>=.5&&c.category==='pink'&&c.name.toLowerCase().includes('pink'));
  for(const order of ['darkest','lightest','catalogue']){
    await page.getByRole('combobox',{name:'Sort colours',exact:true}).selectOption(order);
    const sorted=[...expected];
    if(order!=='catalogue')sorted.sort((a,b)=>(a.lightness-b.lightness)*(order==='darkest'?1:-1));
    await expect(cards.locator('h2')).toHaveText(sorted.slice(0,96).map(c=>c.name));
  }
  await tone.selectOption('all');
  await selectChoice(page,'Colour category','all');
  await page.getByRole('searchbox',{name:'Search name or HEX',exact:true}).fill('');
  for(const order of ['darkest','lightest']){
    await page.getByRole('combobox',{name:'Sort colours',exact:true}).selectOption(order);
    const sorted=[...index.colours].sort((a,b)=>(a.lightness-b.lightness)*(order==='darkest'?1:-1));
    await expect(cards.locator('h2')).toHaveText(sorted.slice(0,96).map(c=>c.name));
  }
});

test("keyboard Load more works without IntersectionObserver and stops at the final partial batch", async ({page}) => {
  await page.addInitScript(()=>{Object.defineProperty(window,'IntersectionObserver',{value:undefined});});
  await openDesign(page,'/colour/named-colours');
  const cards=page.locator('.named-colour-card'),button=page.getByRole('button',{name:'Load more colours',exact:true});
  await expect(cards).toHaveCount(96);
  await button.focus();await page.keyboard.press('Enter');
  await expect(cards).toHaveCount(192);await expect(button).toBeFocused();
  // Black has147 entries: exercise the short final batch and reset after loading.
  await selectChoice(page,'Colour category','black');
  await expect(cards).toHaveCount(96);
  await button.focus();await page.keyboard.press('Enter');
  await expect(cards).toHaveCount(index.colours.filter(c=>c.category==='black').length);
  await expect(button).toBeDisabled();await expect(page.getByText('All matching colours shown')).toBeVisible();
});

test("complete enriched JSON download remains separate from the compact card index", async ({page}) => {
  await openDesign(page,"/colour/named-colours");
  const url = await page.getByRole("link", {name: "Download complete JSON"}).getAttribute("href");
  expect(url).not.toContain('named-colours-index');
  const response = await page.request.get(url!); expect(response.ok()).toBe(true);
  const catalogue = await response.json(); expect(catalogue.colours).toHaveLength(32004); expect(catalogue.source.licenseText).toContain("MIT License");
  expect(catalogue.colours.every((c: {classification?: {version: string}}) => c.classification?.version === '1.0.0')).toBe(true);
  expect(catalogue.classification.version).toBe('perceptual-categories-v1');
  expect(catalogue.colours.every((c:{categoryScores:Record<string,number>;categoryMargin:number})=>Object.keys(c.categoryScores).length===11&&Number.isFinite(c.categoryMargin))).toBe(true);
});

test("HEX copy supports click and keyboard, and explains denied or unavailable clipboard access", async ({page, context}) => {
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await openDesign(page,'/colour/named-colours');
  await page.getByRole('searchbox',{name:'Search name or HEX'}).fill('#ff0000');
  const copy=page.getByRole('button',{name:'Copy #ff0000 for Red',exact:true});
  await copy.click();
  await expect(page.getByRole('status',{name:'Clipboard'})).toHaveText('#ff0000 copied.');
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe('#ff0000');
  await page.getByRole('searchbox',{name:'Search name or HEX'}).fill('#ffffff');
  const white=page.getByRole('button',{name:'Copy #ffffff for White',exact:true});
  await white.focus();await page.keyboard.press('Enter');
  await expect(page.getByRole('status',{name:'Clipboard'})).toHaveText('#ffffff copied.');
  await expect(white).toBeFocused();
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe('#ffffff');
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new Error('Denied');}}}));
  await white.click();await expect(page.getByRole('status',{name:'Clipboard'})).toContainText('Copy unavailable. Select the HEX value to copy manually: #ffffff');
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined}));
  await white.click();await expect(page.getByRole('status',{name:'Clipboard'})).toContainText('Copy unavailable.');
});

test("HEX sits on each swatch with the higher WCAG black or white contrast through hover and focus", async ({page}, info) => {
  await openDesign(page,'/colour/named-colours');
  const search = page.getByRole('searchbox', {name: 'Search name or HEX', exact: true});
  const fixtures = [
    {hex: '#ffffff', ink: '#000000'}, {hex: '#000000', ink: '#ffffff'},
    {hex: '#ff0000', ink: '#000000'}, {hex: '#0000ff', ink: '#ffffff'},
    {hex: '#777777', ink: '#000000'}, {hex: '#757575', ink: '#ffffff'},
  ];
  const scans: {hex: string; violations: unknown[]; incomplete: unknown[]}[] = [];
  for (const {hex, ink} of fixtures) {
    const colour = index.colours.find(c => c.hex === hex)!;
    await search.fill(hex);
    const card = page.locator('.named-colour-card'), swatch = card.locator('.named-colour-swatch');
    const copy = swatch.getByRole('button', {name: `Copy ${hex} for ${colour.name}`, exact: true});
    await expect(card).toHaveCount(1);
    await expect(copy).toHaveText(hex);
    await expect(card.locator('.named-colour-caption h2')).toHaveText(colour.name);
    await expect(card.locator('.named-colour-caption>span')).toHaveText(colour.category);
    await expect(card.locator('.named-colour-caption code')).toHaveCount(0);
    await expect(swatch).toHaveCSS('background-color', `rgb(${[1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`);
    const rgb = ink === '#000000' ? 'rgb(0, 0, 0)' : 'rgb(255, 255, 255)';
    const other = ink === '#000000' ? '#ffffff' : '#000000';
    expect(contrastRatio(hex, ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(hex, ink)).toBeGreaterThan(contrastRatio(hex, other));
    await expect(copy).toHaveCSS('color', rgb);
    await expect(copy.locator('code')).toHaveCSS('color', rgb);
    await expect(copy).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    const [panel, button] = await Promise.all([swatch.boundingBox(), copy.boundingBox()]);
    expect(button!.x).toBeGreaterThanOrEqual(panel!.x);
    expect(button!.y).toBeGreaterThanOrEqual(panel!.y);
    expect(button!.x + button!.width).toBeLessThanOrEqual(panel!.x + panel!.width);
    expect(button!.y + button!.height).toBeLessThanOrEqual(panel!.y + panel!.height);
    expect(button!.height).toBeGreaterThanOrEqual(24);
    await copy.hover();
    await expect(copy).toHaveCSS('color', rgb);
    await copy.focus(); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
    await expect(copy).toBeFocused();
    await expect(copy).toHaveCSS('outline-color', rgb);
    await expect(copy).toHaveCSS('outline-style', 'solid');
    await expect(copy).toHaveCSS('outline-width', '3px');
    await expect(copy.locator('code')).toHaveCSS('color', rgb);
    await page.screenshot({path: info.outputPath(`swatch-${hex.slice(1)}.png`)});
    const scan = await new AxeBuilder({page}).analyze();
    writeFileSync(info.outputPath(`axe-${hex.slice(1)}.json`), JSON.stringify(scan, null, 2));
    scans.push({hex, violations: scan.violations, incomplete: scan.incomplete});
    expect(scan.violations).toEqual([]);
  }
  writeFileSync(info.outputPath('axe-summary.json'), JSON.stringify(scans, null, 2));
});

test("failed asset request can retry without losing filters; source remains local", async ({page}) => {
  let requests = 0, unavailable = true;
  await page.route("**/*named-colours-index.json*", async route => {
    if (route.request().resourceType() !== "fetch") return route.fallback();
    requests++;
    if (unavailable) return route.fulfill({status: 503, body: "Unavailable"});
    return route.fallback();
  });
  await openDesign(page,"/colour/named-colours");
  await expect(page.getByRole("alert")).toContainText("could not be loaded");
  await page.getByRole("searchbox", {name: "Search name or HEX"}).fill("#ffffff");
  const failedRequests = requests; expect(failedRequests).toBeGreaterThanOrEqual(1); unavailable = false;
  await page.getByRole("button", {name: "Retry loading colours"}).click();
  await expect(page.locator(".named-colour-card")).toHaveCount(1);
  await expect(page.getByRole("searchbox", {name: "Search name or HEX"})).toHaveValue("#ffffff");
  expect(requests).toBeGreaterThan(failedRequests);
});

test("keyboard, swatch-independent text and narrow enlarged reflow remain usable", async ({page}, info) => {
  await openDesign(page,"/colour/named-colours"); await expect(page.locator(".named-colour-card")).toHaveCount(96);
  await page.getByRole('main').focus();await expect(page.getByRole('main')).toBeFocused();await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:/^Copy /}).first()).toBeFocused();
  await page.screenshot({path: info.outputPath("desktop.png"), fullPage: false});
  await page.getByRole("searchbox", {name: "Search name or HEX"}).fill("white");await page.getByRole('button',{name:'Hide menu',exact:true}).click();await page.getByRole('button',{name:'Hide settings',exact:true}).click();
  await page.setViewportSize({width: 320, height: 1000});
  await page.addStyleTag({content: "html{font-size:200%!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-block-end:2em!important}"});
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await page.screenshot({path: info.outputPath("mobile.png"), fullPage: false});
  const scan = await new AxeBuilder({page}).analyze(); writeFileSync(info.outputPath("axe.json"), JSON.stringify(scan, null, 2));
  expect(scan.violations).toEqual([]);
});
