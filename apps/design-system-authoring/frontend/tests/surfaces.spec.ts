import {choosePaletteRole} from './palette-helpers';
import {adjustColourTone,resolveContrastTone,contrastRatio} from '@kanbien/design-system/colour';
import {test,expect,type Page} from '@playwright/test';
test('tooltip surface catalogue uses governed caps arrow and independent scrollbar',async({page},info)=>{
 const errors:string[]=[],writes:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/authoring/**',route=>{if(route.request().method()!=='GET'){writes.push(route.request().method());return route.abort();}return route.continue();});
 await page.goto('/surfaces?section=tooltip');
 const choice=(name:string)=>page.getByRole('button',{name,exact:true}).or(page.getByRole('combobox',{name,exact:true}));
 const choose=async(name:string,option:string)=>{await choice(name).click();await page.getByRole('option',{name:option,exact:true}).click();};
 const bubble=page.locator('[data-ds-surface="tooltip"]'),body=bubble.locator('.ds-tooltip-surface__content'),arrow=bubble.locator('svg');
 await expect(bubble).toBeVisible();const root=await page.locator('html').evaluate(n=>parseFloat(getComputedStyle(n).fontSize));
 expect((await bubble.boundingBox())!.height).toBeLessThan(root*8);
 await expect(body).toHaveCSS('margin-bottom','0px');
 const balanced=await body.evaluate(n=>{const s=getComputedStyle(n),b=n.parentElement!.getBoundingClientRect(),r=n.getBoundingClientRect();return {paddingTop:s.paddingTop,paddingBottom:s.paddingBottom,extraAbove:r.top-b.top,extraBelow:b.bottom-r.bottom};});
 expect(balanced.paddingTop).toBe(balanced.paddingBottom);expect(balanced.extraAbove).toBeCloseTo(balanced.extraBelow,1);
 await bubble.locator('..').screenshot({path:info.outputPath('tooltip-short.png')});
 await choose('Tooltip maximum width','16 rem');await choose('Tooltip maximum height','8 rem');
 await page.getByRole('checkbox',{name:'Show long tooltip content (preview only)',exact:true}).check();
 await expect.poll(async()=>(await bubble.boundingBox())!.height).toBeCloseTo(root*8,0);
 expect((await bubble.boundingBox())!.width).toBeLessThanOrEqual(root*16+.5);
 await expect(body).toHaveClass(/ds-scrollbar--tooltip/);expect(await body.evaluate(n=>n.scrollHeight>n.clientHeight)).toBe(true);
 await body.focus();await body.press('End');await expect.poll(()=>body.evaluate(n=>n.scrollTop)).toBeGreaterThan(0);
 expect(await arrow.evaluate(n=>n.parentElement===n.previousElementSibling?.parentElement&&n.previousElementSibling?.classList.contains('ds-tooltip-surface__content'))).toBe(true);
 for(const side of ['top','right','bottom','left']){
  await choose('Arrow side (preview only)',side);await bubble.scrollIntoViewIfNeeded();await expect(bubble).toHaveAttribute('data-arrow-side',side);
  const b=(await bubble.boundingBox())!,a=(await arrow.boundingBox())!;
  if(side==='top')expect(a.y+a.height).toBeLessThanOrEqual(b.y+1);
  if(side==='bottom')expect(a.y).toBeGreaterThanOrEqual(b.y+b.height-1);
  if(side==='left')expect(a.x+a.width).toBeLessThanOrEqual(b.x+1);
  if(side==='right')expect(a.x).toBeGreaterThanOrEqual(b.x+b.width-1);
 }
 await choose('Tooltip typography','caption');await expect(body).toHaveAttribute('data-typography-role','caption');
 await choose('Tooltip border','Shared border');
 expect(await bubble.evaluate(n=>(n as HTMLElement).style.getPropertyValue('--ds-tooltip-border-width'))).toBe('var(--ds-surface-border-width)');
 // Native borders snap fractional CSS widths to device pixels.
 expect(await bubble.evaluate(n=>parseFloat(getComputedStyle(n).borderTopWidth))).toBeGreaterThan(0);
 await bubble.locator('..').screenshot({path:info.outputPath('tooltip-surface.png')});
 await page.getByRole('link',{name:'Tooltip scrollbar',exact:true}).click();await choose('Scrollbar weight','Standard');
 await page.getByRole('checkbox',{name:'Custom native scrollbar shape',exact:true}).check();
 await choose('Scrollbar thickness','12 px');await choose('Scrollbar corner radius','3 px');await choose('Scrollbar thumb inset','1 px');
 const native=page.locator('.surface-scroll-demo');
 expect(await native.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-scrollbar-tooltip-thickness').trim())).toBe('12px');
 expect(await native.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-scrollbar-tooltip-inset').trim())).toBe('1px');
 await page.getByRole('checkbox',{name:'Custom native scrollbar shape',exact:true}).uncheck();
 await page.getByRole('link',{name:'Tooltip',exact:true}).click();await expect(body).toHaveCSS('scrollbar-width','auto');
 await choose('Tooltip scrollbar','Minor');await expect(body).toHaveClass(/ds-scrollbar--minor/);await expect(body).toHaveCSS('scrollbar-width','thin');
 expect(errors).toEqual([]);expect(writes).toEqual([]);
});
test('tooltip surface save rejection keeps details outside the compact navigation status',async({page})=>{
 let rejectedSaves=0;
 await page.route('**/authoring/**',route=>{
  const request=route.request();
  if(request.method()==='GET')return route.continue();
  if(request.method()==='PUT'&&/\/authoring\/design-systems\/[^/]+$/.test(new URL(request.url()).pathname)){
   rejectedSaves++;return route.fulfill({status:422,contentType:'application/json',body:JSON.stringify({error:{code:'DESIGN_AUTHORING_INVALID',defaultMessage:'Invalid design settings.'}})});
  }
  return route.abort();
 });
 await page.goto('/surfaces?section=tooltip');
 await expect(page.getByRole('button',{name:'Save design system',exact:true})).toBeEnabled();
 await page.getByRole('button',{name:'Tooltip maximum width',exact:true}).or(page.getByRole('combobox',{name:'Tooltip maximum width',exact:true})).click();
 await page.getByRole('option',{name:'16 rem',exact:true}).click();
 const nav=page.getByRole('region',{name:'Design system actions',exact:true}),status=nav.getByRole('status');
 await expect(status).toHaveText('Unsaved changes');
 const before=(await nav.boundingBox())!;
 const draft=await page.evaluate(()=>sessionStorage.getItem('kanbien.design-system-working/v1:design-one'));
 await page.getByRole('button',{name:'Save design system',exact:true}).click();
 const notice=page.getByRole('alert',{name:'Design system notice',exact:true});
 await expect(notice).toHaveText('Some design settings are not allowed. Your changes are retained.');
 await expect(status).toHaveText('Unsaved changes');await expect(nav.getByRole('alert')).toHaveCount(0);
 const after=(await nav.boundingBox())!,message=(await notice.boundingBox())!;
 expect(after.height).toBeCloseTo(before.height,1);expect(message.y).toBeGreaterThanOrEqual(after.y+after.height-1);
 expect(message.width).toBeCloseTo(after.width,0);
 expect(await page.evaluate(()=>sessionStorage.getItem('kanbien.design-system-working/v1:design-one'))).toBe(draft);
 await expect(page.getByRole('button',{name:'Publish',exact:true})).toBeDisabled();expect(rejectedSaves).toBe(1);
});
import AxeBuilder from '@axe-core/playwright';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import {readDesignBundle} from '@kanbien/design-system/bundles';
import {defaultSurfacesPolicy,defaultLayoutPrimitivesPolicy,defaultShadowPolicy,layoutPrimitivesVariables,validateSurfaces,validateLayoutPrimitives,resolveSurfaceColours,surfaceToneRoles} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {buildSurfaceReference,surfaceSections} from '../src/inspection/surface-reference';
const section=(page:Page,name:string)=>page.getByRole('navigation',{name:'Surface foundations',exact:true}).getByRole('link',{name,exact:true}).click();
test('dropdown surface recipe follows surface borders without changing the form field border',async({page})=>{
 await page.goto('/surfaces?section=border');
 await page.getByRole('slider',{name:'Border width',exact:true}).fill('3');await page.getByRole('combobox',{name:'Line style',exact:true}).selectOption('dashed');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();await section(page,'Menu surface');
 const demo=page.getByRole('region',{name:'Dropdown surface example',exact:true});await expect(demo).toHaveCSS('border-top-width','3px');await expect(demo).toHaveCSS('border-top-style','dashed');await expect(demo.locator('.ds-dropdown-surface__header')).toBeVisible();await expect(demo.locator('.ds-dropdown-surface__footer')).toBeVisible();
 await page.goto('/forms?section=simpleSelectThumbnail');const trigger=page.locator('#controls-select');const fieldBorder=await trigger.evaluate(n=>getComputedStyle(n.closest('.ds-field__body')??n).borderTopWidth);expect(fieldBorder).not.toBe('3px');
 await trigger.click();const popup=page.locator('#controls-select-popup');await expect(popup).toHaveAttribute('data-ds-surface','dropdown');await expect(popup).toHaveCSS('border-top-width','3px');await expect(popup).toHaveCSS('border-top-style','dashed');await trigger.press('Escape');
});
async function saveAdoptionSpacing(page:Page){
 await page.goto('/surfaces?section=spacing');
 for(const [label,value] of [['Surface inset','4'],['Content gap','2'],['Control gap','3'],['Section gap','6'],['Caption gap','1']]){
  await page.locator('.spacing-role-setting>summary').filter({hasText:new RegExp('^'+label+'$')}).click();
  await page.getByRole('combobox',{name:label+' step',exact:true}).selectOption(value!);
 }
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
}
test('spacing adoption connects menu panel modal divider and resize recipes',async({page},info)=>{
 test.setTimeout(120000);await saveAdoptionSpacing(page);
 await expect(page.locator('.surface-card-demo')).toHaveCSS('padding-top','16px');
 await section(page,'Menu surface');
 await page.getByRole('combobox',{name:'Menu padding source',exact:true}).selectOption('surfaceInset');
 await page.getByRole('combobox',{name:'Menu content gap source',exact:true}).selectOption('controlGap');
 await expect(page.getByRole('navigation',{name:'Menu surface example'})).toHaveCSS('padding-top','16px');
 await expect(page.getByRole('navigation',{name:'Menu surface example'}).locator('>.ds-surface-content')).toHaveCSS('gap','12px');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await section(page,'Side panel');await page.getByRole('button',{name:'Edit panel properties',exact:true}).click();
 await expect(page.getByRole('combobox',{name:'Panel padding source',exact:true})).toHaveValue('surfaceInset');
 await expect(page.locator('.ds-side-panel-body')).toHaveCSS('padding-top','16px');await expect(page.locator('.ds-side-panel-body')).toHaveCSS('gap','8px');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await section(page,'Modal');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await page.getByRole('button',{name:'Open modal surface',exact:true}).click();
 const modal=page.getByRole('dialog',{name:'A little space to focus',exact:true});
 const body=modal.getByRole('region',{name:'A little space to focus',exact:true});
 await expect(body).toHaveCSS('padding-top','16px');await expect(body).toHaveCSS('gap','8px');
 await page.keyboard.press('Escape');await expect(modal).not.toBeVisible();
 await section(page,'Divider');
 await page.getByRole('combobox',{name:'Space before divider source',exact:true}).selectOption('sectionGap');
 await page.getByRole('combobox',{name:'Space after divider source',exact:true}).selectOption('contentGap');
 const gaps=await page.locator('.surface-card-demo .ds-divider').evaluate(n=>({before:n.getBoundingClientRect().top-n.previousElementSibling!.getBoundingClientRect().bottom,after:n.nextElementSibling!.getBoundingClientRect().top-n.getBoundingClientRect().bottom}));
 expect(gaps.before).toBeCloseTo(32,0);expect(gaps.after).toBeCloseTo(8,0);
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await section(page,'Resize bar');await page.getByRole('combobox',{name:'Gap from resizable surface source',exact:true}).selectOption('captionGap');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 expect(JSON.parse((await page.locator('.surfaces-main').getAttribute('data-ds-surfaces'))!).resizeBar.gap).toBe('captionGap');
 await page.reload();await expect(page.getByRole('combobox',{name:'Gap from resizable surface source',exact:true})).toHaveValue('captionGap');
 await section(page,'Menu surface');await page.getByText('Design and inspection',{exact:true}).click();
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  await expect(page.getByRole('navigation',{name:'Menu surface example'})).toHaveCSS('padding-top','16px');
 }
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');
 await page.getByRole('button',{name:'Hide settings',exact:true}).click();await page.setViewportSize({width:320,height:800});
 await page.addStyleTag({content:'.surface-specimens{font-size:200%}.surface-specimens p{line-height:1.5;letter-spacing:.12em;word-spacing:.16em;margin-block-end:2em}'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 const scan=await new AxeBuilder({page}).analyze();await info.attach('spacing-adoption-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
 await page.screenshot({path:info.outputPath('spacing-adoption-menu-rtl.png'),fullPage:true});
});
test('spacing adoption reaches active catalogue layouts and measured header clearance',async({page})=>{
 test.setTimeout(120000);await saveAdoptionSpacing(page);
 for(const [url,header,sidebar] of [['/?layout=primitives','.layout-header','.layout-sidebar'],['/typography','.type-workbench-header','.type-workbench-sidebar'],['/colour','.colour-header','.colour-sidebar'],['/showcase','.showcase-header','.showcase-sidebar']]){
  await page.goto(url!);await expect(page.locator(header!)).toHaveCSS('padding-top','16px');
  const panel=page.locator(sidebar!);if(await panel.isVisible()){
   await expect(panel).toHaveCSS('padding-top','16px');
   await expect.poll(async()=>{const a=await page.locator(header!).boundingBox(),b=await panel.boundingBox();return !!a&&!!b&&b.y>=a.y+a.height-1;}).toBe(true);
  }
 }
 await page.goto('/controls');await expect(page.locator('.controls-main')).toHaveCSS('padding-top','16px');await expect(page.locator('.controls-card')).toHaveCSS('padding-top','16px');
 await page.goto('/surfaces?section=card');await page.getByRole('combobox',{name:'Card padding source',exact:true}).selectOption('step');await page.getByRole('slider',{name:'Card padding',exact:true}).fill('5');await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await page.goto('/controls');await expect(page.locator('.controls-card')).toHaveCSS('padding-top','24px');await expect(page.locator('.controls-main')).toHaveCSS('padding-top','16px');
});
test('spacing roles drive real gaps and independent responsive viewports',async({page},info)=>{
 test.setTimeout(120000);
 await page.goto('/surfaces?section=spacing');
 const initialLayout=JSON.parse((await page.locator('main[data-ds-layout-primitives]').getAttribute('data-ds-layout-primitives'))!);
 const card=page.locator('.spacing-role-card');
 const choose=async(label:string,value:string)=>{
  await page.locator('.spacing-role-setting>summary').filter({hasText:new RegExp('^'+label+'$')}).click();
  await page.getByRole('combobox',{name:label+' step',exact:true}).selectOption(value);
 };
 await choose('Surface inset','4');await choose('Content gap','2');await choose('Section gap','6');await choose('Caption gap','3');await choose('Control gap','5');
 await expect(card).toHaveCSS('padding-top','16px');await expect(card.locator(':scope>.ds-surface-content')).toHaveCSS('gap','8px');
 await expect(page.locator('.spacing-role-demo')).toHaveCSS('gap','32px');
 await expect(page.locator('.spacing-role-caption')).toHaveCSS('gap','12px');
 await expect(page.locator('.spacing-role-controls')).toHaveCSS('gap','24px');
 const inset=page.locator('.spacing-role-setting').filter({has:page.getByRole('combobox',{name:'Surface inset step',exact:true})});
 await inset.getByText('Responsive overrides',{exact:true}).click();
 await page.getByRole('combobox',{name:'Surface inset at md',exact:true}).selectOption('6');
 await expect(card).toHaveCSS('padding-top','32px');
 await expect(page.locator('.surface-card-demo')).toHaveCSS('padding-top','32px');
 const saved=page.locator('main[data-ds-layout-primitives]');
 expect(JSON.parse((await saved.getAttribute('data-ds-layout-primitives'))!)).toEqual(initialLayout);
 await page.getByText('Design and inspection',{exact:true}).click();await page.getByText('Viewport',{exact:true}).click();
 await page.getByRole('combobox',{name:'Viewport preset',exact:true}).selectOption('480x720');
 const frame=page.frameLocator('iframe[title="Layout viewport preview"]');
 await expect(frame.locator('.spacing-role-card')).toHaveCSS('padding-top','16px');
 await page.getByRole('combobox',{name:'Viewport preset',exact:true}).selectOption('3840x1600');
 await expect(frame.locator('.spacing-role-card')).toHaveCSS('padding-top','32px');
 await page.getByLabel('Use exact viewport',{exact:true}).uncheck();
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  await expect(card).toHaveCSS('padding-top','32px');
 }
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');
 await page.locator('.spacing-role-demo').screenshot({path:info.outputPath('spacing-roles-desktop.png')});
 const positions=await page.locator('.spacing-role-controls button').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().x));expect(positions[0]!).toBeGreaterThan(positions[1]!);
 await page.getByRole('button',{name:'Hide settings',exact:true}).click();await page.setViewportSize({width:320,height:800});
 await expect(card).toHaveCSS('padding-top','16px');
 await page.addStyleTag({content:'.spacing-role-demo{font-size:200%}.spacing-role-demo p{line-height:1.5;letter-spacing:.12em;word-spacing:.16em;margin-block-end:2em}'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 const result=await new AxeBuilder({page}).analyze();await info.attach('spacing-roles-axe.json',{body:JSON.stringify(result),contentType:'application/json'});expect(result.violations).toEqual([]);expect(result.incomplete).toEqual([]);
 await page.screenshot({path:info.outputPath('spacing-roles-rtl.png'),fullPage:true});
});
test('spacing roles save reset export and card bindings preserve explicit overrides',async({page})=>{
 test.setTimeout(120000);
 await page.goto('/surfaces?section=spacing');
 await page.locator('.spacing-role-setting>summary').filter({hasText:/^Surface inset$/}).click();
 await page.getByRole('combobox',{name:'Surface inset step',exact:true}).selectOption('6');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 const saved=page.locator('main[data-ds-layout-primitives]');
 expect(JSON.parse((await saved.getAttribute('data-ds-layout-primitives'))!).roles.surfaceInset).toBe(6);
 await page.getByRole('combobox',{name:'Surface inset step',exact:true}).selectOption('8');
 await expect(page.locator('.spacing-role-card')).toHaveCSS('padding-top','64px');
 await page.getByRole('button',{name:'Reset draft',exact:true}).click();
 await expect(page.locator('.spacing-role-card')).toHaveCSS('padding-top','32px');
 await section(page,'Content card');
 await page.getByRole('combobox',{name:'Card padding source',exact:true}).selectOption('surfaceInset');
 await page.getByRole('combobox',{name:'Card content gap source',exact:true}).selectOption('contentGap');
 await expect(page.locator('.surface-card-demo')).toHaveCSS('padding-top','32px');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 await page.reload();await expect(page.getByRole('combobox',{name:'Card padding source',exact:true})).toHaveValue('surfaceInset');
 await page.getByRole('button',{name:'Design presets',exact:true}).click();
 const dialog=page.getByRole('dialog',{name:'Design presets'});await dialog.getByLabel('Preset name',{exact:true}).fill('Role based spacing');
 const download=page.waitForEvent('download');await dialog.getByRole('button',{name:'Export ZIP',exact:true}).click();
 const file=await download,path=await file.path();expect(path).not.toBeNull();
 const bundle=await readDesignBundle(new Uint8Array(await readFile(path!)));
 expect(bundle.settings.layoutPrimitives!.roles!.surfaceInset).toBe(6);expect(bundle.settings.surfaces!.card.padding).toBe('surfaceInset');
 await dialog.getByRole('button',{name:'Close design presets'}).click();
 await page.goto('/controls');await expect(page.locator('.ds-surface--card').first()).toHaveCSS('padding-top','32px');
 await page.goto('/surfaces?section=card');await page.getByText('Design and inspection',{exact:true}).click();
 await page.getByRole('combobox',{name:'Design system',exact:true}).selectOption('design-two');
 await expect(page.getByRole('combobox',{name:'Card padding source',exact:true})).toHaveValue('surfaceInset');
 await expect(page.locator('.surface-card-demo')).toHaveCSS('padding-top','24px');
});

for(const kind of ['card','panel','modal'] as const)test('surface contrast rollout protects '+kind+' without saving theme repairs',async({page},info)=>{
 test.setTimeout(120000);
 await page.goto('/surfaces?section='+kind);
 const sidebar=page.getByRole('complementary',{name:'Surface settings',exact:true});
 if(kind==='panel')await page.getByRole('button',{name:'Edit panel properties',exact:true}).click();
 if(kind==='modal')await sidebar.locator('summary').filter({hasText:/^Surface and elevation$/}).click();
 await choosePaletteRole(page,kind==='card'?'Object surface':kind==='panel'?'Panel surface':'Modal surface','text.primary');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 const saved=await page.locator('.surfaces-main').getAttribute('data-ds-surfaces'),recipe=JSON.parse(saved!)[kind];
 expect(recipe).toMatchObject({colour:'text.primary',toneSteps:0});
 await page.getByText('Design and inspection',{exact:true}).click();
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  if(kind==='modal')await page.getByRole('button',{name:'Open modal surface',exact:true}).click();
  const surface=page.locator(kind==='card'?'.surface-card-demo':kind==='panel'?'.ds-side-panel':'.ds-dialog[open]').first();
  const values=await surface.evaluate(n=>{
   const view=n.ownerDocument.defaultView!,s=view.getComputedStyle(n),roles=Object.fromEntries(['surface.page','surface.section','surface.raised','text.primary','text.link','focus.ring','action.primary.background','action.primary.foreground','action.secondary.background','action.secondary.foreground','accent.background','accent.foreground'].map(role=>[role,s.getPropertyValue('--ds-colour-'+role.replaceAll('.','-')).trim()]));
   return {roles,paint:s.backgroundColor,ink:s.color,focus:s.getPropertyValue('--ds-surface-focus').trim(),link:s.getPropertyValue('--ds-surface-link').trim()};
  });
  const expected=resolveSurfaceColours(recipe,surfaceToneRoles[recipe.tone as keyof typeof surfaceToneRoles],values.roles as Record<ColourRole,HexColour>);
  const rgb=(hex:string)=>'rgb('+[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(', ')+')';
  expect(values.paint).toBe(rgb(expected.paint.hex));expect(values.ink).toBe(rgb(expected.ink.effective.hex));
  const focus=kind==='card'?surface.locator('h2'):surface.locator('h2').first();
  await page.keyboard.press('Tab');
  await focus.evaluate(n=>{n.setAttribute('tabindex','-1');(n as HTMLElement).focus();});
  await expect(focus).toHaveCSS('outline-color',rgb(expected.focus.effective.hex));
  expect(expected.ink.ratio).toBeGreaterThanOrEqual(4.5);expect(expected.link.ratio).toBeGreaterThanOrEqual(4.5);expect(expected.focus.ratio).toBeGreaterThanOrEqual(3);
  if(kind==='modal')await page.getByRole('button',{name:'Close a little space to focus',exact:true}).click();
  expect(await page.locator('.surfaces-main').getAttribute('data-ds-surfaces')).toBe(saved);
 }
 await page.reload();expect(JSON.parse((await page.locator('.surfaces-main').getAttribute('data-ds-surfaces'))!)[kind]).toEqual(recipe);
 await info.attach('surface-contrast-saved-request',{body:saved!,contentType:'application/json'});
});
test('surface contrast rollout protects resize and cursor editors across themes',async({page},info)=>{
 test.setTimeout(120000);
 await page.goto('/surfaces?section=resize');
 const sidebar=page.getByRole('complementary',{name:'Surface settings',exact:true});
 await sidebar.locator('summary').filter({hasText:/^Resize line colour$/}).click();await choosePaletteRole(page,'resize colour','surface.page');
 await sidebar.locator('summary').filter({hasText:/^Resize hover\/focus colour$/}).click();await choosePaletteRole(page,'resize hoverColour','surface.page');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 const saved=await page.locator('.surfaces-main').getAttribute('data-ds-surfaces');
 await page.getByText('Design and inspection',{exact:true}).click();
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  const bar=page.getByRole('separator',{name:'Resizable surface',exact:true});
  const values=await bar.evaluate(n=>{const s=getComputedStyle(n);return {source:s.getPropertyValue('--ds-colour-surface-page').trim(),line:s.getPropertyValue('--ds-resize-colour').trim(),hover:s.getPropertyValue('--ds-resize-hover-colour').trim()};});
  expect(contrastRatio(values.line,values.source)).toBeGreaterThanOrEqual(3);expect(contrastRatio(values.hover,values.source)).toBeGreaterThanOrEqual(3);
  const picker=page.getByRole('group',{name:'Resize colour colour',exact:true}),report=resolveContrastTone(values.source,0,[values.source],3);
  await expect(picker.locator('.palette-tone-preview code')).toHaveText(report.effective.hex);
  for(const [direction,label] of [['darker','Darken'],['lighter','Lighten']] as const){const button=picker.getByRole('button',{name:label+' resize colour by one step',exact:true});if(!report[direction])await expect(button).toBeDisabled();else{await button.click();await expect.poll(()=>bar.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-resize-colour').trim())).toBe(report[direction]!.hex);await page.getByRole('button',{name:'Reset draft',exact:true}).click();}}
  expect(await page.locator('.surfaces-main').getAttribute('data-ds-surfaces')).toBe(saved);
 }
 await section(page,'Cursors');await page.getByRole('combobox',{name:'Cursor rendering',exact:true}).selectOption('custom');
 await sidebar.locator('summary').filter({hasText:/^Cursor fill colour$/}).click();await choosePaletteRole(page,'cursor fill','surface.raised');
 await sidebar.locator('summary').filter({hasText:/^Cursor border colour$/}).click();const border=await choosePaletteRole(page,'cursor border','surface.raised');
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  const tile=page.locator('[data-cursor-role="pointer"]');
  const source=await tile.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-surface-raised').trim()),expected=resolveContrastTone(source,0,[source],3);
  await expect(border.locator('.palette-tone-preview code')).toHaveText(expected.effective.hex);
  expect(decodeURIComponent(await tile.evaluate(n=>getComputedStyle(n).cursor))).toContain(expected.effective.hex);
 }
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');await page.setViewportSize({width:320,height:800});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.screenshot({path:info.outputPath('surface-contrast-rollout-rtl.png')});
 const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();await info.attach('surface-contrast-rollout-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);if(scan.incomplete.length)info.annotations.push({type:'accessibility-needs-review',description:scan.incomplete.map(r=>r.id+':'+r.nodes.length).join(',')});
});

const paletteCases=[
 {section:'border',part:'border',open:'Palette colour',target:'.surface-card-demo',property:'border-top-color'},
 {section:'divider',part:'divider',open:'Palette colour',target:'.surface-card-demo .ds-divider-line',property:'border-top-color'},
 {section:'shadow',part:'shadow',open:'Shadow colour',target:'.surface-card-demo',property:'--ds-shadow-role-colour'},
 {section:'cursors',part:'cursor fill',open:'Cursor fill colour',target:'[data-cursor-role="pointer"]',property:'cursor'},
 {section:'resize',part:'resize colour',open:'Resize line colour',target:'.ds-resize-bar',property:'color'},
 {section:'scrollbar-major',part:'major scrollbar thumb',open:'Scrollbar thumb colour',target:'.surface-scroll-demo',property:'--ds-scrollbar-major-thumb'},
 {section:'scrollbar-minor',part:'minor scrollbar thumb',open:'Scrollbar thumb colour',target:'.surface-scroll-demo',property:'--ds-scrollbar-minor-thumb'},
 {section:'background',part:'page base',open:'Base colour',target:'.surface-background-demo',property:'background-color'},
 {section:'card',part:'Object surface',target:'.surface-card-demo',property:'background-color'},
 {section:'panel',part:'Panel surface',target:'.ds-side-panel',property:'background-color'},
 {section:'modal',part:'Modal surface',open:'Surface and elevation',target:'.ds-dialog',property:'background-color'},
];
for(const example of paletteCases)test('approved colour editor resolves and saves '+example.section,async({page},info)=>{
 await page.goto('/surfaces?section='+example.section);
 const sidebar=page.getByRole('complementary',{name:'Surface settings',exact:true});
 if(example.section==='shadow')await sidebar.getByRole('combobox',{name:'Shadow colour mode',exact:true}).selectOption('role');
 if(example.section==='cursors')await sidebar.getByRole('combobox',{name:'Cursor rendering',exact:true}).selectOption('custom');
 if(example.section==='panel')await page.getByRole('button',{name:'Edit panel properties',exact:true}).click();
 if(example.open)await sidebar.locator('summary').filter({hasText:new RegExp('^'+example.open+'$')}).click();
 const picker=await choosePaletteRole(page,example.part,'accent.background');
 const source=await page.locator('.surfaces-main').evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-accent-background').trim());
 const track=example.section.startsWith('scrollbar-')?await page.locator(example.target).evaluate((n,key)=>getComputedStyle(n).getPropertyValue('--ds-scrollbar-'+key+'-track').trim(),example.section.replace('scrollbar-','')):null;
 const expected=track?resolveContrastTone(source,-1,[track],3).effective.hex:adjustColourTone(source,-1).hex;
 await picker.getByRole('button',{name:/^Darken .* by one step$/}).click();await expect(picker.locator('output')).toHaveText('1 step darker');
 const actual=()=>page.locator(example.target).first().evaluate((n,property)=>getComputedStyle(n).getPropertyValue(property).trim(),example.property);
 if(example.property==='cursor')expect(decodeURIComponent(await actual())).toContain(expected);
 else if(example.property.startsWith('--'))await expect.poll(actual).toBe(expected);
 else{
  const rgb=await page.evaluate(hex=>{const n=document.createElement('i');n.style.color=hex;document.body.append(n);const rgb=getComputedStyle(n).color;n.remove();return rgb;},expected);await expect.poll(actual).toBe(rgb);
 }
 await page.getByRole('button',{name:'Save to design',exact:true}).click();const saved=await page.locator('.surfaces-main').getAttribute('data-ds-surfaces');
 await picker.getByRole('button',{name:/^Lighten .* by one step$/}).click();expect(await page.locator('.surfaces-main').getAttribute('data-ds-surfaces')).toBe(saved);
 await page.getByRole('button',{name:'Reset draft',exact:true}).click();await expect(picker.locator('output')).toHaveText('1 step darker');
 await page.reload();if(example.section==='panel')await page.getByRole('button',{name:'Edit panel properties',exact:true}).click();
 if(example.open)await page.getByRole('complementary',{name:'Surface settings',exact:true}).locator('summary').filter({hasText:new RegExp('^'+example.open+'$')}).click();
 const restored=page.getByRole('group',{name:example.part[0]!.toUpperCase()+example.part.slice(1)+' colour',exact:true});await expect(restored.locator('output')).toHaveText('1 step darker');
 await info.attach('saved-role-steps',{body:JSON.stringify({section:example.section,surfaces:JSON.parse(saved!),expected}),contentType:'application/json'});
});
const card=(page:Page)=>page.locator('.surface-card-demo');
for(const kind of ['major','minor'] as const)test('scrollbar contrast protects '+kind+' across themes without rewriting requests',async({page},info)=>{
 test.setTimeout(120000);
 await page.goto('/surfaces?section=scrollbar-'+kind);
 const sidebar=page.getByRole('complementary',{name:'Surface settings',exact:true}),area=page.locator('.surface-scroll-demo');
 await sidebar.locator('summary').filter({hasText:/^Scrollbar track colour$/}).click();
 await choosePaletteRole(page,kind+' scrollbar track','surface.raised');
 await sidebar.locator('summary').filter({hasText:/^Scrollbar thumb colour$/}).click();
 const thumb=await choosePaletteRole(page,kind+' scrollbar thumb','surface.raised');
 const initialSource=await area.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-surface-raised').trim());
 const thumbSteps=resolveContrastTone(initialSource,0,[initialSource],3).darker!.steps;
 await thumb.getByRole('button',{name:'Darken '+kind+' scrollbar thumb by one step',exact:true}).click();
 await page.getByRole('checkbox',{name:'Custom native scrollbar shape',exact:true}).check();
 await sidebar.locator('summary').filter({hasText:/^Scrollbar hover colour$/}).click();
 const hover=await choosePaletteRole(page,kind+' scrollbar hover','surface.raised');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();
 const saved=await page.locator('.surfaces-main').getAttribute('data-ds-surfaces'),recipe=JSON.parse(saved!).scrollbars[kind];
 expect(recipe).toMatchObject({thumb:'surface.raised',thumbSteps,track:'surface.raised',trackSteps:0,appearance:{hover:'surface.raised',hoverSteps:0}});
 await page.getByText('Design and inspection',{exact:true}).click();
 const evidence=[];
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  for(const shaped of [true,false]){
   await page.getByRole('checkbox',{name:'Custom native scrollbar shape',exact:true}).setChecked(shaped);
   const values=await area.evaluate((n,kind)=>{
    const view=n.ownerDocument.defaultView!,s=view.getComputedStyle(n),prefix='--ds-scrollbar-'+kind+'-',get=(part:string)=>s.getPropertyValue(prefix+part).trim();
    const probe=n.ownerDocument.createElement('i');n.append(probe);
    const rgb=(hex:string)=>{probe.style.color=hex;return view.getComputedStyle(probe).color;};
    const result={thumb:get('thumb'),hover:get('hover'),track:get('track'),scheme:s.colorScheme,source:s.getPropertyValue('--ds-colour-surface-raised').trim(),actual:s.scrollbarColor,pseudoThumb:view.getComputedStyle(n,'::-webkit-scrollbar-thumb').backgroundColor,pseudoTrack:view.getComputedStyle(n,'::-webkit-scrollbar-track').backgroundColor,thumbRgb:rgb(get('thumb')),trackRgb:rgb(get('track'))};probe.remove();return result;
   },kind);
   expect(values.track).toBe(values.source);
   expect(contrastRatio(values.thumb,values.track)).toBeGreaterThanOrEqual(3);
   expect(contrastRatio(values.hover,values.track)).toBeGreaterThanOrEqual(3);
   expect(values.thumb).toBe(resolveContrastTone(values.source,thumbSteps,[values.track],3).effective.hex);
   if(shaped){expect(values.actual).toBe('auto');expect(values.pseudoThumb).toBe(values.thumbRgb);expect(values.pseudoTrack).toBe(values.trackRgb);}
   else expect(values.actual).toBe(values.thumbRgb+' '+values.trackRgb);
   await expect(thumb.locator('[data-contrast-ratio]')).toHaveAttribute('data-contrast-ratio',String(contrastRatio(values.thumb,values.track)));
   expect(await page.locator('.surfaces-main').getAttribute('data-ds-surfaces')).toBe(saved);
   evidence.push({theme,shaped,...values});
   if(theme==='dark'&&shaped){await area.screenshot({path:info.outputPath('contrast-'+kind+'-dark-scrollbar.png')});}
  }
  await page.getByRole('button',{name:'Reset draft',exact:true}).click();
  const hoverDisclosure=sidebar.locator('summary').filter({hasText:/^Scrollbar hover colour$/});
  if(!await hoverDisclosure.evaluate(node=>node.parentElement?.hasAttribute('open')??false))await hoverDisclosure.click();
  const source=await area.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-surface-raised').trim());
  for(const [picker,part,request] of [[thumb,'thumb',thumbSteps],[hover,'hover',0]] as const){
   const report=resolveContrastTone(source,request,[source],3);
   await expect(picker.locator('.palette-tone-preview code')).toHaveText(report.effective.hex);
   if(report.adjusted)await expect(picker.locator('.palette-tone-contrast')).toContainText('Your saved role and steps are unchanged');
   for(const [direction,label] of [['darker','Darken'],['lighter','Lighten']] as const){
    const button=picker.getByRole('button',{name:label+' '+kind+' scrollbar '+part+' by one step',exact:true}),next=report[direction];
    if(!next){await expect(button).toBeDisabled();continue;}
    await expect(button).toBeEnabled();await button.click();
    const actual=()=>area.evaluate((n,key)=>getComputedStyle(n).getPropertyValue(key).trim(),'--ds-scrollbar-'+kind+'-'+part);
    await expect.poll(actual).toBe(next.hex);expect(await actual()).not.toBe(report.effective.hex);
    expect(contrastRatio(next.hex,source)).toBeGreaterThanOrEqual(3);
    await expect(picker.locator('.palette-tone-preview code')).toHaveText(next.hex);
    const updated=resolveContrastTone(source,next.steps,[source],3);
    for(const [key,name] of [['darker','Darken'],['lighter','Lighten']] as const){const control=picker.getByRole('button',{name:name+' '+kind+' scrollbar '+part+' by one step',exact:true});if(updated[key])await expect(control).toBeEnabled();else await expect(control).toBeDisabled();}
    expect(await page.locator('.surfaces-main').getAttribute('data-ds-surfaces')).toBe(saved);
    await page.getByRole('button',{name:'Reset draft',exact:true}).click();
    await expect(picker.locator('.palette-tone-preview code')).toHaveText(report.effective.hex);
   }
  }
  const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  await info.attach('scrollbar-contrast-'+kind+'-'+theme+'-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});
  expect(scan.violations).toEqual([]);
  if(scan.incomplete.length)info.annotations.push({type:'accessibility-needs-review',description:theme+': '+scan.incomplete.map(r=>r.id+':'+r.nodes.length).join(',')});
 }
 await expect(thumb.locator('.palette-tone-contrast > span').first()).toHaveAttribute('dir','ltr');
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');
 await page.setViewportSize({width:320,height:800});
 await area.focus();await page.keyboard.press('PageDown');await expect.poll(()=>area.evaluate(n=>n.scrollTop)).toBeGreaterThan(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await thumb.scrollIntoViewIfNeeded();await page.screenshot({path:info.outputPath('contrast-'+kind+'-rtl.png')});
 await page.emulateMedia({forcedColors:'active'});await expect(area).toHaveCSS('scrollbar-color','auto');await expect(area).toHaveCSS('scrollbar-width','auto');
 await page.emulateMedia({forcedColors:'none'});await page.setViewportSize({width:1440,height:1000});
 await page.reload();await expect(area).toBeVisible();
 const restored=JSON.parse((await page.locator('.surfaces-main').getAttribute('data-ds-surfaces'))!);expect(restored.scrollbars[kind]).toEqual(recipe);
 await writeFile(info.outputPath('contrast-'+kind+'.json'),JSON.stringify(evidence,null,2));
});
test('page background editor previews and saves shared treatments across themes and designs',async({page},info)=>{
 await page.goto('/surfaces?section=background');await expect(page.getByRole('heading',{name:'Page background',level:1,exact:true})).toBeVisible();const specimen=page.locator('.surface-background-demo'),kind=page.getByRole('combobox',{name:'Background treatment',exact:true});await expect(specimen).toHaveAttribute('data-background-kind','solid');await expect(specimen).toHaveCSS('background-image','none');
 await kind.selectOption('gradient');await page.getByRole('slider',{name:'Decoration strength',exact:true}).fill('24');await page.getByRole('slider',{name:'Gradient angle',exact:true}).fill('210');await expect(specimen).toHaveCSS('background-image',/linear-gradient\(210deg/);expect(JSON.parse((await page.getByRole('main').getAttribute('data-ds-surfaces'))!).pageBackground).toBeUndefined();
 await page.getByRole('button',{name:'Save to design',exact:true}).click();await page.getByRole('slider',{name:'Decoration strength',exact:true}).fill('3');await page.getByRole('button',{name:'Reset draft',exact:true}).click();await expect(page.getByRole('slider',{name:'Decoration strength',exact:true})).toHaveValue('24');
 await page.getByText('Design and inspection',{exact:true}).click();for(const theme of ['light','dark','desert']){await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);const paint=await specimen.evaluate(n=>{const doc=n.ownerDocument,view=doc.defaultView!,probe=doc.createElement('span');probe.style.backgroundColor='var(--ds-colour-surface-page)';n.append(probe);const result={actual:view.getComputedStyle(n).backgroundColor,expected:view.getComputedStyle(probe).backgroundColor,opacity:view.getComputedStyle(n.querySelector('.surface-card-demo')!).opacity};probe.remove();return result;});expect(paint.actual).toBe(paint.expected);expect(paint.opacity).toBe('1');
  const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();await info.attach('background-'+theme+'-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);expect(scan.incomplete).toEqual([]);
 }
 await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption('light');await page.screenshot({path:info.outputPath('page-background-gradient.png')});
 await kind.selectOption('pattern');await page.getByRole('slider',{name:'Decoration strength',exact:true}).fill('18');await page.getByRole('slider',{name:'Pattern tile size',exact:true}).fill('48');for(const pattern of ['dots','grid','diagonal']){await page.getByRole('combobox',{name:'Pattern style',exact:true}).selectOption(pattern);await expect(specimen).not.toHaveCSS('background-image','none');await expect(specimen).toHaveCSS('background-size',pattern==='grid'?'48px 48px, 48px 48px':'48px 48px');}await page.screenshot({path:info.outputPath('page-background-pattern.png')});
 await page.getByRole('button',{name:'Adjust this background',exact:true}).click();await expect(page.locator('#surface-properties-title')).toBeFocused();await page.getByRole('button',{name:'Try another theme',exact:true}).click();await expect(page.getByRole('combobox',{name:'Theme',exact:true})).toHaveValue('dark');
 await page.reload();await expect(kind).toHaveValue('gradient');await expect(page.getByRole('slider',{name:'Decoration strength',exact:true})).toHaveValue('24');await expect(page.getByRole('slider',{name:'Gradient angle',exact:true})).toHaveValue('210');await page.getByText('Design and inspection',{exact:true}).click();await page.getByRole('combobox',{name:'Design system',exact:true}).selectOption('design-two');await expect(kind).toHaveValue('solid');await page.getByRole('combobox',{name:'Design system',exact:true}).selectOption('design-one');await expect(kind).toHaveValue('gradient');
});
test('page background supports real viewport inspection and narrow RTL text growth',async({page},info)=>{
 await page.goto('/surfaces?section=background');await page.getByRole('combobox',{name:'Background treatment',exact:true}).selectOption('pattern');await page.getByRole('combobox',{name:'Pattern style',exact:true}).selectOption('grid');await page.getByText('Design and inspection',{exact:true}).click();await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');await page.getByText('Viewport',{exact:true}).click();await page.getByRole('combobox',{name:'Viewport preset',exact:true}).selectOption('480x720');
 const frame=page.frameLocator('iframe[title="Layout viewport preview"]');await expect(frame.locator('.surface-background-demo')).toHaveAttribute('data-background-kind','pattern');expect(await frame.locator('html').evaluate(n=>n.ownerDocument.defaultView!.innerWidth)).toBe(480);await expect(frame.locator('.surface-background-reading')).toHaveCSS('background-image','none');
 await page.getByLabel('Use exact viewport',{exact:true}).uncheck();await page.setViewportSize({width:320,height:900});const heading=page.getByRole('heading',{name:'A quieter place to begin.',exact:true}),before=await heading.evaluate(n=>parseFloat(getComputedStyle(n).fontSize));await page.addStyleTag({content:'html{font-size:200%}.surfaces-workbench{line-height:1.5;letter-spacing:.12em;word-spacing:.16em}.surfaces-workbench p{margin-block-end:2em}'});await expect.poll(()=>heading.evaluate(n=>parseFloat(getComputedStyle(n).fontSize))).toBeCloseTo(before*2,0);
 for(const kind of ['solid','gradient','pattern']){await page.getByRole('combobox',{name:'Background treatment',exact:true}).selectOption(kind);expect(await page.locator('.surfaces-main').evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);expect(await page.locator('.surface-background-demo').evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);await expect(page.getByRole('button',{name:'Adjust this background',exact:true})).toBeVisible();}
 await page.screenshot({path:info.outputPath('page-background-narrow-rtl.png'),fullPage:true});await page.getByRole('button',{name:'Adjust this background',exact:true}).focus();await expect(page.getByRole('button',{name:'Adjust this background',exact:true})).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('#surface-properties-title')).toBeFocused();
});
test('CSS reference models cover each section and reuse the emitted spacing contract',()=>{
 for(const [section] of surfaceSections){const model=buildSurfaceReference({section,surfaces:defaultSurfacesPolicy,spacing:defaultLayoutPrimitivesPolicy,shadow:defaultShadowPolicy,dividerVariant:'surface',dividerWeight:'subtle',labelled:false});expect(model.rows.length).toBeGreaterThan(0);expect(new Set(model.rows.map(r=>r.setting)).size).toBe(model.rows.length);expect(model.rows.every(r=>r.allowed&&r.css&&r.current&&r.use)).toBe(true);expect(model.example).toBeTruthy();for(const token of model.tokens)expect(token.rem).toBe(layoutPrimitivesVariables(defaultLayoutPrimitivesPolicy)[token.token]);}
 expect(()=>validateLayoutPrimitives({...defaultLayoutPrimitivesPolicy,spaceUnit:.124})).toThrow();expect(()=>validateLayoutPrimitives({...defaultLayoutPrimitivesPolicy,spaceUnit:.501})).toThrow();expect(()=>validateSurfaces({...defaultSurfacesPolicy,radius:2.01})).toThrow();
 const updated=buildSurfaceReference({section:'spacing',surfaces:defaultSurfacesPolicy,spacing:{...defaultLayoutPrimitivesPolicy,spaceUnit:.375,scaling:1.1},shadow:defaultShadowPolicy,dividerVariant:'surface',dividerWeight:'subtle',labelled:false});expect(updated.tokens[5]!.rem).toBe('2.475rem');
});
test('CSS reference beneath every surface demo shows live values and actual spacing steps',async({page},info)=>{
 await page.goto('/surfaces?section=spacing');const guide=page.locator('.surface-reference'),token=guide.locator('[data-reference-step="5"] [data-reference-token-px]');await expect(guide).toHaveAttribute('data-reference-section','spacing');await expect(token).toHaveText('24px');await expect(guide).toContainText('0.125–0.5 rem');
 await page.getByRole('slider',{name:'Spacing unit',exact:true}).fill('0.375');await page.getByRole('slider',{name:'Spacing scaling',exact:true}).fill('1.1');await expect.poll(async()=>parseFloat((await token.textContent())!)).toBeCloseTo(39.6,1);await expect(guide.locator('[data-reference-setting="layoutPrimitives.spaceUnit"]')).toContainText('0.375rem');expect(JSON.parse((await page.getByRole('main').getAttribute('data-ds-layout-primitives'))!).spaceUnit).toBe(.25);await page.getByRole('button',{name:'Reset draft',exact:true}).click();await expect(token).toHaveText('24px');
 await guide.scrollIntoViewIfNeeded();await page.screenshot({path:info.outputPath('spacing-reference.png')});
 for(const [id,label] of surfaceSections){await section(page,label);await expect(guide).toHaveAttribute('data-reference-section',id);await expect(guide.getByRole('heading',{level:2})).toHaveText('CSS reference — '+label);await expect(guide.locator('.surface-reference-settings>li').first()).toBeVisible();await expect(page.getByText('What changes and where',{exact:true})).toHaveCount(0);}
 await section(page,'Border');const width=guide.locator('[data-reference-setting="surfaces.border.width"]');await expect(width.getByRole('heading',{level:3})).toHaveText('Border width');await expect(width.locator('[data-reference-current]')).toBeVisible();await expect(width.locator('[data-reference-rendered]')).not.toBeVisible();await expect(guide.locator('.surface-reference-example')).not.toHaveAttribute('open','');await page.getByRole('slider',{name:'Border width',exact:true}).fill('3');await expect(width.locator('[data-reference-current]')).toHaveText('3px');await width.getByText('Technical details',{exact:true}).focus();await page.keyboard.press('Enter');await expect(width.locator('[data-reference-rendered]')).toBeVisible();await expect(width.locator('[data-reference-rendered]')).toHaveText('3px');await page.keyboard.press('Enter');await guide.getByRole('heading',{level:2}).evaluate(n=>n.scrollIntoView({block:'start'}));await page.screenshot({path:info.outputPath('border-reference-readable.png')});
 await section(page,'Divider');await page.getByRole('slider',{name:'Space before divider',exact:true}).fill('7');await expect(guide.locator('[data-reference-setting="surfaces.divider.spacing.surface.before / after"] [data-reference-rendered]')).toHaveText('48px before; 32px after');
});
test('CSS reference samples the real iframe and remains readable across themes RTL and narrow widths',async({page},info)=>{
 await page.goto('/surfaces?section=spacing');await page.getByText('Design and inspection',{exact:true}).click();await page.getByText('Viewport',{exact:true}).click();await page.getByRole('combobox',{name:'Viewport preset',exact:true}).selectOption('480x720');const guide=page.locator('.surface-reference'),frame=page.frameLocator('iframe[title="Layout viewport preview"]');await expect(guide.getByTestId('reference-viewport')).toHaveText('480 × 720 CSS px');await expect(frame.locator('.surface-reference')).toHaveCount(0);
 await frame.locator('html').evaluate(n=>n.style.fontSize='20px');await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption('dark');await expect(guide.locator('[data-reference-step="5"] [data-reference-token-px]')).toHaveText('30px');await expect(page.locator('html')).toHaveCSS('font-size','16px');
 await page.getByLabel('Use exact viewport',{exact:true}).uncheck();await expect(guide.locator('[data-reference-step="5"] [data-reference-token-px]')).toHaveText('24px');
 for(const theme of ['light','dark','desert']){await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);await guide.scrollIntoViewIfNeeded();const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();await writeFile(info.outputPath('reference-'+theme+'-axe.json'),JSON.stringify(scan));expect(scan.violations).toEqual([]);if(scan.incomplete.length)info.annotations.push({type:'accessibility-needs-review',description:theme+': '+scan.incomplete.map(r=>r.id+':'+r.nodes.length).join(',')});}
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');await page.getByRole('button',{name:'Hide settings',exact:true}).click();await page.setViewportSize({width:320,height:800});await guide.scrollIntoViewIfNeeded();expect(await guide.evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);await page.screenshot({path:info.outputPath('reference-narrow-rtl.png')});
});
test('divider classes own spacing, container reach and compact menu separation',async({page},info)=>{
 test.setTimeout(90000);await page.goto('/surfaces?section=divider');await expect(card(page)).toBeVisible();
 const separator=card(page).getByRole('separator'),kind=page.getByRole('combobox',{name:'Divider class',exact:true});
 const gaps=async()=>separator.evaluate(n=>({before:n.getBoundingClientRect().top-n.previousElementSibling!.getBoundingClientRect().bottom,after:n.nextElementSibling!.getBoundingClientRect().top-n.getBoundingClientRect().bottom}));
 await expect(separator).toHaveClass(/surface-divider/);expect(await gaps()).toEqual({before:32,after:32});
 await page.getByRole('slider',{name:'Space before divider',exact:true}).fill('7');await page.getByRole('slider',{name:'Space after divider',exact:true}).fill('0');expect(await gaps()).toEqual({before:48,after:0});
 await page.getByRole('slider',{name:'Space after divider',exact:true}).fill('5');
 await page.getByLabel('Include label',{exact:true}).check();await expect(separator).toHaveAccessibleName('What comes next');
 const reachesEdges=async()=>{const g=await separator.evaluate(n=>{const owner=n.closest('.ds-surface')!,outer=owner.getBoundingClientRect(),line=n.getBoundingClientRect(),css=getComputedStyle(owner);return {start:line.left-outer.left-parseFloat(css.borderLeftWidth),end:outer.right-line.right-parseFloat(css.borderRightWidth)};});expect(g.start).toBeCloseTo(0,2);expect(g.end).toBeCloseTo(0,2);};
 await kind.selectOption('container');await expect(separator).toHaveClass(/container-divider/);await expect(page.getByLabel('Include label',{exact:true})).toHaveCount(0);await reachesEdges();expect(await gaps()).toEqual({before:16,after:16});
 await page.getByRole('slider',{name:'Space after divider',exact:true}).fill('2');expect(await gaps()).toEqual({before:16,after:8});
 await kind.selectOption('menu');const menu=page.getByRole('navigation',{name:'Example menu',exact:true}),menuLine=menu.getByRole('separator');await expect(menuLine).toHaveClass(/menu-divider/);const menuGaps=await menuLine.evaluate(n=>({before:n.getBoundingClientRect().top-n.previousElementSibling!.getBoundingClientRect().bottom,after:n.nextElementSibling!.getBoundingClientRect().top-n.getBoundingClientRect().bottom}));expect(menuGaps).toEqual({before:8,after:8});
 await page.getByRole('slider',{name:'Space before divider',exact:true}).fill('1');await page.getByRole('combobox',{name:'Divider depth',exact:true}).selectOption('raised');const shadow=await separator.evaluate(n=>getComputedStyle(n).boxShadow);await page.getByRole('slider',{name:'Divider depth strength',exact:true}).fill('1.5');expect(await separator.evaluate(n=>getComputedStyle(n).boxShadow)).not.toBe(shadow);await page.screenshot({path:info.outputPath('menu-raised.png'),fullPage:true});
 await kind.selectOption('container');await page.getByRole('combobox',{name:'Divider depth',exact:true}).selectOption('inset');await expect(separator).toHaveCSS('height','1px');expect(await separator.evaluate(n=>getComputedStyle(n).boxShadow)).not.toContain('inset');await reachesEdges();await page.screenshot({path:info.outputPath('container-bevel.png'),fullPage:true});
 await page.getByRole('button',{name:'Save to design',exact:true}).click();const saved=JSON.parse((await page.getByRole('main').getAttribute('data-ds-surfaces'))!);expect(saved.divider.spacing).toEqual({surface:{before:7,after:5},container:{before:4,after:2},menu:{before:1,after:2}});expect(saved.divider.depth).toBe(1.5);
 await page.reload();await expect(card(page)).toBeVisible();await expect(page.getByRole('slider',{name:'Space before divider',exact:true})).toHaveValue('7');expect(await gaps()).toEqual({before:48,after:24});await kind.selectOption('container');await reachesEdges();
 await page.getByText('Design and inspection',{exact:true}).click();await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');await page.setViewportSize({width:480,height:720});await reachesEdges();expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});
test('divider weights, labels and shared lighting effects remain editable and portable',async({page},info)=>{
 test.setTimeout(90000);
 await page.goto('/surfaces?section=divider');await expect(page.getByRole('heading',{name:'Spacing & surfaces',level:1})).toBeVisible();
 const separator=card(page).getByRole('separator');
 await expect(separator).toHaveAttribute('data-divider-weight','subtle');await expect(separator).toHaveCSS('border-top-width','1px');
 await page.getByRole('combobox',{name:'Divider weight',exact:true}).selectOption('strong');await expect(separator).toHaveCSS('border-top-width','2px');
 await page.getByRole('slider',{name:'Divider width',exact:true}).fill('3');
 await page.getByRole('combobox',{name:'Divider depth',exact:true}).selectOption('raised');await expect(separator).not.toHaveCSS('box-shadow','none');
 await page.getByLabel('Include label',{exact:true}).check();await page.getByRole('textbox',{name:'Divider label',exact:true}).fill('Useful details');
 await expect(separator).toHaveAccessibleName('Useful details');await expect(separator.locator('.ds-divider-line')).toHaveCount(2);
 await page.getByRole('combobox',{name:'Divider depth',exact:true}).selectOption('inset');const lines=separator.locator('.ds-divider-line');await expect(lines.first()).toHaveAttribute('data-divider-effect','inset');await expect(lines.first()).toHaveCSS('border-top-width','3px');await expect(lines.first()).toHaveCSS('height','3px');expect(await lines.first().evaluate(n=>getComputedStyle(n).boxShadow)).not.toContain('inset');
 await page.getByRole('combobox',{name:'Divider colour source',exact:true}).selectOption('surface-shade');await page.getByRole('combobox',{name:'Surface shade',exact:true}).selectOption('deep');
 await page.getByRole('button',{name:'Save to design',exact:true}).click();const saved=JSON.parse((await page.getByRole('main').getAttribute('data-ds-surfaces'))!);expect(saved.divider.strong.width).toBe(3);expect(saved.divider.effect).toBe('inset');expect(saved.divider.width).toBe(1);
 await page.getByText('Design and inspection',{exact:true}).click();
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);
  const linePaint=await lines.first().evaluate(n=>{const source=getComputedStyle(n.closest('.ds-surface')!).backgroundColor,probe=document.createElement('span');probe.style.borderTopColor=`color-mix(in oklab,${source} 45%,black)`;n.append(probe);const expected=getComputedStyle(probe).borderTopColor;probe.remove();return {actual:getComputedStyle(n).borderTopColor,expected};});expect(linePaint.actual).toBe(linePaint.expected);
  const paint=await page.locator('.surfaces-header,.surfaces-sidebar,nav[aria-label="Surface foundations"]').evaluateAll(nodes=>nodes.map(n=>{const probe=document.createElement('span');probe.style.background='var(--ds-colour-surface-raised)';n.append(probe);const expected=getComputedStyle(probe).backgroundColor;probe.remove();return {actual:getComputedStyle(n).backgroundColor,expected};}));expect(paint).toHaveLength(3);for(const p of paint)expect(p.actual).toBe(p.expected);
  const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();await mkdir(dirname(info.outputPath('divider-'+theme+'-axe.json')),{recursive:true});await writeFile(info.outputPath('divider-'+theme+'-axe.json'),JSON.stringify(scan));expect(scan.violations).toEqual([]);
 }
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');await page.setViewportSize({width:480,height:720});await page.getByRole('textbox',{name:'Divider label',exact:true}).fill('A very long label that must wrap naturally without pushing either separator outside the card');expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);await expect(separator).toBeVisible();await page.screenshot({path:info.outputPath('divider-inset-rtl.png'),fullPage:true});
 await page.reload();await expect(card(page).getByRole('separator')).toHaveAttribute('data-divider-effect','inset');await page.getByRole('combobox',{name:'Divider weight',exact:true}).selectOption('strong');await expect(card(page).getByRole('separator')).toHaveCSS('border-top-width','3px');
});
test('nested corners derive the outer radius from the actual spacing and border',async({page},info)=>{
 await page.goto('/surfaces?section=radius');const outer=page.locator('.surface-nesting-outer'),inner=page.locator('.surface-nesting-inner');await expect(outer).toBeVisible();
 await expect(outer).toHaveCSS('border-radius','12px');await page.getByLabel('Use nested radius rule',{exact:true}).check();
 const geometry=async()=>outer.evaluate(n=>{const css=getComputedStyle(n),child=getComputedStyle(n.querySelector('.surface-nesting-inner')!);return {outer:parseFloat(css.borderTopLeftRadius),inner:parseFloat(child.borderTopLeftRadius),gap:parseFloat(css.paddingTop)+parseFloat(css.borderTopWidth)};});
 const matches=async()=>{const g=await geometry();expect(g.outer).toBeCloseTo(g.inner+g.gap,3);};await matches();
 await section(page,'Content card');await page.getByRole('combobox',{name:'Card padding source',exact:true}).selectOption('step');await page.getByRole('slider',{name:'Card padding',exact:true}).fill('3');await section(page,'Border');await page.getByRole('slider',{name:'Border width',exact:true}).fill('3');await section(page,'Radius');await matches();
 await page.getByRole('slider',{name:'Surface corner radius',exact:true}).fill('1.25');await expect(inner).toHaveCSS('border-radius','20px');await matches();
 await section(page,'Spacing & scaling');await page.getByRole('slider',{name:'Spacing unit',exact:true}).fill('0.375');await page.getByRole('button',{name:'Save to design',exact:true}).click();await section(page,'Radius');await matches();
 await page.getByRole('button',{name:'Save to design',exact:true}).click();await page.getByRole('button',{name:'Design presets',exact:true}).click();const dialog=page.getByRole('dialog',{name:'Design presets',exact:true});await dialog.getByLabel('Preset name',{exact:true}).fill('Nested corners');const pending=page.waitForEvent('download');await dialog.getByRole('button',{name:'Export ZIP',exact:true}).click();const download=await pending,bundle=await readDesignBundle(new Uint8Array(await readFile((await download.path())!)));expect(bundle.settings.surfaces?.nestedRadius).toBe(true);expect(bundle.settings.surfaces?.radius).toBe(1.25);await dialog.getByRole('button',{name:'Close design presets',exact:true}).click();
 await page.reload();await expect(page.getByLabel('Use nested radius rule',{exact:true})).toBeChecked();await matches();
 await page.getByText('Design and inspection',{exact:true}).click();await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');await page.setViewportSize({width:480,height:720});await matches();expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);await page.screenshot({path:info.outputPath('nested-radii-rtl.png'),fullPage:true});
 await page.getByRole('slider',{name:'Surface corner radius',exact:true}).fill('0');await matches();
 await page.getByLabel('Use nested radius rule',{exact:true}).uncheck();await expect(outer).toHaveCSS('border-radius','0px');await page.getByRole('button',{name:'Reset draft',exact:true}).click();await expect(inner).toHaveCSS('border-radius','20px');await matches();
});
test('shared surface props update the card and menu using real palette colours',async({page},info)=>{
 await page.goto('/surfaces');await expect(page.getByRole('heading',{name:'Spacing & surfaces',level:1})).toBeVisible();
 await expect(card(page)).toHaveCSS('padding-top','24px');
 expect(await card(page).locator('>.ds-surface-content>.ds-type').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).marginBlockEnd==='0px'))).toBe(true);
 await section(page,'Radius');await page.getByRole('slider',{name:'Surface corner radius',exact:true}).fill('1.25');
 await expect(card(page)).toHaveCSS('border-radius','20px');await expect(page.getByRole('navigation',{name:'Surface foundations'})).toHaveCSS('border-radius','20px');
 await section(page,'Border');await page.getByRole('slider',{name:'Border width',exact:true}).fill('3');await page.getByRole('combobox',{name:'Line style',exact:true}).selectOption('dashed');
 await expect(card(page)).toHaveCSS('border-top-width','3px');await expect(card(page)).toHaveCSS('border-top-style','dashed');
 await page.getByText('Palette colour',{exact:true}).click();await choosePaletteRole(page,'border','accent.background');
 const paint=await card(page).evaluate(n=>{const css=getComputedStyle(n),probe=document.createElement('span');probe.style.color='var(--ds-colour-accent-background)';n.append(probe);const expected=getComputedStyle(probe).color;probe.remove();return {actual:css.borderTopColor,expected};});expect(paint.actual).toBe(paint.expected);
 await section(page,'Divider');await page.getByRole('slider',{name:'Divider width',exact:true}).fill('2');await page.getByRole('combobox',{name:'Line style',exact:true}).selectOption('dotted');await expect(card(page).getByRole('separator')).toHaveCSS('border-top-width','2px');await expect(card(page).getByRole('separator')).toHaveCSS('border-top-style','dotted');
 await section(page,'Content card');await page.getByRole('combobox',{name:'Card padding source',exact:true}).selectOption('step');await page.getByRole('slider',{name:'Card padding',exact:true}).fill('7');await page.getByRole('combobox',{name:'Card content gap source',exact:true}).selectOption('step');await page.getByRole('slider',{name:'Card content gap',exact:true}).fill('5');await expect(card(page)).toHaveCSS('padding-top','48px');await expect(card(page).locator('>.ds-surface-content')).toHaveCSS('gap','24px');
 await choosePaletteRole(page,'Object surface','accent.background');await expect.poll(()=>card(page).evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-surface-paint').trim())).toMatch(/^#/);
 await page.getByText('Design and inspection',{exact:true}).click();await page.getByLabel('Show layout boxes',{exact:true}).check();await expect(page.locator('.surface-receiver')).toHaveAttribute('data-show-boxes','true');await page.screenshot({path:info.outputPath('surface-editor.png'),fullPage:true});
 await page.getByRole('button',{name:'Hide settings',exact:true}).click();await expect(page.getByRole('navigation',{name:'Surface foundations'})).toHaveCount(0);await page.getByRole('button',{name:'Edit content card',exact:true}).click();await expect(page.getByRole('navigation',{name:'Surface foundations'})).toBeVisible();await expect(page.locator('#surface-properties-title')).toBeFocused();
});
test('surface and spacing saves isolate drafts, designs, navigation and portable import',async({page,context})=>{
 test.setTimeout(90000);await page.goto('/surfaces?section=radius');
 await page.getByRole('slider',{name:'Surface corner radius',exact:true}).fill('1.25');await page.getByRole('button',{name:'Save to design',exact:true}).click();await expect(page.getByRole('status').filter({hasText:'Saved surface settings'})).toBeVisible();
 await page.getByRole('slider',{name:'Surface corner radius',exact:true}).fill('1.75');await section(page,'Spacing & scaling');await page.getByRole('slider',{name:'Spacing unit',exact:true}).fill('0.375');await page.getByRole('button',{name:'Save to design',exact:true}).click();await page.getByRole('slider',{name:'Spacing unit',exact:true}).fill('0.5');
 await page.getByRole('button',{name:'Design presets',exact:true}).click();const dialog=page.getByRole('dialog',{name:'Design presets',exact:true});await dialog.getByLabel('Preset name',{exact:true}).fill('Surface proof');const pending=page.waitForEvent('download');await dialog.getByRole('button',{name:'Export ZIP',exact:true}).click();
 const download=await pending,path=(await download.path())!;const bundle=await readDesignBundle(new Uint8Array(await readFile(path)));expect(bundle.settings.surfaces?.radius).toBe(1.25);expect(bundle.settings.layoutPrimitives?.spaceUnit).toBe(.375);
 await dialog.getByRole('button',{name:'Close design presets',exact:true}).click();await page.getByRole('link',{name:'Forms',exact:true}).click();await expect(page.locator('.controls-card')).toHaveCSS('border-radius','20px');await expect(page.locator('.controls-card')).toHaveCSS('padding-top','36px');
 await page.getByRole('textbox',{name:'Text',exact:true}).fill('Same component');await expect(page.getByRole('textbox',{name:'Text',exact:true})).toHaveValue('Same component');
 await page.goto('/surfaces?section=radius');await expect(page.getByRole('slider',{name:'Surface corner radius',exact:true})).toHaveValue('1.25');await page.getByText('Design and inspection',{exact:true}).click();await page.getByRole('combobox',{name:'Design system',exact:true}).selectOption('design-two');await expect(page.getByRole('slider',{name:'Surface corner radius',exact:true})).toHaveValue('0.75');await page.getByRole('combobox',{name:'Design system',exact:true}).selectOption('design-one');await expect(page.getByRole('slider',{name:'Surface corner radius',exact:true})).toHaveValue('1.25');
 const fresh=await context.newPage();await fresh.goto('/surfaces');await fresh.getByRole('button',{name:'Design presets',exact:true}).click();const importer=fresh.getByRole('dialog',{name:'Design presets',exact:true});await importer.getByLabel('Design ZIP',{exact:true}).setInputFiles(path);await importer.getByRole('button',{name:'Apply imported preset',exact:true}).click();await importer.getByRole('button',{name:'Close design presets',exact:true}).click();await expect(card(fresh)).toHaveCSS('border-radius','20px');await expect(card(fresh)).toHaveCSS('padding-top','36px');await fresh.close();
});
test('failed surface saves preserve the previous baseline',async({page})=>{
 await page.goto('/surfaces?section=radius');await page.getByRole('slider',{name:'Surface corner radius',exact:true}).fill('1');await page.getByRole('button',{name:'Save to design',exact:true}).click();await page.evaluate(()=>{Storage.prototype.setItem=function(){throw new DOMException('Quota','QuotaExceededError');};});await page.getByRole('slider',{name:'Surface corner radius',exact:true}).fill('1.5');await page.getByRole('button',{name:'Save to design',exact:true}).click();await expect(page.getByRole('status').filter({hasText:'Save failed'})).toBeVisible();expect(JSON.parse((await page.getByRole('main').getAttribute('data-ds-surfaces'))!).radius).toBe(1);await page.getByRole('button',{name:'Reset draft',exact:true}).click();await expect(card(page)).toHaveCSS('border-radius','16px');
});
test('surface themes, RTL, keyboard and narrow text growth remain usable',async({page},info)=>{
 test.setTimeout(90000);await page.goto('/surfaces');await expect(page.getByRole('heading',{name:'Spacing & surfaces',level:1})).toBeVisible();await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to surface specimen'})).toBeFocused();await page.keyboard.press('Enter');await expect(page.getByRole('main')).toBeFocused();await page.getByText('Design and inspection',{exact:true}).click();const scans=[];
 for(const theme of ['light','dark','desert']){
  await page.getByRole('combobox',{name:'Theme',exact:true}).selectOption(theme);const paint=await card(page).evaluate(n=>{const css=getComputedStyle(n),probe=document.createElement('span');probe.style.backgroundColor='var(--ds-colour-surface-raised)';n.append(probe);const expected=getComputedStyle(probe).backgroundColor;probe.remove();return {actual:css.backgroundColor,expected};});expect(paint.actual).toBe(paint.expected);
  const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();const report=info.outputPath('surfaces-'+theme+'-axe.json');await mkdir(dirname(report),{recursive:true});await writeFile(report,JSON.stringify(scan));scans.push({theme,incomplete:scan.incomplete.length});expect(scan.violations).toEqual([]);
 }
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');const positions=await card(page).locator('[data-ds-grid-item]').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().x));expect(positions[0]!).toBeGreaterThan(positions[1]!);await page.getByRole('button',{name:'Hide settings',exact:true}).click();await page.setViewportSize({width:320,height:800});await page.addStyleTag({content:'html{font-size:200%}p{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important;margin-block-end:2em!important}'});expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);await expect(card(page).getByRole('heading',{level:2})).toBeVisible();await page.screenshot({path:info.outputPath('surfaces-narrow-rtl.png'),fullPage:true});await writeFile(info.outputPath('scan-summary.json'),JSON.stringify(scans));
});
