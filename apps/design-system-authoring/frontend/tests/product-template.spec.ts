import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {readDesignBundle,writeDesignBundle} from '@kanbien/design-system/bundles';
import {contrastRatio} from '@kanbien/design-system/colour';
import type {Locator} from '@playwright/test';
import {chooseDesign,installDesignAuthoring,openDesign} from './fixtures/design-authoring';

async function expectReadable(action:Locator){
 const colours=await action.evaluate(n=>{
  const hex=(value:string)=>'#'+value.match(/[\d.]+/g)!.slice(0,3).map(v=>Number(v).toString(16).padStart(2,'0')).join('');
  let surface:Element|null=n,background='';
  while(surface){background=getComputedStyle(surface).backgroundColor;if(background!=='rgba(0, 0, 0, 0)'&&background!=='transparent')break;surface=surface.parentElement;}
  return {text:hex(getComputedStyle(n).color),background:hex(background)};
 });
 expect(contrastRatio(colours.text,colours.background),`${colours.text} on ${colours.background}`).toBeGreaterThanOrEqual(4.5);
}

test('saved action text stays readable across every state and theme without rewriting the template',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/__fixtures/controls');
 const before=await page.locator('main').getAttribute('data-ds-action-policy');
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  await expect(page.locator('main [data-ds-colour-theme]').first()).toHaveAttribute('data-ds-colour-theme',theme);
  for(const variant of ['primary','secondary','quiet']){
   const action=page.locator('section[aria-labelledby="controls-hierarchy"] .ds-action--'+variant).first();
   await page.mouse.move(0,0);await expectReadable(action);
   await action.hover();await expectReadable(action);
   await page.mouse.down();try{await expectReadable(action);}finally{await page.mouse.move(0,0);await page.mouse.up();}
   await page.mouse.move(0,0);
   await expectReadable(page.locator('section[aria-labelledby="controls-sizes"] .ds-action--'+variant+':disabled'));
   await expectReadable(page.locator('section[aria-labelledby="controls-sizes"] .ds-action--'+variant+'[data-loading]'));
  }
  await page.locator('section[aria-labelledby="controls-hierarchy"]').screenshot({path:info.outputPath('action-hierarchy-'+theme+'.png')});
  expect(await page.locator('main').getAttribute('data-ds-action-policy')).toBe(before);
 }
 expect(errors).toEqual([]);
});

test('dark same-surface text overrides receive readable state paint and preserve session choices',async({page})=>{
 await page.addInitScript(()=>{
  const colours=Object.fromEntries(['rest','hover','pressed','unavailable','processing'].map(state=>[state,Object.fromEntries(['primary','secondary','quiet'].map(variant=>[variant,{surface:'surface.section',text:'surface.page'}]))]));
  sessionStorage.setItem('kanbien.preview.actions.v1:design-system-catalogue:design-one:product',JSON.stringify({schema:'kanbien.actions/v1',radius:'0.5rem',borderWidth:'0.125rem',density:'comfortable',colours}));
 });
 await page.goto('/controls');
 const before=await page.locator('main').getAttribute('data-ds-action-policy');
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  for(const variant of ['primary','secondary','quiet']){
   const target=page.locator('section[aria-labelledby="controls-hierarchy"] .ds-action--'+variant).first(),wrapper=target.locator('..').locator('..');
   await page.mouse.move(0,0);await expectReadable(target);
   await wrapper.hover();await expectReadable(target);
   await page.mouse.down();try{await expectReadable(target);}finally{await page.mouse.move(0,0);await page.mouse.up();}
   await page.mouse.move(0,0);
   await expectReadable(page.locator('section[aria-labelledby="controls-sizes"] .ds-action--'+variant+':disabled'));
   await expectReadable(page.locator('section[aria-labelledby="controls-sizes"] .ds-action--'+variant+'[data-loading]'));
  }
 }
 expect(await page.locator('main').getAttribute('data-ds-action-policy')).toBe(before);
 await page.reload();expect(await page.locator('main').getAttribute('data-ds-action-policy')).toBe(before);
});

test('Design one starts from its product template and remains available after switching designs',async({page})=>{
 test.setTimeout(90000);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 const designs=await installDesignAuthoring(page),designTwo=structuredClone(designs.get('design-two'));
 await openDesign(page,'/colour');
 const primary=page.locator('#composer-group-primary').getByRole('button',{name:/^Primary source #/});
 const secondary=page.locator('#composer-group-secondary').getByRole('button',{name:/^Secondary source #/});
 await expect(primary).toContainText('#008A60');await expect(secondary).toContainText('#A0CAB0');
 await chooseDesign(page,'design-two');await expect(primary).not.toContainText('#008A60');
 await chooseDesign(page,'design-one');await expect(primary).toContainText('#008A60');
 await openDesign(page,'/typography');
 const sheet=page.getByTestId('typography-sheet');
 await expect(sheet).toHaveAttribute('data-ds-calibration','minimalist--contrast');
 await expect(sheet.locator('[data-typography-role="banner"]').first()).toHaveCSS('font-family',/Poiret One/);
 await expect.poll(()=>page.locator('#typography-content').evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-action-primary-background').trim())).toBe('#008A60');
 expect(designs.get('design-two')).toEqual(designTwo);
 expect(errors).toEqual([]);
});

test('local saves override the product template and ZIP activation can return to product defaults',async({page})=>{
 await page.goto('/controls');
 await page.getByRole('slider',{name:/^Corner radius/}).fill('1.25');
 await page.getByRole('button',{name:'Save action settings to design',exact:true}).click();
 await page.goto('/colour');await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption('dark');
 await page.getByRole('button',{name:'Save colours to this design',exact:true}).click();
 await page.reload();await expect(page.getByRole('combobox',{name:'Theme',exact:true})).toHaveValue('dark');
 await page.goto('/typography');await page.getByRole('combobox',{name:'Reference direction',exact:true}).selectOption('futuristic');
 await page.getByRole('button',{name:'Save typography to this design',exact:true}).click();
 await page.reload();await expect(page.getByRole('combobox',{name:'Reference direction',exact:true})).toHaveValue('futuristic');
 await page.goto('/controls');
 await expect(page.getByRole('slider',{name:/^Corner radius/})).toHaveValue('1.25');
 await expect(page.getByRole('combobox',{name:'Theme',exact:true})).toHaveValue('dark');
 await page.getByRole('button',{name:'Design presets',exact:true}).click();
 const dialog=page.getByRole('dialog',{name:'Design presets',exact:true});
 await dialog.getByRole('textbox',{name:'Preset name',exact:true}).fill('Template override');
 const download=page.waitForEvent('download');await dialog.getByRole('button',{name:'Export ZIP',exact:true}).click();
 const exported=await download,bundle=await readDesignBundle(new Uint8Array(await readFile((await exported.path())!)));
 expect(bundle.settings.actions.radius).toBe('1.25rem');
 // Preserve the built-in template ID: origin, not identity guessing, separates layers.
 const bytes=await writeDesignBundle({...bundle,settings:{...bundle.settings,actions:{...bundle.settings.actions,radius:'2rem'}}});
 await dialog.getByLabel('Design ZIP',{exact:true}).setInputFiles({name:'override.zip',mimeType:'application/zip',buffer:Buffer.from(bytes)});
 await dialog.getByRole('button',{name:'Apply imported preset',exact:true}).click();
 await dialog.getByRole('button',{name:'Close design presets',exact:true}).click();
 await expect(page.getByRole('slider',{name:/^Corner radius/})).toHaveValue('2');
 await page.getByRole('button',{name:'Design presets',exact:true}).click();
 await dialog.getByRole('combobox',{name:'Active design preset',exact:true}).selectOption('');
 await dialog.getByRole('button',{name:'Close design presets',exact:true}).click();
 await expect(page.getByRole('slider',{name:/^Corner radius/})).toHaveValue('1.25');
 await page.reload();await expect(page.getByRole('slider',{name:/^Corner radius/})).toHaveValue('1.25');
});
