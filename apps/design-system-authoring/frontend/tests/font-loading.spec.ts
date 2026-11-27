import { openTypographySettings, selectTypographyProfile } from "./typography-controls";
import { test, expect, type Page, type Response } from "@playwright/test";
import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import {fontAssets,brandProfiles} from "@kanbien/design-catalogue";


async function select(page:Page,profile="warm-heritage",pairing="lora-with-source-sans-3") {
  await selectTypographyProfile(page, profile);
  await page.getByLabel("Font pairing",{exact:true}).selectOption(pairing);
}
async function ready(page:Page) {
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","ready");
}
function expectedProfileFaces(visited: readonly typeof brandProfiles[number][]) {
  const expected = new Set<string>();
  for (const profile of visited) {
    const pair = profile.pairings.find(pair => pair.id === profile.defaultPairing)!;
    const requests = [
      {id:pair.banner, weight:pair.bannerWeight, style:"normal"},
      {id:pair.heading, weight:profile.headingWeight, style:"normal"},
      {id:pair.body, weight:400, style:"normal"},
      ...(profile.quoteStyle === "italic" ? [{id:pair.body, weight:400, style:"italic"}] : []),
    ];
    for (const request of requests) {
      const font = fontAssets.find(font => font.id === request.id);
      if (!font) continue;
      const face = font.faces.find(face => face.style === request.style && request.weight >= face.minimumWeight && request.weight <= face.maximumWeight);
      if (!face) throw new Error("expected-profile-face-unavailable");
      expected.add(face.sha256);
    }
  }
  return expected;
}
async function proveResponses(responses:Response[],origin:string) {
  const expected=new Set<string>(fontAssets.flatMap(font=>font.faces.map(face=>face.sha256)));
  const observed = new Set<string>();
  for(const response of responses) {
    expect(new URL(response.url()).origin).toBe(origin);
    expect(response.status()).toBe(200);
    const bytes=await response.body();
    expect(bytes.toString("ascii",0,4)).toBe("wOF2");
    const hash = createHash("sha256").update(bytes).digest("hex");
    expect(expected.has(hash)).toBe(true);observed.add(hash);
  }
  return observed;
}
test("only faces from visited slider profiles load, from this app, with public licence notices",async({page})=>{
  const responses:Response[]=[];const external:string[]=[];
  page.on("response",response=>{if(response.url().includes(".woff2"))responses.push(response);});
  page.on("request",request=>{if(new URL(request.url()).origin!=="http://127.0.0.1:5178")external.push(request.url());});
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","system");
  expect(responses).toHaveLength(0);
  const visited = await selectTypographyProfile(page, "warm-heritage");await ready(page);
  const expected = expectedProfileFaces(visited);
  await expect.poll(() => responses.length).toBe(expected.size);
  expect([...(await proveResponses(responses,"http://127.0.0.1:5178"))].sort()).toEqual([...expected].sort());
  const loaded=await page.evaluate(()=>Array.from(document.fonts).filter(face=>face.status==="loaded")
    .map(face=>({family:face.family.replace(/^["']|["']$/g,""),style:face.style})));
  expect(loaded).toEqual(expect.arrayContaining([
    {family:"Cormorant Garamond Variable",style:"normal"},
    {family:"Nunito Variable",style:"normal"},
    {family:"Nunito Variable",style:"italic"},
  ]));
  expect(external).toEqual([]);
  const link=page.getByRole("link",{name:"Bundled font licences and notices"});
  const notice=await page.request.get((await link.getAttribute("href"))!);
  expect(notice.status()).toBe(200);
  const text=await notice.text();
  for(const font of fontAssets) expect(text).toContain(font.label);
  expect(text).toContain("SIL OPEN FONT LICENSE Version 1.1");
  expect(text).toContain("Copyright 2010-2020 Adobe");
});
const pairingFonts=fontAssets.filter(font=>brandProfiles.some(profile=>profile.pairings.some(pair=>pair.recommended&&[pair.banner,pair.heading,pair.body].includes(font.id))));
for(const offset of Array.from({length:Math.ceil(pairingFonts.length/7)},(_,index)=>index*7)) test("bundled family group "+(offset/7+1)+" reaches loaded FontFaceSet entries through approved pairings",async({page})=>{
  const responses:Response[]=[];page.on("response",response=>{if(response.url().includes(".woff2"))responses.push(response);});
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  for(const font of pairingFonts.slice(offset,offset+7)) {
    const profile=brandProfiles.find(profile=>profile.pairings.some(pair=>pair.recommended&&([pair.banner,pair.heading,pair.body].includes(font.id))))!;
    const pairing=profile.pairings.find(pair=>pair.recommended&&([pair.banner,pair.heading,pair.body].includes(font.id)))!;
    await select(page,profile.id,pairing.id);await ready(page);
  }
  const loaded=await page.evaluate(()=>Array.from(document.fonts).filter(face=>face.status==="loaded").map(face=>face.family.replace(/^["']|["']$/g,"")));
  for(const font of pairingFonts.slice(offset,offset+7)) expect(loaded).toContain(font.family);
  await proveResponses(responses,"http://127.0.0.1:5178");
});
// Catalogue admission is independent of approval in a coordinated pairing.
// Exercise every declared native face, including italics not rated by the normal-only assessments.
for(const offset of Array.from({length:Math.ceil(fontAssets.length/7)},(_,index)=>index*7)) test("native catalogue faces group "+(offset/7+1)+" loads original same-origin bytes",async({page})=>{
  const responses:Response[]=[];
  page.on("response",response=>{if(response.url().includes(".woff2"))responses.push(response);});
  await page.goto("/__fixtures/typography");
  const group=fontAssets.slice(offset,offset+7);
  for(const font of group)for(const face of font.faces){
    const weight=font.weights.find(weight=>weight===400&&weight>=face.minimumWeight&&weight<=face.maximumWeight)
      ??font.weights.find(weight=>weight>=face.minimumWeight&&weight<=face.maximumWeight)!;
    const loaded=await page.evaluate(async({family,style,weight})=>{
      const request=`${style} ${weight} 24px "${family}"`;
      const faces=await document.fonts.load(request,"Common Ground I l 1 O 0 / 1,024.50");
      return {ready:document.fonts.check(request),faces:faces.map(face=>({family:face.family.replace(/^["']|["']$/g,""),style:face.style,status:face.status}))};
    },{family:font.family,style:face.style,weight});
    expect(loaded.ready).toBe(true);
    expect(loaded.faces).toContainEqual({family:font.family,style:face.style,status:"loaded"});
  }
  const expected=group.flatMap(font=>font.faces.map(face=>face.sha256)).sort();
  await expect.poll(()=>responses.length).toBe(expected.length);
  expect([...(await proveResponses(responses,"http://127.0.0.1:5178"))].sort()).toEqual(expected);
});
test("delayed fonts report loading before verified ready, without changing the content",async({page})=>{
  let release!:()=>void;
  const gate=new Promise<void>(resolve=>{release=resolve;});
  await page.route("**/*lora-latin-wght-normal*.woff2*",async route=>{await gate;await route.continue();});
  try {
    await page.goto("/__fixtures/typography");await openTypographySettings(page);
    const title=page.getByTestId("typography-specimen").locator('[data-typography-role="title"]');
    await title.evaluate(element=>element.setAttribute("data-retained","yes"));
    await select(page);
    await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","loading");
    await expect(title).toHaveText("Title");await expect(title).toHaveAttribute("data-retained","yes");
    release();await ready(page);
    await expect(title).toHaveAttribute("data-retained","yes");
  } finally {release();}
});
test("failed web font requests show fallback, not false readiness or a broken specimen",async({page})=>{
  await page.route("**/*lora-latin-wght-normal*.woff2*",route=>route.abort("failed"));
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await select(page);
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","failed");
  await expect(page.getByTestId("font-loading-status")).toContainText("fallback");
  const title=page.getByTestId("typography-specimen").locator('[data-typography-role="title"]');
  await expect(title).toHaveText("Title");
  const proof=await title.evaluate(element=>{
    const css=getComputedStyle(element);
    function measure(family:string) {
      const span=document.createElement("span");
      Object.assign(span.style,{position:"absolute",visibility:"hidden",whiteSpace:"pre",fontFamily:family,
        fontWeight:css.fontWeight,fontStyle:css.fontStyle,fontSize:css.fontSize,letterSpacing:css.letterSpacing});
      span.textContent="Typography fallback proof";
      document.body.append(span);const width=span.getBoundingClientRect().width;span.remove();return width;
    }
    return {requested:measure(css.fontFamily),fallback:measure("serif"),
      failed:Array.from(document.fonts).some(face=>face.family.includes("Lora")&&face.status==="error")};
  });
  expect(proof.failed).toBe(true);expect(proof.requested).toBeCloseTo(proof.fallback,2);
  await page.getByLabel("Font pairing",{exact:true}).selectOption("signature");
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","system");
});
test("an obsolete font failure cannot overwrite a newer successful pairing",async({page})=>{
  let release!:()=>void;let started!:()=>void;
  const gate=new Promise<void>(resolve=>{release=resolve;});
  const pending=new Promise<void>(resolve=>{started=resolve;});
  await page.route("**/*lora-latin-wght-normal*.woff2*",async route=>{started();await gate;await route.abort("failed");});
  try {
    await page.goto("/__fixtures/typography");await openTypographySettings(page);await select(page);await pending;
    await page.getByLabel("Font pairing",{exact:true}).selectOption("playfair-display-with-inter");
    await ready(page);
    const failed=page.waitForEvent("requestfailed",request=>request.url().includes("lora-latin-wght-normal"));
    release();await failed;
    await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","ready");
    await expect(page.getByTestId("font-loading-status")).toContainText("Playfair Display / Inter");
  } finally {release();}
});
for(const kind of ["empty","unsupported"] as const) test(`font inspection handles ${kind} API observations honestly`,async({page})=>{
  await page.addInitScript(kind=>{
    Object.defineProperty(document.fonts,"load",{value:kind==="empty"?()=>Promise.resolve([]):undefined});
  },kind);
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await select(page);
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state",kind==="empty"?"failed":"unsupported");
});
const cornerProfiles=brandProfiles.filter(profile=>Object.values(profile.spectra).every(value=>value!=="neutral"&&!value.startsWith("leans-")));
for (const design of ["design-one","design-two"]) for(const profile of cornerProfiles) test(`${design}, ${profile.id}: web pairings remain contained in narrow RTL and enlarged layouts`,async({page})=>{
  await page.setViewportSize({width:320,height:1000});
  await page.goto("/__fixtures/typography");await openTypographySettings(page);
  await page.getByLabel("Direction",{exact:true}).selectOption("rtl");
  await page.getByLabel("Enlarge specimen text",{exact:true}).check();
  await page.getByLabel("Long-content stress",{exact:true}).check();
  await page.getByLabel("Design system",{exact:true}).selectOption(design);
  await selectTypographyProfile(page, profile.id);
  for(const pairing of profile.pairings.filter(pairing=>fontAssets.some(font=>font.id===pairing.heading))) {
    await page.getByLabel("Font pairing",{exact:true}).selectOption(pairing.id);
    await ready(page);
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)).toBeLessThanOrEqual(1);
  }
  await page.evaluate(()=>document.documentElement.style.fontSize="32px");
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)).toBeLessThanOrEqual(1);
});
test("the actual production bundle serves matching local WOFF2 bytes and retained notices",async({browser})=>{
  const cwd=fileURLToPath(new URL("../",import.meta.url));
  const vite=fileURLToPath(new URL("../../../../node_modules/vite/bin/vite.js",import.meta.url));
  const server=spawn(process.execPath,[vite,"preview","--config","../../../products/design-system-catalogue/frontend/vite.config.ts","--host","127.0.0.1","--port","5181","--strictPort"],{cwd,stdio:["ignore","pipe","pipe"]});
  let output="";
  const started=new Promise<void>((resolve,reject)=>{
    server.on("error",()=>reject(new Error("production-preview-start-failed")));
    server.on("exit",()=>reject(new Error("production-preview-exited-before-ready")));
    server.stdout.on("data",chunk=>{output+=String(chunk);if(output.includes("http://127.0.0.1:5181/"))resolve();});
  });
  let page:Page|undefined;
  try {
    await started;
    page=await browser.newPage();
    const responses:Response[]=[];page.on("response",response=>{if(response.url().includes(".woff2"))responses.push(response);});
    await page.goto("http://127.0.0.1:5181/typography?view=fonts&font=cherry-bomb-one");
    const selected=page.getByLabel("Assessment font",{exact:true});
    await expect(selected.locator("option")).toHaveCount(fontAssets.length);
    const expected=new Set<string>();
    // Exercise the current public page: new static, new variable, and retained native 700.
    for(const id of ["cherry-bomb-one","open-sans","unifrakturcook"] as const){
      const font=fontAssets.find(font=>font.id===id)!;
      const weight=font.weights.find(weight=>weight===400)??font.weights[0]!;
      const face=font.faces.find(face=>face.style==="normal"&&weight>=face.minimumWeight&&weight<=face.maximumWeight)!;
      await selected.selectOption(id);
      await expect(page.getByTestId("personality-font-status")).toHaveAttribute("data-font-load-state","ready");
      const sample=page.getByTestId("personality-specimen");
      await expect(sample).toHaveAttribute("data-font-id",id);
      const actual=await sample.locator('[data-personality-role="banner"]').evaluate(node=>{
        const css=getComputedStyle(node);return {family:css.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g,""),weight:css.fontWeight,style:css.fontStyle};
      });
      expect(actual).toEqual({family:font.family,weight:String(weight),style:"normal"});
      expected.add(face.sha256);
    }
    await expect.poll(() => responses.length).toBe(expected.size);
    expect([...(await proveResponses(responses,"http://127.0.0.1:5181"))].sort()).toEqual([...expected].sort());
    for(const response of responses) expect(new URL(response.url()).pathname).toMatch(/^\/assets\/.*\.woff2$/);
    await page.getByLabel("Typography view",{exact:true}).selectOption("pairings");
    const href=(await page.getByRole("link",{name:"Font licences & notices",exact:true}).getAttribute("href"))!;
    expect(href).toMatch(/^\/assets\/font-licenses-.*\.txt$/);
    const notice=await page.request.get(new URL(href,"http://127.0.0.1:5181").href);
    expect(notice.status()).toBe(200);
    const text=await notice.text();
    for(const font of fontAssets)expect(text).toContain(font.label);
    expect(text).toContain("SIL OPEN FONT LICENSE Version 1.1");
    expect(text).toContain("Copyright 2010-2020 Adobe");
  } finally {
    await page?.close();
    if(server.exitCode===null) {const exited=new Promise<void>(resolve=>server.once("exit",()=>resolve()));server.kill();await exited;}
  }
});

test("loaded family names with the wrong supplied weight cannot report ready",async({page})=>{
  await page.addInitScript(()=>{
    Object.defineProperty(document.fonts,"load",{value:(request:string)=>Promise.resolve([{
      family:request.slice(request.indexOf('"')),style:request.startsWith("italic")?"italic":"normal",status:"loaded",weight:"1000"
    }])});
  });
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await select(page);
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","failed");
});
test("a static banner failure reports fallback rather than false readiness",async({page})=>{
  const profile=brandProfiles.find(profile=>profile.pairings.some(pair=>pair.recommended&&pair.banner==="rubik-glitch"))!;
  const pair=profile.pairings.find(pair=>pair.recommended&&pair.banner==="rubik-glitch")!;
  await page.route("**/*rubik-glitch-latin-400-normal*.woff2*",route=>route.abort("failed"));
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await select(page,profile.id,pair.id);
  await expect(page.getByTestId("font-loading-status")).toHaveAttribute("data-font-load-state","failed");
  const banner=page.getByTestId("typography-specimen").locator('[data-typography-role="banner"]');
  await expect(banner).toContainText("Make your mark.");
  expect(await banner.evaluate(element=>getComputedStyle(element).fontWeight)).toBe("400");
  expect(await banner.evaluate(element=>getComputedStyle(element).fontSynthesis)).toBe("none");
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)).toBeLessThanOrEqual(1);
});
test("marketing roles reset at nested design boundaries and original selection",async({page})=>{
  await page.goto("/__fixtures/typography");await openTypographySettings(page);await selectTypographyProfile(page, "technical-vanguard");await ready(page);
  const profile=brandProfiles.find(profile=>profile.id==="technical-vanguard")!;
  const pair=profile.pairings.find(pair=>pair.id===profile.defaultPairing)!;
  await page.evaluate(()=>{
    for(const id of ["typography-outer","typography-inner"]) for(const role of ["banner"]) {
      const element=document.createElement("span");element.className="ds-type ds-type--"+role;element.dataset.probe=role;element.textContent="Nested voice";
      document.querySelector('[data-testid="'+id+'"]')!.append(element);
    }
  });
  for(const role of ["banner"] as const) {
    const outer=page.getByTestId("typography-outer").locator(':scope > [data-probe="'+role+'"]');
    const inner=page.getByTestId("typography-inner").locator('[data-probe="'+role+'"]');
    expect(await outer.evaluate(element=>getComputedStyle(element).fontFamily)).toContain(fontAssets.find(font=>font.id===pair[role])!.family);
    expect(await inner.evaluate(element=>getComputedStyle(element).fontFamily)).toContain("Georgia");
  }
  await selectTypographyProfile(page, "");
  for(const role of ["banner"]) {
    const outer=page.getByTestId("typography-outer").locator(':scope > [data-probe="'+role+'"]');
    expect(await outer.evaluate(element=>getComputedStyle(element).fontFamily)).toContain("system-ui");
  }
});
