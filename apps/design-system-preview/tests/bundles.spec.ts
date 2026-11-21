import {test,expect,type Page} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {readDesignBundle,writeDesignBundle} from '@kanbien/design-system/bundles';
import {createHash} from 'node:crypto';
import AxeBuilder from '@axe-core/playwright';
const brochure=process.env.DESIGN_BROCHURE_URL??'http://127.0.0.1:5194';
async function menu(page:Page){await page.getByRole('button',{name:'Design presets',exact:true}).click();return page.getByRole('dialog',{name:'Design presets',exact:true});}
async function download(page:Page,name:string){
 const panel=await menu(page);await panel.getByRole('textbox',{name:'Preset name',exact:true}).fill(name);
 await panel.getByRole('textbox',{name:'Description (optional)',exact:true}).fill('Explicit saved configuration.');
 const pending=page.waitForEvent('download');await panel.getByRole('button',{name:'Export ZIP',exact:true}).click();
 await expect(panel.getByRole('status')).toContainText('Design ZIP exported');const result=await pending;return {panel,result,path:(await result.path())!};
}
const rgb=(hex:string)=>`rgb(${[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(', ')})`;
const read=async(path:string)=>(await readDesignBundle(new Uint8Array(await readFile(path))));
async function closeMenu(page:Page){await page.getByRole('button',{name:'Close design presets',exact:true}).click();}

test('explicit saved capture is route-independent and excludes live drafts, decoy DOM and viewport inspection',async({page})=>{
 test.setTimeout(180000);
 await page.goto('/colour');await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption('dark');
 await page.getByRole('button',{name:'Save colours to this design',exact:true}).click();
 await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption('desert');
 const colours=await download(page,'Saved design');const first=await read(colours.path);
 expect(first.settings.colours?.selection.theme).toBe('dark');await closeMenu(page);
 await page.goto('/forms?section=geometry');
 await page.getByRole('slider',{name:'Minimum box height',exact:true}).fill('4');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await page.getByRole('slider',{name:'Minimum box height',exact:true}).fill('6');
 await page.evaluate(()=>{const decoy=document.createElement('main');decoy.hidden=true;decoy.dataset.dsFieldBaseline='{"invalid":true}';document.body.prepend(decoy);});
 const field=await download(page,'Saved design'),saved=(await read(field.path)).settings;
 expect(saved.id).toBe(first.settings.id);expect(saved.fields?.sizes?.minHeight).toBe(4);
 expect(saved.colours).toEqual(first.settings.colours);await closeMenu(page);
 await page.goto('/typography?direction=futuristic');
 const type=await download(page,'Saved design'),unsaved=(await read(type.path)).settings;
 expect(unsaved.tokens).toEqual(saved.tokens);expect(unsaved.fields).toEqual(saved.fields);await closeMenu(page);
 await page.goto('/surfaces?section=spacing');
 await page.getByRole('slider',{name:'Spacing unit',exact:true}).fill('0.375');
 await page.getByText('Design and inspection',{exact:true}).click();
 await page.getByText('Viewport',{exact:true}).click();
 await page.getByRole('checkbox',{name:'Use exact viewport',exact:true}).check();
 await page.getByRole('spinbutton',{name:'Viewport width',exact:true}).fill('480');
 const viewport=await download(page,'Saved design'),last=(await read(viewport.path)).settings;
 expect(last).toEqual(saved);expect(last).not.toHaveProperty('viewport');
 await closeMenu(page);await page.reload();
 const refreshed=await download(page,'Saved design');expect((await read(refreshed.path)).settings).toEqual(saved);
});

test('explicit saved snapshots transfer with fonts, preserve provenance and isolate imported saves/reset across reload',async({page,context},info)=>{
 test.setTimeout(180000);
 await page.goto('/colour');await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption('dark');
 await page.getByRole('button',{name:'Save colours to this design',exact:true}).click();
 await page.goto('/typography');await page.getByRole('combobox',{name:'Reference direction',exact:true}).selectOption('futuristic');
 await page.getByRole('button',{name:'Save typography to this design',exact:true}).click();
 const exported=await download(page,'Portable saved design'),original=await read(exported.path);
 expect(original.settings.authoring.calibration).toMatch(/^futuristic/);
 expect(original.fonts.length).toBeGreaterThan(0);
 const article=await context.newPage(),requests:string[]=[];article.on('request',r=>requests.push(r.url()));await article.goto(brochure);
 const panel=await menu(article);await panel.getByLabel('Design ZIP',{exact:true}).setInputFiles(exported.path);
 await panel.getByRole('button',{name:'Apply imported preset',exact:true}).click();await closeMenu(article);
 await expect(article.getByRole('combobox',{name:'Theme',exact:true})).toHaveValue('dark');
 requests.length=0;await article.getByRole('combobox',{name:'Theme',exact:true}).selectOption('desert');
 const returned=await download(article,'Portable saved design'),restored=await read(returned.path);
 expect(restored.settings).toEqual(original.settings);expect(restored.fonts).toHaveLength(original.fonts.length);
 expect(requests.some(url=>url.includes('design-catalogue')||url.includes('fontsource'))).toBe(false);
 await closeMenu(article);
 const scan=await new AxeBuilder({page:article}).analyze();await info.attach('imported-brochure-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
 await article.screenshot({path:info.outputPath('explicit-imported-brochure.png')});
 const fresh=await context.newPage();await fresh.goto('/colour');
 const back=await menu(fresh);await back.getByLabel('Design ZIP',{exact:true}).setInputFiles(returned.path);await back.getByRole('button',{name:'Apply imported preset',exact:true}).click();await closeMenu(fresh);
 await expect(fresh.getByRole('combobox',{name:'Theme',exact:true})).toHaveValue('dark');
 await fresh.getByRole('combobox',{name:'Theme',exact:true}).selectOption('light');
 await fresh.getByRole('button',{name:'Save colours to this design',exact:true}).click();await fresh.reload();
 const local=await download(fresh,'Saved imported override');expect((await read(local.path)).settings.colours?.selection.theme).toBe('light');await closeMenu(fresh);
 const reset=await menu(fresh);await reset.getByRole('button',{name:'Reset to imported preset',exact:true}).click();await closeMenu(fresh);await fresh.reload();
 const again=await download(fresh,'Portable saved design');expect((await read(again.path)).settings).toEqual(original.settings);
});
test('invalid import preserves current settings and same-ID collision requires a choice',async({page})=>{
 await page.goto('/controls');const exported=await download(page,'Same name');
 await exported.panel.getByLabel('Design ZIP',{exact:true}).setInputFiles({name:'broken.zip',mimeType:'application/zip',buffer:Buffer.from('not a zip')});
 await expect(exported.panel.getByRole('status')).toContainText('Existing settings are unchanged');
 const initial=await readDesignBundle(new Uint8Array(await readFile(exported.path))),fontBytes=Buffer.from('wOF2invalid-font-data'),licence=Buffer.from('Deliberately invalid face for rollback proof; no licensed font embedded.');
 const digest=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex');
 // Isolate font decoding: all other roles use generic fonts, not missing assets.
 const broken=await writeDesignBundle({...initial,settings:{...initial.settings,tokens:{...Object.fromEntries(Object.entries(initial.settings.tokens).map(([key,value])=>[key,key.endsWith('-font-family')?'system-ui, sans-serif':value])),'--ds-typography-banner-font-family':'"Broken Face", sans-serif'}},fonts:[{family:'Broken Face',style:'normal',weight:initial.settings.tokens['--ds-typography-banner-font-weight']!,unicodeRange:'U+0-10FFFF',path:'fonts/font-0.woff2',sha256:digest(fontBytes),bytes:fontBytes.length,licence:'licences/font-0.txt',licenceSha256:digest(licence)}],files:{'fonts/font-0.woff2':fontBytes,'licences/font-0.txt':licence}});
 await exported.panel.getByLabel('Design ZIP',{exact:true}).setInputFiles({name:'bad-face.zip',mimeType:'application/zip',buffer:Buffer.from(broken)});
 await exported.panel.getByRole('button',{name:'Apply imported preset',exact:true}).click();
 await expect(exported.panel.getByRole('status')).toContainText('Existing settings are unchanged');
 await expect(exported.panel.getByRole('combobox',{name:'Active design preset',exact:true})).toHaveValue('');
 await exported.panel.getByLabel('Design ZIP',{exact:true}).setInputFiles(exported.path);await exported.panel.getByRole('button',{name:'Apply imported preset',exact:true}).click();
 const selector=exported.panel.getByRole('combobox',{name:'Active design preset',exact:true}),first=await selector.inputValue();
 await exported.panel.getByLabel('Design ZIP',{exact:true}).setInputFiles(exported.path);await expect(exported.panel.getByRole('radio',{name:'Import a separate copy',exact:true})).toBeChecked();
 await exported.panel.getByRole('button',{name:'Apply imported preset',exact:true}).click();expect(await selector.inputValue()).not.toBe(first);await expect(selector.locator('option')).toHaveCount(3);
 await page.evaluate(()=>{const original=IDBObjectStore.prototype.put;(window as any).__bundlePut=original;IDBObjectStore.prototype.put=function(){throw new Error('quota fixture');};});
 const before=await selector.inputValue();await selector.selectOption(first);await expect(exported.panel.getByRole('status')).toContainText('Existing settings are unchanged');await expect(selector).toHaveValue(before);
 await page.evaluate(()=>{IDBObjectStore.prototype.put=(window as any).__bundlePut;});
 await exported.panel.getByLabel('Design ZIP',{exact:true}).setInputFiles(exported.path);
 await exported.panel.getByRole('radio',{name:'Replace the existing local preset',exact:true}).check();
 await exported.panel.getByRole('button',{name:'Apply imported preset',exact:true}).click();
 await expect(selector).toHaveValue(first);await expect(selector.locator('option')).toHaveCount(3);
 await page.setViewportSize({width:320,height:800});expect(await exported.panel.evaluate(n=>n.scrollWidth<=n.clientWidth+1)).toBe(true);
 await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:'Design presets',exact:true})).toBeFocused();
});
