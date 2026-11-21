import {test, expect, type Page} from '@playwright/test';
import {resolveRuntimeColours, type ColourRole} from '@kanbien/design-system/colour';
import {validateDesignSettings} from '@kanbien/design-system/bundles';
import productTemplate from '../../../products/design-system-catalogue/design/design-one.settings.json' with {type:'json'};
import {colourSessionKey, validateSessionColours, sessionColourDefinition} from '../src/colour-session';
import AxeBuilder from '@axe-core/playwright';
import {readFile} from 'node:fs/promises';
import {readDesignBundle} from '@kanbien/design-system/bundles';
import {contrastRatio} from '@kanbien/design-system/colour';
test('multi-select simple keeps checkbox choices open and submits native repeated values',async({page})=>{
 await page.goto('/@fs'+new URL('./fixtures/shared-appearance.html',import.meta.url).pathname+'?multi=1');
 const trigger=page.locator('#independent-multi');await trigger.click();
 const popup=page.locator('#independent-multi-popup');await expect(popup).toBeVisible();
 await popup.getByRole('checkbox',{name:'Studio',exact:true}).check();await popup.getByRole('checkbox',{name:'Team',exact:true}).check();
 await expect(popup.getByRole('checkbox',{name:'Unavailable',exact:true})).toBeDisabled();await expect(popup).toBeVisible();
 expect(await page.locator('#multi-form').evaluate(n=>new FormData(n as HTMLFormElement).getAll('workspaces'))).toEqual(['studio','team']);
 await popup.getByRole('button',{name:'Done',exact:true}).click();await expect(trigger).toBeFocused();await expect(trigger).toContainText('Studio, Team');
 await page.getByRole('button',{name:'Reset choices',exact:true}).click();await expect(trigger).toContainText('Choose options');
 await page.getByRole('button',{name:'Submit choices',exact:true}).click();await expect(trigger).toHaveAttribute('aria-invalid','true');await expect(trigger).toBeFocused();
});
test('multi-select panel orders selections, separates their surface and saves only behaviour',async({page})=>{
 await page.goto('/forms?section=multiSelectPanel');
 await page.getByRole('checkbox',{name:'Search options',exact:true}).check();
 await page.getByRole('checkbox',{name:'Push selected items to the top',exact:true}).check();
 const trigger=page.locator('#controls-select');await trigger.click();
 let modal=page.locator('dialog[open]');await expect(modal).toBeVisible();
 const team=modal.getByRole('checkbox',{name:'Team',exact:true});await team.check();await expect(team).toBeFocused();await expect(modal.getByRole('checkbox').first()).toHaveAccessibleName('Team');
 await modal.getByRole('button',{name:'Done',exact:true}).click();await expect(trigger).toBeFocused();
 await page.getByRole('checkbox',{name:'Give selected items their own area',exact:true}).check();
 await page.getByRole('button',{name:'Save to design',exact:true}).click();await page.reload();
 await expect(page.getByRole('checkbox',{name:'Push selected items to the top',exact:true})).toBeChecked();await expect(page.getByRole('checkbox',{name:'Give selected items their own area',exact:true})).toBeChecked();
 await trigger.click();modal=page.locator('dialog[open]');await modal.getByRole('checkbox',{name:'Team',exact:true}).check();
 await expect(modal.getByRole('region',{name:'Selected options',exact:true}).getByRole('checkbox',{name:'Team',exact:true})).toBeChecked();
 await expect(modal.getByRole('region',{name:'Available options',exact:true}).getByRole('checkbox',{name:'Team',exact:true})).toHaveCount(0);
 const selected=modal.getByRole('checkbox',{name:'Team',exact:true});await expect(selected).toBeFocused();await selected.press('Space');await expect(modal.getByRole('region',{name:'Available options',exact:true}).getByRole('checkbox',{name:'Team',exact:true})).toBeFocused();
 await modal.getByRole('searchbox',{name:'Search Text',exact:true}).fill('studio');await expect(modal.getByRole('checkbox')).toHaveCount(1);
 await modal.getByRole('checkbox',{name:'Studio',exact:true}).check();await modal.getByRole('checkbox',{name:'Studio',exact:true}).press('Escape');await expect(trigger).toBeFocused();await expect(trigger).toContainText('Studio');
 const saved=await page.evaluate(()=>Object.entries(sessionStorage).filter(([key])=>key.startsWith('kanbien.preview.fields.v1:')).map(([,value])=>JSON.parse(value)));
 expect(saved[0].elements.select.dropdown.multiSelect).toEqual({selectedFirst:true,separateSelected:true});expect(JSON.stringify(saved)).not.toContain('studio');
});
test('mobile selection menus are fullscreen native modals with focus and scroll containment',async({page},info)=>{
 test.setTimeout(90000);
 await page.setViewportSize({width:320,height:800});
 await page.goto('/@fs'+new URL('./fixtures/shared-appearance.html',import.meta.url).pathname+'?multi=1&thumbnail=1');
 await page.getByRole('button',{name:'Switch direction',exact:true}).click();
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  for(const id of ['independent-multi','independent-multi-panel','independent-plain','independent-thumbnail']){
   const trigger=page.locator('#'+id);await trigger.scrollIntoViewIfNeeded();await trigger.click();
   const modal=page.locator('dialog[open]');await expect(modal).toBeVisible();await expect(modal).toHaveCSS('width','320px');await expect(modal).toHaveCSS('height','800px');expect(await modal.evaluate(n=>n.matches(':modal'))).toBe(true);
   expect(await page.evaluate(()=>document.documentElement.style.overflow)).toBe('hidden');
   await page.evaluate(()=>document.querySelector<HTMLButtonElement>('button')?.focus());expect(await modal.evaluate(n=>n.contains(n.ownerDocument.activeElement))).toBe(true);
   for(let i=0;i<8;i++){
    await page.keyboard.press('Tab');
    const focus=await modal.evaluate(n=>n.contains(n.ownerDocument.activeElement)?'inside':n.ownerDocument.activeElement===n.ownerDocument.body?'browser':'outside');
    expect(focus).not.toBe('outside');
    // Chromium may focus its browser chrome/body while cycling a native dialog;
    // no background control may receive focus, and the next Tab returns inside.
    if(focus==='browser'){await page.keyboard.press('Tab');expect(await modal.evaluate(n=>n.contains(n.ownerDocument.activeElement))).toBe(true);}
   }
   if(id==='independent-multi-panel'){
    const scan=await new AxeBuilder({page}).analyze();await info.attach('multi-menu-'+theme+'-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);if(scan.incomplete.length)info.annotations.push({type:'accessibility-needs-review',description:theme+': '+scan.incomplete.map(r=>r.id+':'+r.nodes.length).join(',')});
   }
   await page.keyboard.press('Escape');await expect(modal).toHaveCount(0);await expect(trigger).toBeFocused();expect(await page.evaluate(()=>document.documentElement.style.overflow)).toBe('');
  }
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
test('mobile palette picker uses the same fullscreen modal lifecycle',async({page})=>{
 await page.setViewportSize({width:480,height:720});await page.goto('/surfaces?section=border');
 await page.getByText('Palette colour',{exact:true}).click();
 const picker=page.getByRole('group',{name:'Border colour',exact:true}),trigger=picker.locator('.palette-tone-trigger');await trigger.click();
 const modal=page.locator('dialog[open]');await expect(modal).toBeVisible();await expect(modal).toHaveCSS('width','480px');await expect(modal).toHaveCSS('height','720px');
 await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await expect(modal).toHaveCount(0);await expect(trigger).toBeFocused();
});
test('simple select row height grows without thumbnails and saves shared settings',async({page})=>{
 await page.goto('/forms?section=simpleSelect');
 const setting=page.getByRole('combobox',{name:'Minimum row height',exact:true}),trigger=page.locator('#controls-select');
 await page.getByRole('checkbox',{name:'Search options',exact:true}).uncheck();
 let previousField=0,previousOption=0;
 for(const lines of [1,2,3]){
  await setting.selectOption(String(lines));
  const height=(await trigger.boundingBox())!.height;expect(height).toBeGreaterThan(previousField);previousField=height;
  await trigger.press('ArrowDown');
  const row=page.locator('#controls-select-option-4');
  const rowHeight=(await row.boundingBox())!.height;expect(rowHeight).toBeGreaterThan(previousOption);previousOption=rowHeight;
  await expect(trigger.locator('.ds-simple-select__thumbnail')).toHaveCount(0);
  await expect(row.locator('.ds-simple-select__thumbnail')).toHaveCount(0);
  await trigger.press('Escape');await expect(trigger).toBeFocused();
 }
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await setting.selectOption('1');await page.getByRole('button',{name:'Reset draft',exact:true}).click();await expect(setting).toHaveValue('3');
 await page.reload();await expect(setting).toHaveValue('3');
 await page.getByRole('link',{name:'Simple Select — Thumbnail',exact:true}).click();await expect(setting).toHaveValue('3');
 const saved=await page.evaluate(()=>Object.entries(sessionStorage).filter(([key])=>key.startsWith('kanbien.preview.fields.v1:')).map(([,value])=>JSON.parse(value)));
 expect(saved).toHaveLength(1);expect(saved[0].elements.select.dropdown.rowLines).toBe(3);
});
test('plain select row height uses shared CSS at narrow RTL widths',async({page})=>{
 await page.setViewportSize({width:320,height:800});
 await page.goto('/@fs'+new URL('./fixtures/shared-appearance.html',import.meta.url).pathname+'?thumbnail=1');
 await page.getByRole('button',{name:'Switch direction',exact:true}).click();
 const trigger=page.locator('#independent-plain');
 let previous=0;
 for(const lines of [1,2,3]){
  await page.getByRole('combobox',{name:'Row lines',exact:true}).selectOption(String(lines));
  const size=await trigger.evaluate(n=>({height:n.getBoundingClientRect().height,line:parseFloat(getComputedStyle(n).lineHeight)}));
  expect(size.height).toBeGreaterThan(previous);expect(size.height).toBeGreaterThanOrEqual(lines*size.line);previous=size.height;
  await trigger.press('ArrowDown');
  const row=page.locator('#independent-plain-option-2');expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(lines*size.line);
  await expect(row.locator('.ds-simple-select__thumbnail')).toHaveCount(0);
  await trigger.press('End');await trigger.press('Enter');await expect(trigger.locator('.ds-simple-select__value-text')).toHaveText('Team');await expect(trigger).toBeFocused();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 }
});
test('thumbnail select inherits simple select settings and saves only thumbnail geometry',async({page})=>{
 await page.goto('/forms?section=simpleSelect');
 await page.getByRole('combobox',{name:'Arrow shape',exact:true}).selectOption('triangle');
 await page.getByRole('checkbox',{name:'Search options',exact:true}).check();
 await page.getByRole('link',{name:'Simple Select — Thumbnail',exact:true}).click();
 await expect(page.getByRole('combobox',{name:'Arrow shape',exact:true})).toHaveValue('triangle');
 await expect(page.getByRole('checkbox',{name:'Search options',exact:true})).toBeChecked();
 await page.getByRole('combobox',{name:'Thumbnail height',exact:true}).selectOption('3');
 await page.getByRole('combobox',{name:'Thumbnail shape',exact:true}).selectOption('circle');
 await page.getByText('Thumbnail border',{exact:true}).click();await page.getByRole('slider',{name:'Thumbnail border width',exact:true}).fill('2');await page.getByRole('combobox',{name:'Thumbnail border style',exact:true}).selectOption('double');
 const trigger=page.locator('#controls-select');await trigger.click();
 const search=page.getByRole('combobox',{name:'Search Text',exact:true});await search.fill('team');await search.press('ArrowDown');await search.press('Enter');
 await expect(trigger.locator('.ds-simple-select__value-text')).toHaveText('Team');await expect(trigger).toBeFocused();
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await page.getByRole('combobox',{name:'Thumbnail height',exact:true}).selectOption('1');
 await page.getByRole('button',{name:'Reset draft',exact:true}).click();
 await expect(page.getByRole('combobox',{name:'Thumbnail height',exact:true})).toHaveValue('3');
 await page.reload();await expect(page.getByRole('combobox',{name:'Thumbnail height',exact:true})).toHaveValue('3');await expect(page.getByRole('combobox',{name:'Thumbnail shape',exact:true})).toHaveValue('circle');
 await page.getByRole('link',{name:'Simple Select',exact:true}).click();
 await expect(page.getByRole('checkbox',{name:'Search options',exact:true})).toBeChecked();await expect(trigger.locator('.ds-simple-select__thumbnail')).toHaveCount(0);
 await page.getByRole('combobox',{name:'Arrow behaviour',exact:true}).selectOption('down');
 await page.getByRole('link',{name:'Simple Select — Thumbnail',exact:true}).click();await expect(page.getByRole('combobox',{name:'Arrow behaviour',exact:true})).toHaveValue('down');
 const saved=await page.evaluate(()=>Object.entries(sessionStorage).filter(([key])=>key.startsWith('kanbien.preview.fields.v1:')).map(([,value])=>JSON.parse(value)));
 expect(saved).toHaveLength(1);expect(saved[0].elements.select.dropdown.thumbnail).toEqual({lines:3,shape:'circle',border:{width:2,style:'double',colour:'border.control',steps:0}});expect(JSON.stringify(saved)).not.toContain('data:image');
});
test('thumbnail select is square at each line height with shared-only CSS, keyboard selection and narrow RTL themes',async({page},info)=>{
 await page.goto('/@fs'+new URL('./fixtures/shared-appearance.html',import.meta.url).pathname+'?thumbnail=1');
 const trigger=page.locator('#independent-thumbnail');await expect(trigger).toBeVisible();
 for(const lines of [1,2,3]){
  await page.getByRole('combobox',{name:'Thumbnail lines',exact:true}).selectOption(String(lines));
  const measured=await trigger.evaluate(n=>{const thumb=n.querySelector('.ds-simple-select__thumbnail')!,t=thumb.getBoundingClientRect(),s=getComputedStyle(n);return {width:t.width,height:t.height,line:parseFloat(s.lineHeight),heightField:n.getBoundingClientRect().height};});
  expect(measured.width).toBeCloseTo(measured.height,1);expect(measured.height).toBeCloseTo(lines*measured.line,1);expect(measured.heightField).toBeGreaterThan(measured.height);
  await trigger.press('ArrowDown');await expect(page.locator('#independent-thumbnail-popup')).toBeVisible();
  const row=page.locator('#independent-thumbnail-option-0'),thumb=row.locator('.ds-simple-select__thumbnail');
  const size=(await thumb.boundingBox())!;expect(size.height).toBeCloseTo(measured.height,1);expect(size.width).toBeCloseTo(size.height,1);
  await trigger.press('Escape');await expect(trigger).toBeFocused();
 }
 await page.getByRole('combobox',{name:'Thumbnail shape',exact:true}).selectOption('circle');
 await expect(trigger.locator('.ds-simple-select__thumbnail')).toHaveCSS('border-radius','50%');
 await trigger.press('ArrowDown');await trigger.press('ArrowDown');await trigger.press('Enter');
 await expect(trigger.locator('.ds-simple-select__value-text')).toHaveText('Team');await expect(trigger.locator('.ds-simple-select__thumbnail-fallback')).toBeVisible();
 expect(await page.locator('#thumbnail-form').evaluate(n=>new FormData(n as HTMLFormElement).get('workspace'))).toBe('team');
 await trigger.press('ArrowDown');await trigger.press('Home');await trigger.press('Enter');await expect(trigger.locator('img')).toBeVisible();
 await expect(trigger.locator('img')).toHaveCSS('object-fit','cover');
 await expect(trigger.locator('img')).toHaveAttribute('alt','');
 await expect(page.locator('#independent-plain .ds-simple-select__thumbnail')).toHaveCount(0);
 await page.getByRole('button',{name:'Switch direction',exact:true}).click();await page.setViewportSize({width:320,height:800});
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);await trigger.scrollIntoViewIfNeeded();await trigger.press('ArrowDown');
  const row=page.locator('#independent-thumbnail-option-0');
  expect(await row.evaluate(n=>n.querySelector('.ds-simple-select__thumbnail')!.getBoundingClientRect().left>n.querySelector('.ds-simple-select__option-copy')!.getBoundingClientRect().left)).toBe(true);
  const list=page.locator('#independent-thumbnail-list');await list.focus();await list.press('ArrowDown');await expect(list).toHaveAttribute('aria-activedescendant','independent-thumbnail-option-2');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const scan=await new AxeBuilder({page}).analyze();await info.attach('thumbnail-'+theme+'-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
  // Native top-layer/overlap results need explicit review, not a conformance pass.
  if(scan.incomplete.length)info.annotations.push({type:'accessibility-needs-review',description:theme+': '+scan.incomplete.map(r=>r.id+':'+r.nodes.length).join(',')});
  for(const id of ['independent-thumbnail','independent-plain']){const controls=await page.locator('#'+id).getAttribute('aria-controls');expect(controls).toBeTruthy();await expect(page.locator('[id="'+controls+'"]')).toHaveCount(1);}
  await page.screenshot({path:info.outputPath('thumbnail-'+theme+'-rtl.png'),fullPage:true});await trigger.press('Escape');
 }
 expect(await page.locator('style[data-vite-dev-id]').evaluateAll(nodes=>nodes.some(n=>n.getAttribute('data-vite-dev-id')?.includes('/apps/design-system-preview/src/')))).toBe(false);
});
test('text box size edits existing global height and padding settings with explicit saving',async({page})=>{
 await page.goto('/forms?section=geometry');
 const input=page.locator('#controls-input');await expect(input).toBeVisible();
 await page.getByRole('slider',{name:'Minimum box height',exact:true}).fill('6');
 await page.getByRole('slider',{name:'Top and bottom padding',exact:true}).fill('0.5');
 await page.getByRole('slider',{name:'Start and end padding',exact:true}).fill('1.5');
 expect(await input.evaluate(n=>{const s=getComputedStyle(n);return {min:s.minHeight,block:s.paddingBlockStart,inline:s.paddingInlineStart};})).toEqual({min:'96px',block:'8px',inline:'24px'});
 await page.getByRole('button',{name:'Save to design',exact:true}).click();await page.reload();
 await expect(page.getByRole('slider',{name:'Minimum box height',exact:true})).toHaveValue('6');
 await expect(page.getByRole('slider',{name:'Start and end padding',exact:true})).toHaveValue('1.5');
 await page.getByRole('link',{name:'Simple Select',exact:true}).click();
 expect(await page.locator('#controls-select').evaluate(n=>getComputedStyle(n).minHeight)).toBe('96px');
 await page.getByRole('link',{name:'Text box size',exact:true}).click();
 await page.getByRole('button',{name:'Reset box sizing',exact:true}).click();
 await expect(page.getByRole('slider',{name:'Minimum box height',exact:true})).toHaveValue('2.75');
 await expect(page.getByRole('slider',{name:'Top and bottom padding',exact:true})).toHaveValue('0.75');
});
test('textarea corner grip keeps manual dimensions while typing',async({page})=>{
 await page.goto('/forms?section=textArea');
 const area=page.locator('#controls-textarea');await expect(area).toBeVisible();
 const resting=(await area.boundingBox())!;
 await page.getByRole('combobox',{name:'Drag corner to resize',exact:true}).selectOption('both');
 const before=(await area.boundingBox())!;
 expect(before.width).toBeCloseTo(resting.width,0);expect(before.height).toBeCloseTo(resting.height,0);
 await page.mouse.move(before.x+before.width-3,before.y+before.height-3);await page.mouse.down();
 await page.mouse.move(before.x+before.width-80,before.y+before.height+70,{steps:8});await page.mouse.up();
 const resized=(await area.boundingBox())!;expect(resized.height).toBeGreaterThan(before.height+30);expect(resized.width).toBeLessThan(before.width-30);
 await area.fill('Keep the size I chose.');
 expect((await area.boundingBox())!.height).toBeCloseTo(resized.height,0);expect((await area.boundingBox())!.width).toBeCloseTo(resized.width,0);
 const fitted=await area.evaluate(n=>{const field=n.closest('.ds-field')!,box=field.parentElement!,s=getComputedStyle(box);return {field:field.getBoundingClientRect().width,box:box.getBoundingClientRect().width,chrome:parseFloat(s.paddingLeft)+parseFloat(s.paddingRight)+parseFloat(s.borderLeftWidth)+parseFloat(s.borderRightWidth)};});
 expect(fitted.box-fitted.chrome).toBeCloseTo(fitted.field,0);
 await page.getByRole('combobox',{name:'Drag corner to resize',exact:true}).selectOption('none');
 await page.getByRole('combobox',{name:'Drag corner to resize',exact:true}).selectOption('both');
 expect((await area.boundingBox())!.height).toBeCloseTo(resized.height,0);expect((await area.boundingBox())!.width).toBeCloseTo(resized.width,0);
 await page.getByRole('button',{name:'Save to design',exact:true}).click();await page.reload();
 await expect(page.getByRole('combobox',{name:'Drag corner to resize',exact:true})).toHaveValue('both');
});
test('textarea manual resizing remains continuous with auto-grow enabled',async({page})=>{
 await page.goto('/forms?section=textArea');
 const area=page.locator('#controls-textarea');await expect(area).toBeVisible();
 await page.getByRole('combobox',{name:'Drag corner to resize',exact:true}).selectOption('both');
 await page.getByRole('checkbox',{name:'Grow height with text',exact:true}).check();
 await area.fill('Useful notes that wrap as the available width changes. '.repeat(12));
 await area.scrollIntoViewIfNeeded();const start=(await area.boundingBox())!;
 await page.mouse.move(start.x+start.width-3,start.y+start.height-3);await page.mouse.down();
 let previous=start;
 for(let step=1;step<=12;step++){
  await page.mouse.move(start.x+start.width-3-step*4,start.y+start.height-3+step*4);
  await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const current=(await area.boundingBox())!;
  expect(previous.width-current.width).toBeGreaterThanOrEqual(2);expect(previous.width-current.width).toBeLessThanOrEqual(6);
  expect(current.height-previous.height).toBeGreaterThanOrEqual(2);expect(current.height-previous.height).toBeLessThanOrEqual(6);
  previous=current;
 }
 await page.mouse.up();
});
test('text area and simple select share saved field settings and native interaction',async({page})=>{
 await page.goto('/forms?section=textArea');
 const area=page.locator('#controls-textarea');
 await expect(area).toBeVisible();const initial=(await area.boundingBox())!.height;
 await page.getByRole('checkbox',{name:'Grow height with text',exact:true}).check();
 await area.fill(Array(40).fill('A line of useful notes.').join('\n'));
 expect((await area.boundingBox())!.height).toBeGreaterThan(initial);
 const bounded=await area.evaluate(n=>({height:n.getBoundingClientRect().height,max:parseFloat(getComputedStyle(n).maxHeight),scroll:n.scrollHeight,client:n.clientHeight}));
 expect(bounded.height).toBeLessThanOrEqual(bounded.max+.5);expect(bounded.scroll).toBeGreaterThan(bounded.client);
 await area.fill('Short note');expect((await area.boundingBox())!.height).toBeCloseTo(initial,0);
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await page.getByRole('link',{name:'Simple Select',exact:true}).click();
 const trigger=page.locator('#controls-select');await trigger.click();
 await trigger.press('End');await trigger.press('Enter');await expect(trigger).toHaveText('Community');
 await trigger.click();await trigger.press('Home');await trigger.press('Escape');await expect(trigger).toHaveText('Community');
 await page.getByRole('checkbox',{name:'Search options',exact:true}).check();
 await trigger.click();const search=page.getByRole('combobox',{name:'Search Text',exact:true});
 await search.fill('team');await expect(page.locator('#controls-select-list [role=option]')).toHaveCount(1);
 await search.press('ArrowDown');await search.press('Enter');await expect(trigger).toHaveText('Team');await expect(trigger).toBeFocused();
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await page.reload();await expect(page.getByRole('checkbox',{name:'Search options',exact:true})).toBeChecked();
 await expect(page.locator('#controls-select')).toHaveText('A considered beginning');
 await page.getByRole('link',{name:'Text Area',exact:true}).click();await expect(page.getByRole('checkbox',{name:'Grow height with text',exact:true})).toBeChecked();
});
test('global form settings, all-state gallery and exact viewport consume one portable field policy',async({page},info)=>{
 test.setTimeout(180000);page.setDefaultTimeout(15000);page.setDefaultNavigationTimeout(45000);
 await page.setViewportSize({width:2560,height:1440});await page.goto('/controls',{waitUntil:'domcontentloaded'});
 await page.getByText('Design and inspection',{exact:true}).click();
 await page.getByRole('spinbutton',{name:'Sample fields',exact:true}).fill('6');
 await page.getByRole('link',{name:'Width and boxes',exact:true}).click();
 await page.getByRole('slider',{name:'Minimum span',exact:true}).fill('6');
 await page.getByRole('slider',{name:'Maximum span',exact:true}).fill('8');
 await page.getByRole('spinbutton',{name:'Maximum columns',exact:true}).fill('2');
 await page.getByRole('checkbox',{name:'Box form items',exact:true}).check();
 const boxes=page.locator('.controls-card .ds-field-box');
 await expect(boxes).toHaveCount(6);await expect(boxes.first()).toHaveAttribute('data-span','8');
 const positions=await boxes.evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width};}));
 expect(positions[0]!.y).toBeCloseTo(positions[1]!.y,1);expect(positions[2]!.y).toBeGreaterThan(positions[0]!.y);expect(positions[0]!.width).toBeCloseTo(positions[1]!.width,1);expect(positions[0]!.width).toBeGreaterThanOrEqual(192);
 await expect(page.locator('.controls-card .ds-field-grid')).toHaveAttribute('data-field-boxed','true');
 await page.getByRole('link',{name:'Borders',exact:true}).click();
 await page.getByRole('combobox',{name:'Border style',exact:true}).selectOption('solid');
 await page.getByRole('slider',{name:'Outer border width',exact:true}).fill('0.1875');
 await page.getByRole('checkbox',{name:'Inset double edge',exact:true}).check();
 await page.getByRole('slider',{name:'Inset edge gap',exact:true}).fill('0.25');
 const edge=await page.locator('.controls-card .ds-field__body').first().evaluate(n=>({outer:getComputedStyle(n).borderTopWidth,inner:getComputedStyle(n,'::after').borderTopWidth,gap:getComputedStyle(n,'::after').top,pointer:getComputedStyle(n,'::after').pointerEvents}));
 expect(edge).toEqual({outer:'3px',inner:'1px',gap:'4px',pointer:'none'});
 await page.getByRole('link',{name:'Label behaviour',exact:true}).click();
 await page.getByRole('combobox',{name:'Label placement',exact:true}).selectOption('replacement');
 await page.getByRole('link',{name:'Text sizes',exact:true}).click();
 await page.getByRole('slider',{name:'Label font size',exact:true}).fill('1.25');
 await page.getByRole('slider',{name:'Placeholder font size',exact:true}).fill('0.9');
 await page.getByRole('slider',{name:'Helper font size',exact:true}).fill('0.85');
 await page.getByRole('link',{name:'State colours',exact:true}).click();
 await page.getByRole('combobox',{name:'Colour part',exact:true}).selectOption('border');
 const palette=page.getByRole('group',{name:'Rest border colour',exact:true});await palette.getByRole('combobox').click();
 await page.locator('.palette-tone-option[data-colour-roles~="accent.background"]').click();
 await palette.getByRole('button',{name:'Darken rest border by one step',exact:true}).click();
 await page.getByRole('link',{name:'Text Field',exact:true}).click();
 await expect(page.getByRole('combobox',{name:'Border style',exact:true})).toHaveCount(0);
 await expect(page.getByRole('combobox',{name:'Field icon',exact:true})).toHaveCount(0);
 await expect(page.getByRole('slider',{name:'Minimum span',exact:true})).toHaveCount(0);
 await page.getByRole('textbox',{name:'Placeholder text',exact:true}).fill('Your project name');
 await expect(page.locator('#controls-input')).toHaveAttribute('placeholder','Your project name');
 const input=page.locator('#controls-input'),label=page.locator('label[for="controls-input"]');
 await expect(page.locator('.controls-card .ds-field').first()).toHaveAttribute('data-ds-label-placement','replacement');
 await expect(input).toHaveAccessibleName('Text');
 await expect.poll(()=>input.evaluate(n=>getComputedStyle(n,'::placeholder').opacity)).toBe('0');
 await input.click();await expect(input).toBeFocused();
 await expect.poll(()=>input.evaluate(n=>getComputedStyle(n,'::placeholder').opacity)).toBe('1');
 await expect.poll(()=>label.evaluate(n=>getComputedStyle(n).opacity)).toBe('0');
 await input.fill('Keep my entered value');await page.getByRole('heading',{name:'Forms',level:1,exact:true}).click();
 await expect(input).toHaveValue('Keep my entered value');
 await expect.poll(()=>label.evaluate(n=>getComputedStyle(n).opacity)).toBe('0');
 await input.fill('');await page.getByRole('heading',{name:'Forms',level:1,exact:true}).click();
 const typography=await input.evaluate(n=>({base:parseFloat(getComputedStyle(n.closest('.ds-field')!).fontSize),label:parseFloat(getComputedStyle(n.closest('.ds-field')!.querySelector('label')!).fontSize),placeholder:parseFloat(getComputedStyle(n,'::placeholder').fontSize),helper:parseFloat(getComputedStyle(n.closest('.ds-field')!.querySelector('.ds-field__helper')!).fontSize)}));
 expect(typography.label).toBeCloseTo(typography.base*1.25,1);expect(typography.placeholder).toBeCloseTo(typography.base*.9,1);expect(typography.helper).toBeCloseTo(typography.base*.85,1);
 await page.getByRole('link',{name:'State colours',exact:true}).click();
 await page.getByRole('combobox',{name:'Appearance state',exact:true}).selectOption('active');
 await page.getByRole('combobox',{name:'Colour part',exact:true}).selectOption('surface');
 const activePalette=page.getByRole('group',{name:'Active surface colour',exact:true});
 await activePalette.getByRole('combobox').click();await page.locator('.palette-tone-option[data-colour-roles~="accent.background"]').click();
 await page.getByText('All states — text field',{exact:true}).click();
 const gallery=page.getByRole('group',{name:'Text field state gallery',exact:true});
 await expect(gallery.locator('input')).toHaveCount(6);await expect(gallery.locator('#controls-state-disabled')).toBeDisabled();await expect(gallery.locator('#controls-state-invalid')).toHaveAttribute('aria-invalid','true');
 const hex=(rgb:string)=>'#'+rgb.match(/\d+(?:\.\d+)?/g)!.slice(0,3).map(n=>Math.round(Number(n)).toString(16).padStart(2,'0')).join('');
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  await input.click();
  const active=await input.evaluate(n=>({paint:getComputedStyle(n.closest('.ds-field__body')!).backgroundColor,expected:getComputedStyle(n).getPropertyValue('--ds-field-active-surface').trim()}));
  expect(active.paint).toBe(rgb(active.expected));
  await page.getByRole('heading',{name:'Forms',level:1,exact:true}).click();
  const paints=await gallery.locator('input').evaluateAll(ns=>ns.map(n=>({ink:getComputedStyle(n).color,placeholder:getComputedStyle(n,'::placeholder').color,surface:getComputedStyle(n.closest('.ds-field__body')!).backgroundColor})));
  for(const paint of paints){expect(contrastRatio(hex(paint.ink),hex(paint.surface))).toBeGreaterThanOrEqual(4.5);expect(contrastRatio(hex(paint.placeholder),hex(paint.surface))).toBeGreaterThanOrEqual(4.5);}
 }
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 const saved=JSON.parse((await page.locator('[data-ds-field-baseline]').first().getAttribute('data-ds-field-baseline'))!);
 expect(saved.layout).toMatchObject({minSpan:6,maxSpan:8,maxColumns:2,boxed:true});expect(saved).toMatchObject({borderStyle:'solid',borderWidth:'0.1875rem',insetEdge:true,labelPlacement:'replacement',sizes:{insetGap:.25,label:1.25,placeholder:.9,helper:.85}});
 expect(saved.colours.rest.border).toBeTruthy();expect(saved.colourSteps.rest.border).toBeLessThan(0);
 await page.getByRole('button',{name:'Close properties panel',exact:true}).click();
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');
 const rtl=await boxes.evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width};}));expect(rtl[0]!.width).toBeCloseTo(rtl[1]!.width,1);expect(rtl[0]!.width).toBeGreaterThanOrEqual(192);expect(rtl[0]!.x).toBeGreaterThan(rtl[1]!.x);
 await page.locator('.controls-card').screenshot({path:info.outputPath('controls-global-rtl.png')});
 await page.getByText('Viewport',{exact:true}).click();
 await page.getByRole('combobox',{name:'Viewport preset',exact:true}).selectOption('480x720');
 const frame=page.frameLocator('iframe[title="Layout viewport preview"]');
 await expect(frame.locator('#controls-input')).toHaveAttribute('placeholder','Your project name');
 expect(await frame.locator('body').evaluate(n=>n.ownerDocument.defaultView!.innerWidth)).toBe(480);
 expect(await frame.locator('body').evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);
 await expect(frame.getByRole('group',{name:'Text field samples'}).locator('.ds-field-box').first()).toHaveAttribute('data-span','24');
 await page.getByRole('combobox',{name:'Viewport preset',exact:true}).selectOption('3840x1600');
 expect(await frame.locator('body').evaluate(n=>n.ownerDocument.defaultView!.innerWidth)).toBe(3840);
 // The scanner requests entered content for empty inputs whose placeholder
 // intentionally disappears. Exercise that state; retain the earlier raw scan.
 for(let i=0;i<6;i++)await frame.locator(i?'#controls-input-'+i:'#controls-input').fill('Contrast review '+(i+1));
 await page.getByRole('heading',{name:'Forms',level:1,exact:true}).click();
 const exactScan=await new AxeBuilder({page}).analyze();await info.attach('controls-global-exact-axe.json',{body:JSON.stringify(exactScan),contentType:'application/json'});expect(exactScan.violations).toEqual([]);
 await page.getByRole('checkbox',{name:'Use exact viewport',exact:true}).uncheck();
 await page.getByRole('button',{name:'Design presets',exact:true}).click();
 const dialog=page.getByRole('dialog',{name:'Design presets',exact:true});await dialog.getByLabel('Preset name',{exact:true}).fill('Global form rules');
 const pending=page.waitForEvent('download');await dialog.getByRole('button',{name:'Export ZIP',exact:true}).click();
 const file=(await (await pending).path())!,bundle=await readDesignBundle(new Uint8Array(await readFile(file)));
 expect(bundle.settings.fields).toEqual(saved);
 await dialog.getByRole('button',{name:'Close design presets',exact:true}).click();
 await page.locator('.showcase-header').scrollIntoViewIfNeeded();
 const scan=await new AxeBuilder({page}).analyze();await info.attach('controls-global-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
});

test('field foundation uses container-aware tracks, equal boxes, explicit overrides and saved-only portability',async({page,context},info)=>{
 test.setTimeout(180000);context.setDefaultTimeout(20000);await page.setViewportSize({width:3840,height:1600});await page.goto('/controls');
 const inspect=page.getByText('Design and inspection',{exact:true});await inspect.click();
 await page.getByRole('spinbutton',{name:'Sample fields',exact:true}).fill('4');
 await page.getByRole('checkbox',{name:'Show field box outlines',exact:true}).check();
 await page.getByRole('link',{name:'Width and boxes',exact:true}).click();
 await page.getByRole('slider',{name:'Minimum span',exact:true}).fill('12');
 await page.getByRole('slider',{name:'Maximum span',exact:true}).fill('12');
 await page.getByRole('spinbutton',{name:'Maximum columns',exact:true}).fill('2');
 const boxes=page.locator('.controls-card .ds-field-box');
 await expect(boxes).toHaveCount(4);await expect(boxes.first()).toHaveAttribute('data-span','12');
 const geometry=()=>boxes.evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};}));
 let positions=await geometry();expect(positions[0]!.y).toBeCloseTo(positions[1]!.y,1);expect(positions[0]!.height).toBeCloseTo(positions[1]!.height,1);expect(positions[1]!.x).toBeGreaterThan(positions[0]!.x);
 expect(JSON.parse((await page.locator('[data-ds-field-baseline]').first().getAttribute('data-ds-field-baseline'))!)).not.toHaveProperty('layout');
 const dialog=page.getByRole('dialog',{name:'Design presets',exact:true});
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await page.getByRole('slider',{name:'Maximum span',exact:true}).fill('6');await page.getByRole('button',{name:'Reset draft',exact:true}).click();await expect(boxes.first()).toHaveAttribute('data-span','12');
 await page.getByRole('checkbox',{name:'Last sample uses full-width override',exact:true}).check();await expect(boxes.last()).toHaveAttribute('data-span','24');positions=await geometry();expect(positions[3]!.width).toBeGreaterThan(positions[0]!.width*1.9);
 await page.locator('.controls-card').screenshot({path:info.outputPath('controls-foundation-wide.png')});
 await page.getByRole('button',{name:'Design presets',exact:true}).click();await dialog.getByLabel('Preset name',{exact:true}).fill('Field foundation');
 const pending=page.waitForEvent('download');await dialog.getByRole('button',{name:'Export ZIP',exact:true}).click();const path=(await (await pending).path())!;
 const bundle=await readDesignBundle(new Uint8Array(await readFile(path)));expect(bundle.settings.fields!.layout).toEqual({span:24,gap:'contentGap',minSpan:12,maxSpan:12,maxColumns:2});
 expect(JSON.stringify(bundle.settings.fields)).not.toMatch(/outlines|Sample fields|Choose a clear/);
 await dialog.getByRole('button',{name:'Close design presets',exact:true}).click();
 await page.getByRole('button',{name:'Close properties panel',exact:true}).click();await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');positions=await geometry();expect(positions[0]!.x).toBeGreaterThan(positions[1]!.x);
 // The reading budget includes column gaps, not only nominal track fractions.
 await page.setViewportSize({width:480,height:720});await expect(boxes.first()).toHaveAttribute('data-span','24');positions=await geometry();expect(positions[0]!.width).toBeGreaterThanOrEqual(192);expect(positions[1]!.y).toBeGreaterThan(positions[0]!.y);expect(positions[1]!.width).toBeCloseTo(positions[0]!.width,1);
 await page.setViewportSize({width:320,height:720});await expect(boxes.first()).toHaveAttribute('data-span','24');positions=await geometry();expect(positions[1]!.y).toBeGreaterThan(positions[0]!.y);expect(positions[1]!.width).toBeCloseTo(positions[0]!.width,1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.goto('/showcase');await page.getByRole('button',{name:'Hide settings',exact:true}).click();const form=page.getByRole('form',{name:'Create a project demo',exact:true});await expect(form.locator('.ds-field-box').first()).toHaveAttribute('data-span','12');
 await form.getByRole('button',{name:'Create project',exact:true}).click();await expect(form.getByRole('textbox',{name:'Project name (required)',exact:true})).toHaveAttribute('aria-invalid','true');
 const fresh=await context.newPage();await fresh.goto('/controls');await fresh.getByRole('button',{name:'Design presets',exact:true}).click();const importer=fresh.getByRole('dialog',{name:'Design presets',exact:true});await importer.getByLabel('Design ZIP',{exact:true}).setInputFiles(path);await importer.getByRole('button',{name:'Apply imported preset',exact:true}).click();await importer.getByRole('button',{name:'Close design presets',exact:true}).click();await expect(fresh.locator('.controls-card .ds-field-box')).toHaveAttribute('data-span','12');await fresh.close();
});
test('text field foundation preserves native states and readable theme text with narrow RTL spacing overrides',async({page},info)=>{
 test.setTimeout(180000);page.setDefaultTimeout(20000);await page.goto('/controls');await page.getByText('Design and inspection',{exact:true}).click();await page.getByRole('button',{name:'Edit',exact:true}).click();
 const input=page.getByRole('main').getByRole('textbox',{name:'Text',exact:true});
 await input.fill('A long entered value that stays available while the input scrolls naturally.');
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  for(const state of ['default','error','disabled','readOnly']){
   await page.getByRole('combobox',{name:'Specimen state',exact:true}).selectOption(state);
   await expect(input).toHaveValue('A long entered value that stays available while the input scrolls naturally.');
   if(state==='error'){await expect(input).toHaveAttribute('aria-invalid','true');await expect(input).toHaveAttribute('aria-describedby',/controls-input-error/);}
   if(state==='disabled')await expect(input).toBeDisabled();else await expect(input).toBeEnabled();
   if(state==='readOnly')await expect(input).toHaveAttribute('readonly','');
   const paints=await input.evaluate(n=>{const s=getComputedStyle(n);return {text:s.color,surface:s.backgroundColor,placeholder:getComputedStyle(n,'::placeholder').color};});
   const hex=(rgb:string)=>'#'+rgb.match(/\d+(?:\.\d+)?/g)!.slice(0,3).map(n=>Math.round(Number(n)).toString(16).padStart(2,'0')).join('');
   expect(contrastRatio(hex(paints.text),hex(paints.surface)),theme+' '+state+' text').toBeGreaterThanOrEqual(4.5);
   expect(contrastRatio(hex(paints.placeholder),hex(paints.surface)),theme+' '+state+' placeholder').toBeGreaterThanOrEqual(4.5);
  }
 }
 await page.getByRole('combobox',{name:'Specimen state',exact:true}).selectOption('error');await page.getByRole('textbox',{name:'Error text',exact:true}).fill('Explain the problem fully, with instructions that remain visible even when they span many lines.');
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');await page.setViewportSize({width:320,height:720});await page.addStyleTag({content:'html{font-size:200%}.controls-workbench{line-height:1.5;letter-spacing:.12em;word-spacing:.16em}.controls-workbench p{margin-block-end:2em}'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);await expect(input).toBeVisible();
 expect(await page.locator('.ds-shell-body').evaluate(n=>n.clientHeight)).toBeGreaterThanOrEqual(200);
 await page.keyboard.press('Tab');await input.focus();await expect(input).toBeFocused();await expect(input).toBeInViewport({ratio:1});
 expect(await input.evaluate(n=>n.clientWidth)).toBeGreaterThanOrEqual(120);
 const scan=await new AxeBuilder({page}).analyze();await info.attach('controls-foundation-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
 await page.screenshot({path:info.outputPath('controls-foundation-rtl.png'),fullPage:true});
});

const paintChecks:readonly (readonly [string,string,ColourRole])[]=[
  ['.controls-workbench','background-color','surface.page'],
  ['.showcase-header','background-color','surface.section'],
  ['.showcase-header','color','text.primary'],
  ['[data-shell-slot="navigation-start"]','background-color','surface.section'],
  ['[data-shell-slot="primary-panel"]','background-color','surface.section'],
  ['[data-shell-slot="main"]','background-color','surface.page'],
  ['.controls-card','background-color','surface.raised'],
  ['.controls-card','color','text.primary'],
  ['.controls-card','border-top-color','border.control'],
  ['#controls-input','background-color','surface.raised'],
  ['#controls-input','color','text.primary'],
  ['.controls-edit','background-color','action.secondary.background'],
  ['.controls-edit','color','action.secondary.foreground'],
  ['.controls-panel-header button','background-color','action.secondary.background'],
  ['.preview-navigation a[href="/controls"]','color','text.link'],
];
const rgb=(hex:string)=>`rgb(${[1,3,5].map(start=>Number.parseInt(hex.slice(start,start+2),16)).join(', ')})`;
async function expectDesignPaint(page:Page,roles:Readonly<Record<ColourRole,string>>){
  await page.mouse.move(0,0);
  const actual=await page.evaluate(checks=>checks.map(([selector,property])=>{
    const element=document.querySelector(selector);if(!element)throw new Error(`Missing painted element: ${selector}`);
    return getComputedStyle(element).getPropertyValue(property);
  }),paintChecks);
  paintChecks.forEach(([selector,property,role],index)=>expect(actual[index],`${selector} ${property} uses ${role}`).toBe(rgb(roles[role])));
}

test('Controls starts with one shared, labelled native text input', async ({page}) => {
  const errors:string[]=[];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/controls');
  const main=page.locator('.controls-main');
  const input=main.getByRole('textbox', {name:'Text', exact:true});
  await expect(input).toHaveCount(1);
  await expect(input).toHaveAttribute('type', 'text');
  await expect(input).toHaveClass(/ds-field__control/);
  await expect(main.getByRole('button',{name:'Edit',exact:true})).toHaveClass(/ds-action/);
  await expect(main.getByRole('region',{name:'Text Field',exact:true})).toContainText('Text Field');
  await expect(main.getByRole('heading',{name:'Text Field',level:2,exact:true})).toBeVisible();
  await expect(main.locator('input,textarea,select,button')).toHaveCount(2);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', {name:/settings/i})).toHaveCount(0);
  await expect(main.getByRole('button',{name:'Edit',exact:true})).toHaveAttribute('aria-expanded','false');
  await expect(page.getByRole('complementary',{name:'Properties panel',exact:true})).toHaveCount(0);
  await expect(page.getByRole('link', {name:'Forms', exact:true})).toHaveAttribute('aria-current','page');

  await input.focus();
  await page.keyboard.type('Start with the basics.');
  await expect(input).toHaveValue('Start with the basics.');
  await page.setViewportSize({width:320,height:640});
  await expect(input).toBeVisible();
  expect(await main.evaluate(element=>element.scrollWidth<=element.clientWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('Controls card and chrome use the selected design colours in all saved themes', async ({page}) => {
  test.setTimeout(90000);
  await page.goto('/controls');
  await page.getByRole('button',{name:'Edit',exact:true}).click();
  const template=validateDesignSettings(productTemplate);
  await expectDesignPaint(page,resolveRuntimeColours(template.colours!).roles);
  const source=template.source;
  for(const theme of ['light','dark','desert'] as const){
    const value=validateSessionColours({
      schema:'kanbien.preview-colours/v1',...source,primary:'#8844AA',secondary:'#D4EAFF',accent:'#002E51',theme,
      treatments:{light:{},dark:{},desert:{}},
    },source.productId,source.designId);
    await page.evaluate(({key,value})=>sessionStorage.setItem(key,JSON.stringify(value)),{key:colourSessionKey(source.productId,source.designId),value});
    await page.reload();
    await expect(page.locator('.controls-workbench')).toHaveAttribute('data-ds-colour-theme',theme);
    await page.getByRole('button',{name:'Edit',exact:true}).click();
    await expectDesignPaint(page,resolveRuntimeColours(sessionColourDefinition(value)).roles);
    await page.keyboard.press('Tab');
    await page.getByRole('button',{name:'Edit',exact:true}).focus();
    expect(await page.locator('.controls-edit').evaluate(element=>getComputedStyle(element).outlineColor)).toBe(rgb(resolveRuntimeColours(sessionColourDefinition(value)).roles['focus.ring']));
  }
  await page.goto('/colour');
  await page.getByRole('combobox',{name:'Design system',exact:true}).selectOption('design-two');
  await page.goto('/controls');
  await expect(page.locator('[data-ds-design]')).toHaveAttribute('data-ds-design','design-two');
  await expect(page.locator('.controls-workbench')).toHaveAttribute('data-ds-colour-theme','light');
  await expect(page.locator('.controls-workbench')).toHaveAttribute('data-ds-colour-primary','#EB7E00');
});

test('floating and disappearing labels preview, save and retain native names',async({page})=>{
 await page.goto('/controls',{waitUntil:'domcontentloaded'});
 await page.getByRole('link',{name:'Label behaviour',exact:true}).click();
 await page.getByRole('combobox',{name:'Label placement',exact:true}).selectOption('inside');
 await page.getByRole('checkbox',{name:'Floating label',exact:true}).check();
 await page.getByRole('slider',{name:'Floating duration',exact:true}).fill('240');
 await page.getByRole('slider',{name:'Floating resize amount',exact:true}).fill('20');
 const input=page.locator('#controls-input'),label=page.locator('label[for="controls-input"]');
 const labelStyle=()=>label.evaluate(n=>({size:parseFloat(getComputedStyle(n).fontSize),opacity:getComputedStyle(n).opacity,duration:getComputedStyle(n).transitionDuration}));
 const resting=await labelStyle();expect(resting.duration).toBe('0s');
 await input.click();await expect(input).toHaveAccessibleName('Text');
 await expect.poll(async()=>(await labelStyle()).size).toBeCloseTo(resting.size*.8,1);
 const border=await page.locator('.controls-card .ds-field__body').first().boundingBox(),caption=await label.boundingBox();
 expect(caption!.y).toBeLessThan(border!.y);expect(caption!.y+caption!.height).toBeGreaterThan(border!.y);
 expect((await labelStyle()).duration).toBe('0.24s');
 await page.getByRole('checkbox',{name:'Disappear label when editing or filled',exact:true}).check();
 await input.click();await expect.poll(async()=>(await labelStyle()).opacity).toBe('0');await expect(input).toHaveAccessibleName('Text');
 await input.fill('Retain my label');await page.getByRole('heading',{name:'Forms',level:1,exact:true}).click();
 await expect.poll(async()=>(await labelStyle()).opacity).toBe('0');
 await input.fill('');await page.getByRole('heading',{name:'Forms',level:1,exact:true}).click();
 await expect.poll(async()=>(await labelStyle()).opacity).toBe('1');
 expect((await labelStyle()).duration).toBe('0s');
 await page.emulateMedia({reducedMotion:'reduce'});expect((await labelStyle()).duration).toBe('0s');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 const saved=JSON.parse((await page.locator('[data-ds-field-baseline]').first().getAttribute('data-ds-field-baseline'))!);
 expect(saved).toMatchObject({floatingLabel:true,floatingLabelDuration:240,floatingLabelScale:.8,disappearingLabel:true});
 await page.reload({waitUntil:'domcontentloaded'});await page.getByRole('link',{name:'Label behaviour',exact:true}).click();
 await expect(page.getByRole('checkbox',{name:'Floating label',exact:true})).toBeChecked();
 await expect(page.getByRole('slider',{name:'Floating resize amount',exact:true})).toHaveValue('20');
 await expect(page.getByRole('checkbox',{name:'Disappear label when editing or filled',exact:true})).toBeChecked();
});

test('Click focus rings can be toggled without hiding keyboard focus', async ({page}) => {
  await page.goto('/controls');
  await page.getByText('Design and inspection',{exact:true}).click();
  const input=page.getByRole('textbox',{name:'Text',exact:true});
  const toggle=page.getByRole('checkbox',{name:'Show focus rings on click',exact:true});
  const edit=page.getByRole('button',{name:'Edit',exact:true});
  const close=page.getByRole('button',{name:'Close properties panel',exact:true});
  const outline=(element:typeof input)=>element.evaluate(node=>getComputedStyle(node).outlineStyle);
  await expect(toggle).not.toBeChecked();
  await input.click();
  await expect.poll(()=>outline(input)).toBe('none');
  await input.pressSequentially('Typing without a ring');
  await input.press('ArrowLeft');
  await expect.poll(()=>outline(input)).toBe('none');
  await edit.click();
  await expect(close).toBeFocused();
  await expect.poll(()=>outline(close)).toBe('none');
  await close.click();
  await expect(edit).toBeFocused();
  await expect.poll(()=>outline(edit)).toBe('none');
  await toggle.check();
  await input.click();
  await expect.poll(()=>outline(input)).toBe('solid');
  await input.pressSequentially(' with a ring');
  await expect.poll(()=>outline(input)).toBe('solid');
  await toggle.uncheck();
  await input.click();
  await expect.poll(()=>outline(input)).toBe('none');
  await input.evaluate(element=>(element as HTMLInputElement).blur());
  await input.focus();
  await expect.poll(()=>outline(input)).toBe('solid');
  await input.click();
  await expect.poll(()=>outline(input)).toBe('none');
  await input.press('Tab');
  await expect(edit).toBeFocused();
  await expect.poll(()=>outline(edit)).toBe('solid');
  await edit.press('Enter');
  await expect(close).toBeFocused();
  await expect.poll(()=>outline(close)).toBe('solid');
  await close.press('Enter');
  await expect(edit).toBeFocused();
  await expect.poll(()=>outline(edit)).toBe('solid');
});

test('Controls reuses the Layout Foundations shell for its menu and panel', async ({page}) => {
  await page.goto('/controls');
  const shell=page.locator('[data-ds-shell="controls-demo"]');
  await expect(shell).toHaveAttribute('data-shell-layout-version','4');
  // ZIP capture reads the main's saved metadata, not this page's chrome policy.
  expect(JSON.parse((await page.getByRole('main').getAttribute('data-ds-shells'))!)).not.toHaveProperty('controls-demo');
  const menu=page.getByRole('navigation',{name:'Forms menu',exact:true});
  const panel=page.getByRole('complementary',{name:'Properties panel',exact:true});
  const workspace=page.getByRole('region',{name:'Input workspace',exact:true});
  const body=shell.locator('.ds-shell-body');
  const edit=page.getByRole('button',{name:'Edit',exact:true});
  await edit.click();
  await expect(edit).toHaveAttribute('aria-expanded','true');
  await expect(page.getByRole('button',{name:'Close properties panel',exact:true})).toBeFocused();
  const boxes=await Promise.all([body,menu,workspace,panel].map(element=>element.boundingBox()));
  for(const box of boxes)expect(box).not.toBeNull();
  const [container,left,main,right]=[boxes[0]!,boxes[1]!,boxes[2]!,boxes[3]!] as const;
  // Native scrollbars consume allocation; fractions use the scrollport, not its outer border box.
  const allocation=await body.evaluate(n=>({width:n.clientWidth,height:n.clientHeight}));
  expect(Math.abs(left.width-allocation.width/6)).toBeLessThan(1);
  expect(Math.abs(right.width-allocation.width/4)).toBeLessThan(1);
  expect(Math.abs(main.width-allocation.width*14/24)).toBeLessThan(1);
  expect(Math.abs(left.x+left.width-main.x)).toBeLessThan(1);
  expect(Math.abs(main.x+main.width-right.x)).toBeLessThan(1);
  for(const box of [left,main,right]){
    expect(Math.abs(box.y-container.y)).toBeLessThan(1);
    expect(Math.abs(box.height-allocation.height)).toBeLessThan(1);
  }
  const input=page.getByRole('textbox',{name:'Text',exact:true});
  await input.fill('Keep this input');
  await page.getByRole('button',{name:'Close properties panel',exact:true}).click();
  await expect(panel).toHaveCount(0);
  await expect(edit).toBeFocused();
  await expect(edit).toHaveAttribute('aria-expanded','false');
  await expect(input).toHaveValue('Keep this input');
  const expandedMain=(await workspace.boundingBox())!;
  expect(Math.abs(expandedMain.width-(await body.evaluate(n=>n.clientWidth))*20/24)).toBeLessThan(1);
  await edit.press('Enter');
  await expect(panel).toBeVisible();
  await expect(input).toHaveValue('Keep this input');
  await page.getByRole('link',{name:'Text Field',exact:true}).click();
  await expect(panel.getByRole('region',{name:'Text field content',exact:true})).toBeVisible();
  await page.setViewportSize({width:320,height:640});
  const narrow=await Promise.all([menu,workspace,panel].map(element=>element.boundingBox()));
  expect(narrow[1]!.y).toBeGreaterThanOrEqual(narrow[0]!.y+narrow[0]!.height-1);
  expect(narrow[2]!.y).toBeGreaterThanOrEqual(narrow[1]!.y+narrow[1]!.height-1);
  expect(await body.evaluate(element=>element.scrollWidth<=element.clientWidth)).toBe(true);
  await expect(input).toHaveValue('Keep this input');
  await panel.getByRole('button',{name:'Close properties panel',exact:true}).click();
  await expect(panel).toHaveCount(0);
  await expect(edit).toBeFocused();
});
