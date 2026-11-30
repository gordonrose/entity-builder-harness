import {openDesign,saveDesign,selectChoice,waitForDesign,readSavedDesign,chooseDesign} from './fixtures/design-authoring';
import {test, expect, type Page} from './fixtures/design-authoring';
import {resolveRuntimeColours, type ColourRole} from '@kanbien/design-system/colour';
import {validateDesignSettings} from '@kanbien/design-system/bundles';
import {defaultFieldPolicy,defaultDropdownPopupWidth,defaultControlSizingPolicy} from '@kanbien/design-system';
import productTemplate from '../../../../products/design-system-catalogue/design/design-one.settings.json' with {type:'json'};
import AxeBuilder from '@axe-core/playwright';
import {contrastRatio} from '@kanbien/design-system/colour';
import {defaultTooltipSurfacePolicy,defaultTooltipPolicy} from '@kanbien/design-system';
async function inspectControls(page:Page){const panel=page.locator('#controls-settings');if(!await panel.isVisible())await page.getByRole('button',{name:'Edit',exact:true}).click();const summary=panel.getByText('Design and inspection',{exact:true});if(!await summary.evaluate(node=>node.parentElement!.hasAttribute('open')))await summary.click();}
test('CSS property tooltips use shared timing and only selections change the preview',async({page})=>{
 const settings=validateDesignSettings({...productTemplate,tooltip:defaultTooltipPolicy,surfaces:{...productTemplate.surfaces,panel:{...productTemplate.surfaces.panel,width:'half'},tooltip:{...defaultTooltipSurfacePolicy,maxHeight:4,maxWidth:18}}});
 let writes=0;const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/authoring/**',async route=>{
  if(route.request().method()!=='GET'){writes++;await route.abort();return;}
  const path=new URL(route.request().url()).pathname;
  if(path==='/authoring/design-systems')await route.fulfill({json:[{id:'design-one',label:'Design one'}]});
  else if(path==='/authoring/design-systems/design-one')await route.fulfill({json:{designSystemId:'design-one',revision:1,settings}});
  else await route.fallback();
 });
 await openDesign(page,'/forms?section=textField');
 const choose=async(label:string,value:string)=>{await page.getByRole('combobox',{name:label,exact:true}).or(page.getByRole('button',{name:label,exact:true})).click();await page.getByRole('listbox',{name:label,exact:true}).getByRole('option',{name:value,exact:true}).click();};
 const name=(property:string)=>page.locator('[data-css-declaration="'+property+'"] .ds-tooltip__trigger');
 const first=name('padding-inline'),second=name('--field-density'),tip=page.getByRole('tooltip');
 const working=()=>page.locator('[data-ds-field-policy]').first().getAttribute('data-ds-field-policy');
 const original=await working();
 await first.hover();await page.waitForTimeout(650);await expect(tip).toHaveCount(0);
 await expect(tip).toBeVisible();await expect(tip).toContainText('left and right');
 await expect(first).toHaveAttribute('aria-describedby',await tip.getAttribute('id') as string);
 const body=tip.locator('.ds-tooltip-surface__content');
 await page.screenshot({path:test.info().outputPath('css-tooltip-editor.png')});
 expect(await body.evaluate(node=>node.scrollHeight>node.clientHeight)).toBe(true);
 await tip.hover();await page.waitForTimeout(250);await expect(tip).toBeVisible();
 await second.hover();await expect(tip).toContainText('comfortable or compact',{timeout:1000});await expect(tip).toHaveCount(1);
 const rect=(await tip.boundingBox())!;expect(rect.x).toBeGreaterThanOrEqual(0);expect(rect.y).toBeGreaterThanOrEqual(0);expect(rect.x+rect.width).toBeLessThanOrEqual(page.viewportSize()!.width);expect(rect.y+rect.height).toBeLessThanOrEqual(page.viewportSize()!.height);
 await page.keyboard.press('Escape');await expect(tip).toHaveCount(0);
 await first.focus();await expect(tip).toBeVisible();await expect(first).toBeFocused();
 await page.keyboard.press('End');expect(await body.evaluate(node=>node.scrollTop)).toBeGreaterThan(0);
 await page.keyboard.press('Escape');await expect(tip).toHaveCount(0);await expect(first).toBeFocused();
 await page.getByRole('button',{name:'CSS value for padding-inline',exact:true}).or(page.getByRole('combobox',{name:'CSS value for padding-inline',exact:true})).focus();
 await page.mouse.move(10,10);await page.waitForTimeout(1600);
 await second.hover();await page.waitForTimeout(650);await expect(tip).toHaveCount(0);await expect(tip).toBeVisible();
 await page.keyboard.press('Escape');
 expect(await working()).toBe(original);
 await choose('CSS value for padding-inline','1.5rem');
 await expect(page.locator('#controls-input')).toHaveCSS('padding-inline-start','24px');
 expect(JSON.parse((await working())!).elements.text.paddingInline).toBe('1.5rem');
 await expect(page.getByRole('button',{name:'Apply CSS',exact:true})).toHaveCount(0);
 expect(errors).toEqual([]);expect(writes).toBe(0);
});
test('tooltip authoring timing is retained and consumed by CSS property names',async({page})=>{
 let writes=0,submitted:ReturnType<typeof validateDesignSettings>|undefined;await page.route('**/authoring/**',async route=>{
  if(route.request().method()==='PUT'){submitted=validateDesignSettings(route.request().postDataJSON().settings);await route.fulfill({json:{designSystemId:'design-one',revision:2,settings:submitted}});return;}
  if(route.request().method()!=='GET'){writes++;await route.abort();return;}
  const path=new URL(route.request().url()).pathname;
  if(path==='/authoring/design-systems')await route.fulfill({json:[{id:'design-one',label:'Design one'}]});
  else if(path==='/authoring/design-systems/design-one')await route.fulfill({json:{designSystemId:'design-one',revision:1,settings:productTemplate}});
  else await route.fallback();
 });
 const choose=async(label:string,value:string)=>{await page.getByRole('combobox',{name:label,exact:true}).or(page.getByRole('button',{name:label,exact:true})).click();await page.getByRole('listbox',{name:label,exact:true}).getByRole('option',{name:value,exact:true}).click();};
 await openDesign(page,'/surfaces?section=tooltip');await choose('Tooltip opening delay','Immediate');
 await expect.poll(()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem('kanbien.design-system-working/v1:design-one')!).patch.tooltip.openDelay)).toBe(0);
 await openDesign(page,'/forms?section=textField');
 await page.locator('[data-css-declaration="padding-inline"] .ds-tooltip__trigger').hover();
 await expect(page.getByRole('tooltip')).toBeVisible({timeout:1000});await expect(page.getByRole('tooltip')).toContainText('left and right');
 await page.keyboard.press('Escape');await choose('CSS value for padding-inline','1.5rem');
 await expect(page.locator('#controls-input')).toHaveCSS('padding-inline-start','24px');expect(submitted).toBeUndefined();
 await page.getByRole('button',{name:'Save design system',exact:true}).click();
 await expect.poll(()=>submitted?.tooltip).toEqual({...defaultTooltipPolicy,openDelay:0});
 expect(submitted?.fields?.elements?.text?.paddingInline).toBe('1.5rem');
 await expect(page.getByRole('status',{name:/Saved all changes/})).toBeVisible();
 expect(writes).toBe(0);
});
test('navigation allocation reserves governed interaction space without jitter or false scrollbars',async({page})=>{
 const errors:string[]=[],writes:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/authoring/**',async route=>{
  if(route.request().method()!=='GET'){writes.push(route.request().method());await route.abort();return;}
  const path=new URL(route.request().url()).pathname;
  if(path==='/authoring/design-systems')await route.fulfill({json:[{id:'design-one',label:'Design one'}]});
  else if(path==='/authoring/design-systems/design-one')await route.fulfill({json:{designSystemId:'design-one',revision:42,settings:productTemplate}});
  else await route.fallback();
 });
 await page.goto('/@fs'+new URL('./fixtures/shared-appearance.html',import.meta.url).pathname+'?navigationSizing=1');
 const row=page.getByRole('group',{name:'Sizing secondary navigation',exact:true}),button=page.locator('#nav-publish');
 const metrics=()=>row.evaluate(node=>({width:node.clientWidth,height:node.clientHeight,scrollWidth:node.scrollWidth,scrollHeight:node.scrollHeight}));
 const fits=async()=>{await expect.poll(async()=>{const m=await metrics();return m.scrollWidth-m.width;}).toBeLessThanOrEqual(1);await expect.poll(async()=>{const m=await metrics();return m.scrollHeight-m.height;}).toBe(0);};
 const focusFits=async()=>button.evaluate(node=>{
  const style=getComputedStyle(node),edge=parseFloat(style.outlineWidth)+parseFloat(style.outlineOffset),box=node.getBoundingClientRect(),parent=node.closest('.ds-space-allocation')!,frame=parent.getBoundingClientRect();
  return node.matches(':focus-visible')&&style.outlineStyle==='solid'&&box.left-edge>=frame.left-.5&&box.right+edge<=frame.right+.5&&box.top-edge>=frame.top-.5&&box.bottom+edge<=frame.bottom+.5;
 });
 await fits();
 for(const strong of [false,true]){
  if(strong)await page.getByRole('button',{name:'Strong navigation effects',exact:true}).click();
  for(const direction of ['ltr','rtl']){
   await page.locator('html').evaluate((node,dir)=>{node.dir=dir;},direction);
   await fits();const rest=await metrics();
   await button.hover();await fits();expect(await metrics()).toEqual(rest);
   await page.mouse.down();await fits();expect(await metrics()).toEqual(rest);
   expect(await button.evaluate(node=>getComputedStyle(node).transform)).not.toBe('none');
   await page.mouse.move(1,1);await page.mouse.up();
   await page.locator('#nav-save').focus();await page.keyboard.press('Tab');await expect(button).toBeFocused();
   expect(await focusFits()).toBe(true);await fits();expect(await metrics()).toEqual(rest);
   await page.keyboard.down('Space');await fits();expect(await focusFits()).toBe(true);expect(await metrics()).toEqual(rest);await page.keyboard.up('Space');
   const samples=await row.evaluate(async node=>{
    const values:string[]=[];for(let i=0;i<12;i++){await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));values.push([node.clientWidth,node.scrollWidth,node.clientHeight,node.scrollHeight].join(','));}return values;
   });expect(new Set(samples).size).toBe(1);
  }
  const geometry=await metrics();
  for(const state of ['disabled','loading','rest']){
   await page.getByRole('button',{name:'Next navigation action state',exact:true}).click();
   if(state==='disabled')await expect(button).toBeDisabled();
   if(state==='loading')await expect(button).toHaveAttribute('aria-busy','true');
   if(state==='rest')await expect(button).toBeEnabled();
   await fits();expect(await metrics()).toEqual(geometry);
  }
 }
 await page.locator('html').evaluate(node=>{node.dir='ltr';});
 const vertical=page.getByRole('group',{name:'Vertical allocation',exact:true}),last=vertical.getByRole('button',{name:'Vertical last',exact:true});
 await expect.poll(()=>vertical.evaluate(node=>node.scrollHeight-node.clientHeight)).toBe(0);
 await last.hover();await page.mouse.down();await expect.poll(()=>vertical.evaluate(node=>node.scrollHeight-node.clientHeight)).toBe(0);await page.mouse.move(1,1);await page.mouse.up();
 // Real shortage still scrolls; padding is deducted from the slice budget on both axes.
 await page.setViewportSize({width:500,height:1000});await expect(row).toHaveAttribute('data-allocation-phase','overflow');
 expect(await row.evaluate(node=>node.scrollWidth>node.clientWidth)).toBe(true);
 expect(await row.evaluate(node=>node.scrollHeight-node.clientHeight)).toBe(0);
 await page.locator('#nav-menu').focus();expect(await row.evaluate(node=>node.scrollLeft)).toBe(0);
 await button.focus();expect(await row.evaluate(node=>node.scrollLeft)).toBeGreaterThan(0);
 await page.setViewportSize({width:1800,height:180});await expect(vertical).toHaveAttribute('data-allocation-phase','overflow');
 expect(await vertical.evaluate(node=>node.scrollHeight>node.clientHeight)).toBe(true);
 await vertical.getByRole('button',{name:'Vertical first',exact:true}).focus();expect(await vertical.evaluate(node=>node.scrollTop)).toBe(0);
 await last.focus();expect(await vertical.evaluate(node=>node.scrollTop)).toBeGreaterThan(0);
 await page.setViewportSize({width:1800,height:1000});await fits();
 await openDesign(page,'/forms?section=textField');
 const live=page.getByRole('group',{name:'Design system actions',exact:true}),publish=live.getByRole('button',{name:'Publish',exact:true});
 await expect(publish).toBeEnabled();await publish.hover();await page.mouse.down();
 expect(await live.evaluate(node=>({x:node.scrollWidth-node.clientWidth,y:node.scrollHeight-node.clientHeight}))).toEqual({x:0,y:0});
 await page.screenshot({path:test.info().outputPath('navigation-pressed-clearance.png')});
 await page.mouse.move(1,900);await page.mouse.up();
 const choose=async(label:string,value:string)=>{await page.getByRole('button',{name:label,exact:true}).or(page.getByRole('combobox',{name:label,exact:true})).click();await page.getByRole('listbox',{name:label,exact:true}).getByRole('option',{name:value,exact:true}).click();};
 await choose('Theme','Dark');await choose('CSS value for padding-inline','1.5rem');
 await expect(live.getByRole('status')).toHaveText('Unsaved changes');await expect(publish).toBeDisabled();
 await expect.poll(()=>live.evaluate(node=>({x:node.scrollWidth-node.clientWidth,y:node.scrollHeight-node.clientHeight}))).toEqual({x:0,y:0});
 await page.screenshot({path:test.info().outputPath('navigation-dark-unsaved-clearance.png')});
 expect(errors).toEqual([]);expect(writes).toEqual([]);
});
test('navigation components inherit coordinated sizing and retain overflow and dropdown behavior',async({page})=>{
 const errors:string[]=[],writes:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/authoring/**',route=>{if(route.request().method()!=='GET'){writes.push(route.request().method());return route.abort();}return route.fallback();});
 await page.goto('/@fs'+new URL('./fixtures/shared-appearance.html',import.meta.url).pathname+'?navigationSizing=1');
 const root=await page.locator('html').evaluate(node=>parseFloat(getComputedStyle(node).fontSize));
 const dimension=async(id:string)=>page.locator('#'+id).evaluate(node=>{
  const control=node as HTMLElement,surface=control.closest('.ds-field')?.querySelector(':scope > .ds-field__body')??control,box=surface.getBoundingClientRect();
  return {height:box.height,width:box.width,font:parseFloat(getComputedStyle(control).fontSize)};
 });
 const check=async(size:keyof typeof defaultControlSizingPolicy.presets,height=defaultControlSizingPolicy.presets[size].height,font=defaultControlSizingPolicy.presets[size].fontSize)=>{
  const ids=['nav-menu','nav-theme','nav-design','nav-save','nav-publish'];
  await expect.poll(async()=>Math.abs((await dimension('nav-theme')).height-height*root)).toBeLessThan(.6);
  for(const id of ids){const box=await dimension(id);expect(Math.abs(box.height-height*root),id+' height').toBeLessThan(.6);expect(box.font,id+' font').toBeCloseTo(font*root,1);}
  for(const id of ['nav-menu','nav-save']){const box=await dimension(id);expect(Math.abs(box.width-box.height),id+' square').toBeLessThan(.6);}
 };
 for(const size of ['small','medium','large'] as const){
  await page.getByRole('button',{name:'Secondary '+size,exact:true}).click();await check(size);
  await page.getByRole('button',{name:'Top '+size,exact:true}).click();
  await expect.poll(async()=>(await dimension('nav-settings')).font).toBeCloseTo(defaultControlSizingPolicy.presets[size].fontSize*root,1);
  expect((await dimension('nav-settings')).height).toBeCloseTo(defaultControlSizingPolicy.presets[size].height*root,1);
  expect(await page.locator('#sizing-top .ds-top-nav-brand').evaluate(node=>parseFloat(getComputedStyle(node).fontSize))).toBeCloseTo(defaultControlSizingPolicy.presets[size].fontSize*root,1);
 }
 await page.getByRole('button',{name:'Top small',exact:true}).click();await check('large');
 const select=page.locator('#nav-theme'),identity=await select.elementHandle();await select.focus();
 await select.press('ArrowDown');await select.press('ArrowDown');await select.press('Enter');await expect(select).toContainText('Two');await expect(select).toBeFocused();
 await page.getByRole('button',{name:'Secondary small',exact:true}).evaluate(node=>(node as HTMLButtonElement).click());await check('small');
 expect(await identity!.evaluate(node=>node===document.getElementById('nav-theme'))).toBe(true);await expect(select).toContainText('Two');await expect(select).toBeFocused();
 await page.getByRole('button',{name:'Top inherit',exact:true}).click();await page.getByRole('button',{name:'Secondary inherit',exact:true}).click();
 await page.getByRole('button',{name:'Custom navigation foundation',exact:true}).click();await check('large',3.5,1.2);
 await expect.poll(async()=>(await dimension('nav-settings')).height).toBeCloseTo(3.5*root,1);
 await page.setViewportSize({width:600,height:1000});
 const overflow=page.locator('#sizing-top .ds-top-nav-selector');await expect(overflow).toBeVisible();
 expect(await overflow.locator('.ds-field').getAttribute('data-ds-control-size')).toBe('large');
 const overflowTrigger=overflow.getByRole('combobox',{name:'Sizing top navigation',exact:true});
 expect(await overflowTrigger.evaluate(node=>parseFloat(getComputedStyle(node).fontSize))).toBeCloseTo(1.2*root,1);
 await overflowTrigger.focus();await overflowTrigger.press('ArrowDown');await page.keyboard.press('Escape');await expect(overflowTrigger).toBeFocused();
 await overflowTrigger.press('ArrowDown');await page.getByRole('option',{name:'Destination 2',exact:true}).click();
 await expect.poll(()=>new URL(page.url()).hash).toBe('#destination-1');
 await page.setViewportSize({width:1800,height:1000});await expect(overflow).toHaveCount(0);
 for(const component of ['top-nav','secondary-nav']){
  await page.goto('/navigation?component='+component);
  const choice=page.getByRole('button',{name:'Control size',exact:true}).or(page.getByRole('combobox',{name:'Control size',exact:true}));
  await expect(choice).toBeEnabled();await choice.click();
  for(const name of ['Inherit shared control size','Small','Medium','Large'])await expect(page.getByRole('option',{name,exact:true})).toBeVisible();
  await page.keyboard.press('Escape');
 }
 expect(errors).toEqual([]);expect(writes).toEqual([]);
});
test('shared control size scope balances all control families and preserves live input identity',async({page})=>{
 const errors:string[]=[],writes:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/authoring/**',route=>{if(route.request().method()!=='GET'){writes.push(route.request().method());return route.abort();}return route.fallback();});
 await page.goto('/@fs'+new URL('./fixtures/shared-appearance.html',import.meta.url).pathname+'?controlSizing=1');
 const root=await page.locator('html').evaluate(node=>parseFloat(getComputedStyle(node).fontSize));
 const dimensions=async(id:string)=>page.locator('#'+id).evaluate(node=>{
  const control=node as HTMLElement,field=control.closest('.ds-field'),surface=field?.querySelector(':scope > .ds-field__body')??control,style=getComputedStyle(control),box=surface.getBoundingClientRect();
  return {height:box.height,width:box.width,font:parseFloat(style.fontSize),line:parseFloat(style.lineHeight),overflow:control.scrollHeight-control.clientHeight};
 });
 const matched=['sized-button','sized-icon','sized-text','sized-native','sized-simple','sized-thumbnail','sized-multi','sized-panel'];
 const characterMinimums:number[]=[];
 for(const size of ['small','medium','large'] as const){
  await page.getByRole('button',{name:'Use '+size,exact:true}).click();
  const expected=defaultControlSizingPolicy.presets[size];
  await expect.poll(async()=>Math.abs((await dimensions('sized-text')).height-expected.height*root)).toBeLessThan(.6);
  for(const id of matched){const actual=await dimensions(id);expect(Math.abs(actual.height-expected.height*root),id+' outer height at '+size).toBeLessThan(.6);expect(Math.abs(actual.font-expected.fontSize*root),id+' font at '+size).toBeLessThan(.1);}
  const icon=await dimensions('sized-icon');expect(Math.abs(icon.width-icon.height)).toBeLessThan(.6);
  const mark=await page.locator('#sized-check').boundingBox();expect(mark!.height).toBeCloseTo(expected.choiceSize*root,1);
  expect(await page.locator('label[for="sized-check"]').evaluate(node=>parseFloat(getComputedStyle(node).minBlockSize))).toBeCloseTo(expected.height*root,1);
  expect(await page.locator('#sized-radio-option-0').evaluate(node=>parseFloat(getComputedStyle(node).width))).toBeCloseTo(expected.choiceSize*root,1);
  expect((await dimensions('numeric-input')).height).toBeCloseTo(4*root,1);
  expect((await dimensions('own-button')).font).toBeCloseTo(defaultControlSizingPolicy.presets.medium.fontSize*root,1);
  expect((await dimensions('nested-input')).height).toBeCloseTo(defaultControlSizingPolicy.presets.medium.height*root,1);
  characterMinimums.push(await page.locator('#character-area').evaluate(node=>parseFloat(getComputedStyle(node).minInlineSize)));
 }
 expect(characterMinimums[1]!).toBeGreaterThan(characterMinimums[0]!);expect(characterMinimums[2]!).toBeGreaterThan(characterMinimums[1]!);
 const own=page.locator('#own-input'),identity=await own.elementHandle();await own.fill('Retained own value');await own.focus();
 await page.getByRole('button',{name:'Toggle own size',exact:true}).evaluate(node=>(node as HTMLButtonElement).click());
 await expect(own).toBeFocused();await expect(own).toHaveValue('Retained own value');
 expect(await identity!.evaluate(node=>node===document.getElementById('own-input'))).toBe(true);
 await page.getByRole('button',{name:'Toggle own size',exact:true}).evaluate(node=>(node as HTMLButtonElement).click());
 await expect(own).toBeFocused();expect(await identity!.evaluate(node=>node===document.getElementById('own-input'))).toBe(true);
 const before=(await dimensions('sized-area')).height;
 await page.getByRole('button',{name:'Use small',exact:true}).click();
 expect((await dimensions('sized-area')).height).toBeLessThan(before);
 const area=page.locator('#sized-area');await area.fill(Array.from({length:10},(_,i)=>'Line '+i).join('\n'));
 expect((await dimensions('sized-area')).overflow).toBeLessThan(2);
 const select=page.locator('#sized-simple');await select.focus();await select.press('ArrowDown');await select.press('ArrowDown');await select.press('Enter');
 await expect(select).toBeFocused();await expect(select).toContainText('Two');
 const multi=page.locator('#sized-multi');await multi.click();const popup=page.locator('#sized-multi-popup');
 await popup.getByRole('checkbox',{name:'One',exact:true}).check();await expect(popup.getByRole('checkbox',{name:'Unavailable',exact:true})).toBeDisabled();
 expect(await popup.getByRole('checkbox',{name:'One',exact:true}).evaluate(node=>parseFloat(getComputedStyle(node).width))).toBeCloseTo(defaultControlSizingPolicy.presets.small.choiceSize*root,1);
 await popup.getByRole('button',{name:'Done',exact:true}).click();await expect(multi).toBeFocused();
 expect(await page.locator('#sizing-form').evaluate(node=>new FormData(node as HTMLFormElement).getAll('multi'))).toEqual(['one']);
 await page.locator('#sized-panel').click();const panel=page.locator('#sized-panel-popup');await expect(panel).toBeVisible();
 await panel.getByRole('checkbox',{name:'Two',exact:true}).check();await panel.getByRole('button',{name:'Done',exact:true}).click();await expect(page.locator('#sized-panel')).toBeFocused();
 await page.getByRole('button',{name:'Use large',exact:true}).click();await page.getByRole('button',{name:'Toggle custom foundation',exact:true}).click();
 for(const id of matched){const actual=await dimensions(id);expect(Math.abs(actual.height-3.5*root),id+' custom height').toBeLessThan(.6);expect(actual.font,id+' custom font').toBeCloseTo(1.2*root,1);}
 await page.locator('#sized-check').focus();await page.locator('#sized-check').press('Space');await expect(page.locator('#sized-check')).toBeChecked();
 expect(errors).toEqual([]);expect(writes).toEqual([]);
});
test('text-field containers open settings while their fields retain native interaction',async({page})=>{
 let writes=0;const errors:string[]=[];
 page.on('request',request=>{if(request.url().includes('/authoring/')&&request.method()!=='GET')writes++;});
 page.on('pageerror',error=>errors.push(error.message));
 await page.setViewportSize({width:1800,height:1000});await openDesign(page,'/forms?section=textField');
 const live=page.locator('#controls-input');await live.fill('Keep this live value');
 await page.getByText('All states — text field',{exact:true}).click();
 const gallery=page.getByRole('group',{name:'Text Field state gallery',exact:true});
 const target=(state:string)=>gallery.getByRole('button',{name:'Edit Text Field — '+state,exact:true});
 const panel=page.locator('#controls-settings');
 const close=async()=>{await panel.getByRole('button',{name:'Close text field settings',exact:true}).click();await expect(panel).toBeHidden();};
 await close();
 await live.click();await expect(live).toBeFocused();await expect(panel).toBeHidden();await live.fill('Keep this live value');
 const mainTarget=page.getByRole('button',{name:'Edit Text Field — Sample 1',exact:true});
 await mainTarget.focus();await mainTarget.press('Enter');await expect(panel).toBeVisible();
 await close();await expect(mainTarget).toBeFocused();
 const galleryInput=gallery.locator('#controls-state-rest');
 await galleryInput.click();await expect(galleryInput).toBeFocused();await expect(panel).toBeHidden();
 await galleryInput.fill('Editable gallery sample');await galleryInput.press('Home');await galleryInput.press('Shift+End');
 expect(await galleryInput.evaluate(node=>(node as HTMLInputElement).selectionEnd!-(node as HTMLInputElement).selectionStart!)).toBe('Editable gallery sample'.length);
 await target('Inactive / resting').click({position:{x:4,y:4}});await expect(panel).toBeVisible();
 await expect(panel.locator('[data-css-declaration="border-radius"]')).toBeVisible();
 await close();await expect(target('Inactive / resting')).toBeFocused();
 await target('Hover').focus();await target('Hover').press('Enter');await expect(panel).toBeVisible();
 await expect(panel.locator('[data-css-declaration="--field-hover-surface"]')).toBeVisible();
 await close();await expect(target('Hover')).toBeFocused();
 await target('Focus indicator').focus();await target('Focus indicator').press('Space');await expect(panel).toBeVisible();
 await expect(panel.locator('[data-css-declaration="--field-focus-surface"]')).toBeVisible();
 await close();await expect(target('Focus indicator')).toBeFocused();
 await target('Disabled').click({position:{x:4,y:4}});await expect(panel).toBeVisible();
 await expect(panel.locator('[data-css-declaration="--field-disabled-surface"]')).toBeVisible();
 await close();await expect(target('Disabled')).toBeFocused();
 await expect(gallery.locator('input:disabled')).toHaveCount(1);
 await expect(gallery.locator('.ds-field-box.ds-action-target')).toHaveCount(6);
 await expect(gallery.locator('.ds-action-target__content[inert]')).toHaveCount(0);
 await expect(galleryInput).toHaveValue('Editable gallery sample');
 await expect(gallery.locator('button input')).toHaveCount(0);
 await expect(live).toHaveValue('Keep this live value');await live.fill('Still editable');
 await expect(live).toHaveValue('Still editable');
 expect(writes).toBe(0);expect(errors).toEqual([]);
});
test('text-field CSS inspector shows resolved values and locked construction without saving',async({page,savedDesigns})=>{
 const settings=validateDesignSettings({...productTemplate,surfaces:{...productTemplate.surfaces,panel:{...productTemplate.surfaces.panel,width:'half'}},fields:{...defaultFieldPolicy,paddingInline:'1rem'}});
 savedDesigns.set('design-one',{designSystemId:'design-one',revision:1,settings});
 let writes=0;const errors:string[]=[];
 page.on('request',request=>{if(request.url().includes('/authoring/')&&request.method()!=='GET')writes++;});
 page.on('pageerror',error=>errors.push(error.message));
 await page.setViewportSize({width:1800,height:1000});await openDesign(page,'/forms?section=textField');
 const panel=page.locator('#controls-properties-panel'),row=(property:string)=>panel.locator('[data-css-declaration="'+property+'"]');
 const padding=row('padding-inline'),sample=page.locator('#controls-input');
 await expect(padding).toContainText('Control · In use: 1rem · Inherited from Global form settings');
 for(const [property,value]of [['display','block'],['position','relative'],['min-inline-size','0']]){
  const locked=row(property!);await expect(locked).toHaveAttribute('data-css-locked','true');
  await expect(locked).toContainText(value!+';');await expect(locked).toContainText('Locked · Field surface · Text-field surface contract');
  await expect(locked.locator('select')).toHaveCount(0);await expect(locked.getByRole('combobox')).toHaveCount(0);
 }
 await row('min-inline-size').scrollIntoViewIfNeeded();
 await panel.screenshot({path:test.info().outputPath('text-field-inspection-locked.png')});
 const choose=async(value:string)=>{
  await padding.getByRole('combobox',{name:'CSS value for padding-inline',exact:true}).click();
  await page.getByRole('listbox',{name:'CSS value for padding-inline',exact:true}).getByRole('option',{name:value==='inherit'?/^inherit\b/:value,exact:true}).click();
 };
 await choose('1.5rem');await expect(sample).toHaveCSS('padding-inline-start','24px');
 await expect(padding).toContainText('In use: 1.5rem · Text Field override');
 await choose('inherit');await expect(sample).toHaveCSS('padding-inline-start','16px');
 await expect(padding).toContainText('In use: 1rem · Inherited from Global form settings');
 expect(writes).toBe(0);expect(errors).toEqual([]);
});
test('text-field CSS-only editor updates the preview immediately and rejects invalid selections',async({page})=>{
 const settings=validateDesignSettings({...productTemplate,surfaces:{...productTemplate.surfaces,panel:{...productTemplate.surfaces.panel,width:'half'}},fields:{...defaultFieldPolicy,motion:{control:{effect:'smooth',duration:150,easing:'ease-out'}},elements:{text:{radius:'0.3rem',paddingInline:'1.25rem',floatingLabel:true,sizes:{controlText:1.2},colours:{disabled:{surface:'surface.section'}}},checkbox:{radius:'0.25rem'}}}});
 let writes=0;const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/authoring/**',async route=>{
  if(route.request().method()!=='GET'){writes++;await route.abort();return;}
  const path=new URL(route.request().url()).pathname;
  if(path==='/authoring/design-systems')await route.fulfill({json:[{id:'design-one',label:'Design one'}]});
  else if(path==='/authoring/design-systems/design-one')await route.fulfill({json:{designSystemId:'design-one',revision:1,settings}});
  else await route.fallback();
 });
 await page.setViewportSize({width:1800,height:1000});await openDesign(page,'/forms?section=textField');
 const control=(label:string)=>page.getByRole('combobox',{name:label,exact:true}).or(page.getByRole('button',{name:label,exact:true}));
 const choose=async(label:string,value:string)=>{await control(label).click();await page.getByRole('listbox',{name:label,exact:true}).getByRole('option',{name:value,exact:true}).click();};
 const css=(property:string)=>control('CSS value for '+property),row=(property:string)=>page.locator('[data-css-declaration="'+property+'"]');
 const cssGroup=page.getByRole('group',{name:'Text field CSS',exact:true});
 const aligned=async(fraction:number)=>{
  const sizes=await cssGroup.locator('.ds-field-row').evaluateAll(nodes=>nodes.map(node=>{
   const r=node.getBoundingClientRect(),label=node.querySelector('.ds-field-row__label')!.getBoundingClientRect(),value=node.querySelector('.ds-field-row__control')!.getBoundingClientRect();
   return {start:value.left,ratio:label.width/(r.width-parseFloat(getComputedStyle(node).columnGap))};
  }));
  expect(sizes.length).toBeGreaterThan(1);expect(Math.max(...sizes.map(r=>r.start))-Math.min(...sizes.map(r=>r.start))).toBeLessThan(1);
  for(const size of sizes)expect(size.ratio).toBeCloseTo(fraction,2);
 };
 const working=()=>page.locator('[data-ds-field-policy]').first().evaluate(node=>JSON.parse(node.getAttribute('data-ds-field-policy')!));
 const sample=page.locator('#controls-input');
 await expect(sample).toHaveCSS('border-radius','4.8px');const original=await working();
 await expect(control('Editor')).toHaveCount(0);
 for(const name of ['Apply CSS','Discard CSS edits'])await expect(page.getByRole('button',{name,exact:true})).toHaveCount(0);
 await expect(control('Appearance state')).toHaveCount(0);
 const panel=page.locator('#controls-properties-panel');
 await expect(panel.getByRole('heading')).toHaveCount(0);
 for(const copy of ['Click a value to choose an allowed preset.','Choose what you want to change.','Effective values','Allowed values','Copyable CSS source','Element class'])await expect(panel.getByText(copy,{exact:false})).toHaveCount(0);
 for(const label of ['Label text','Placeholder text','Entered text','Helper text','Error text','Text field CSS source'])await expect(panel.getByRole('textbox',{name:label,exact:true})).toHaveCount(0);
 await expect(control('Settings group')).toBeVisible();
 const groupWidth=(await control('Settings group').boundingBox())!.width;
 await control('Settings group').click();
 expect((await page.getByRole('listbox',{name:'Settings group',exact:true}).locator('xpath=ancestor::*[@popover][1]').boundingBox())!.width).toBeCloseTo(groupWidth,0);
 await control('Settings group').press('Escape');
 await expect(page.getByRole('group',{name:'Text field CSS',exact:true})).toBeVisible();
 await panel.screenshot({path:test.info().outputPath('css-only-editor.png')});
 await aligned(.5);
 await expect(page.getByRole('textbox',{name:'Text field CSS',exact:true})).toHaveCount(0);
 await expect(row('padding-inline')).toContainText('padding-inline:');await expect(row('padding-inline').locator('.ds-simple-select')).toHaveAttribute('data-presentation','inline');
 const triggerWidth=(await css('padding-inline').boundingBox())!.width;
 await css('padding-inline').click();await expect(page.getByRole('option',{name:'1.25rem',exact:true})).toHaveAttribute('aria-selected','true');
 const inherit=page.getByRole('option',{name:/^inherit/});await expect(inherit).toContainText('Shared value: 0.875rem');await expect(inherit).toContainText('Global form settings');
 const popup=row('padding-inline').locator('[popover]');
 const popupBounds=await popup.boundingBox(),viewport=await page.evaluate(()=>document.documentElement.clientWidth),rem=await page.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).fontSize));
 expect(popupBounds!.width).toBeGreaterThan(triggerWidth);expect(popupBounds!.width).toBeLessThanOrEqual(Math.max(triggerWidth,defaultDropdownPopupWidth.max*rem)+1);
 expect(popupBounds!.x).toBeGreaterThanOrEqual(0);expect(popupBounds!.x+popupBounds!.width).toBeLessThanOrEqual(viewport);
 expect((await css('padding-inline').boundingBox())!.width).toBeCloseTo(triggerWidth,0);
 await css('padding-inline').press('Escape');expect(await working()).toEqual(original);
 await css('padding-inline').focus();await css('padding-inline').press('ArrowDown');await css('padding-inline').press('End');await css('padding-inline').press('Enter');
 await expect(css('padding-inline')).toContainText('2rem');await expect(css('padding-inline')).toBeFocused();await expect(sample).toHaveCSS('padding-inline-start','32px');
 expect((await working()).elements.text.paddingInline).toBe('2rem');
 await choose('CSS value for --field-width','medium');
 await expect(css('padding-inline')).toContainText('2rem');await expect(css('--field-width')).toContainText('medium');expect((await working()).elements.text.text.width).toBe('medium');
 await choose('Settings group','Background and borders');await choose('CSS value for border-radius','1rem');await expect(sample).toHaveCSS('border-radius','16px');
 const border=await working();expect(border.elements.text.paddingInline).toBe('2rem');expect(border.elements.text.floatingLabel).toBe(true);expect(border.elements.text.sizes).toEqual(original.elements.text.sizes);expect(border.elements.text.colours).toEqual(original.elements.text.colours);expect(border.elements.checkbox).toEqual(original.elements.checkbox);
 // The caller still rejects unsupported values if a native mirror is tampered with.
 await row('border-radius').locator('select').evaluate((node:HTMLSelectElement)=>{node.add(new Option('forged','100rem'));node.value='100rem';node.dispatchEvent(new Event('change',{bubbles:true}));});
 await expect(page.getByRole('alert').filter({hasText:'Choose an allowed preset for border-radius'})).toHaveText('Choose an allowed preset for border-radius from its dropdown, or use inherit.');await expect(css('border-radius')).toContainText('1rem');expect(await working()).toEqual(border);await expect(sample).toHaveCSS('border-radius','16px');
 await choose('CSS value for border-radius','0.75rem');await expect(sample).toHaveCSS('border-radius','12px');await expect(panel.getByRole('alert')).toHaveCount(0);await choose('CSS value for border-radius','1rem');
 await choose('Settings group','Size and spacing');await expect(css('padding-inline')).toContainText('2rem');await expect(css('--field-width')).toContainText('medium');
 await css('padding-inline').click();await page.getByRole('option',{name:/^inherit/}).click();await expect(sample).toHaveCSS('padding-inline-start','14px');expect((await working()).elements.text.paddingInline).toBeUndefined();
 await choose('CSS value for padding-inline','1.5rem');
 const size=await working();expect(size.elements.text.paddingInline).toBe('1.5rem');expect(size.elements.text.text.width).toBe('medium');expect(size.elements.text.radius).toBe('1rem');await expect(sample).toHaveCSS('padding-inline-start','24px');
 await expect(css('padding-inline')).toContainText('1.5rem');
 await choose('Settings group','Background and borders');await css('border-radius').click();await page.getByRole('option',{name:/^inherit/}).click();
 await expect(sample).toHaveCSS('border-radius','6px');expect((await working()).elements.text.radius).toBeUndefined();
 await choose('Settings group','Motion');const motionButton=page.getByRole('button',{name:'Edit CSS value for --field-control-motion',exact:true});
 await expect(motionButton).toContainText('inherit');await motionButton.click();await choose('control motion source','Override for Text Field');await choose('control motion duration','200 ms');
 await expect(motionButton).toContainText('200ms');expect((await working()).elements.text.motion.control.duration).toBe(200);
 const disabled=(await working()).elements.text.colours.disabled;
 await choose('Settings group','Interaction states');await choose('CSS value for --field-hover-surface','accent.subtle');await choose('CSS value for --field-hover-surface-tone','1');
 const hovered=await working();expect(hovered.elements.text.colours.disabled).toEqual(disabled);expect(hovered.elements.text.colours.hover.surface).toBe('accent.subtle');expect(hovered.elements.text.colourSteps.hover.surface).toBe(1);
 await expect(control('Appearance state')).toBeVisible();await choose('Appearance state','Error');
 await expect(css('--field-invalid-surface')).toBeVisible();await expect(css('--field-hover-surface')).toHaveCount(0);
 await choose('Settings group','Text');await expect(css('--field-placeholder-font-size')).toBeVisible();
 // Catalogue changes reach the same inline popup, not a CSS-editor exception.
 await page.getByRole('link',{name:'Simple Select',exact:true}).click();
 await expect(page.getByRole('textbox',{name:'Placeholder text',exact:true})).toBeVisible();
 await page.getByRole('textbox',{name:'Maximum popup width (rem)',exact:true}).fill('12');
 expect((await working()).elements.select.dropdown.popupWidth).toEqual({mode:'content',max:12});
 await choose('Popup width','Match button');
 await page.getByRole('link',{name:'Text Field',exact:true}).click();
 await css('padding-inline').click();
 expect((await popup.boundingBox())!.width).toBeCloseTo((await css('padding-inline').boundingBox())!.width,0);
 await css('padding-inline').press('Escape');await expect(css('padding-inline')).toBeFocused();
 await page.getByRole('link',{name:'Simple Select',exact:true}).click();await choose('Popup width','Grow to fit content');
 await page.getByRole('link',{name:'Text Field',exact:true}).click();
 await css('padding-inline').click();expect((await popup.boundingBox())!.width).toBeCloseTo(Math.max(12*rem,(await css('padding-inline').boundingBox())!.width),0);
 await css('padding-inline').press('Escape');
 await page.evaluate(()=>{document.documentElement.dir='rtl';});await css('padding-inline').click();
 const rtlBounds=await popup.boundingBox();expect(rtlBounds!.x).toBeGreaterThanOrEqual(0);expect(rtlBounds!.x+rtlBounds!.width).toBeLessThanOrEqual(viewport);
 await css('padding-inline').press('Escape');await page.evaluate(()=>{document.documentElement.dir='ltr';});
 // Label behaviour governs both ordinary beside fields and the CSS property rows.
 await page.getByRole('link',{name:'Label behaviour',exact:true}).click();
 await expect(control('Label column width')).toContainText('Half');
 await choose('Label column width','Quarter — 6 of 24 columns');
 await page.getByRole('combobox',{name:'Label placement',exact:true}).selectOption('beside');
 expect((await working()).labelColumnWidth).toBe('quarter');
 const nativeFrame=sample.locator('xpath=ancestor::div[@data-ds-field-kind="text"][1]');
 const tracks=await nativeFrame.evaluate(node=>getComputedStyle(node).gridTemplateColumns.split(/\s+/).map(Number.parseFloat));
 expect(tracks).toHaveLength(2);expect(tracks[0]!/tracks[1]!).toBeCloseTo(1/3,2);
 await page.getByRole('link',{name:'Text Field',exact:true}).click();await aligned(.25);
 await choose('Settings group','Labels');await choose('CSS value for --field-label-column-width','half');
 await aligned(.5);
 expect((await working()).labelColumnWidth).toBe('quarter');expect((await working()).elements.text.labelColumnWidth).toBe('half');
 await choose('Settings group','Background and borders');
 await cssGroup.evaluate((node:HTMLElement)=>{node.style.inlineSize='400px';});
 const longLabel=row('--field-border-placement').locator('.ds-field-row__label');
 const shortHeight=(await longLabel.boundingBox())!.height;
 await longLabel.locator('code').evaluate(node=>{node.textContent='A deliberately long property label that must wrap inside its allocated column '.repeat(3);});
 await expect.poll(async()=>(await longLabel.boundingBox())!.height).toBeGreaterThan(shortHeight);
 expect(await longLabel.evaluate(node=>node.scrollWidth<=node.clientWidth)).toBe(true);
 await cssGroup.evaluate(node=>node.setAttribute('dir','rtl'));
 await expect(css('border-radius')).toHaveCSS('direction','rtl');
 const ends=await cssGroup.locator('.ds-field-row__control').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().right));
 expect(Math.max(...ends)-Math.min(...ends)).toBeLessThan(1);
 await cssGroup.evaluate(node=>node.removeAttribute('dir'));
 // Test-only containing-width restriction exercises embedding without changing policy.
 await cssGroup.evaluate((node:HTMLElement)=>{node.style.inlineSize='300px';});
 await expect.poll(()=>row('border-radius').locator('.ds-field-row').evaluate(node=>getComputedStyle(node).gridTemplateColumns.split(/\s+/).length)).toBe(1);
 const stacked=await row('border-radius').locator('.ds-field-row').evaluate(node=>({label:node.querySelector('.ds-field-row__label')!.getBoundingClientRect().bottom,value:node.querySelector('.ds-field-row__control')!.getBoundingClientRect().top}));
 expect(stacked.value).toBeGreaterThanOrEqual(stacked.label);
 await cssGroup.evaluate((node:HTMLElement)=>{node.style.removeProperty('inline-size');});await aligned(.5);
 await longLabel.locator('code').evaluate(node=>{node.textContent='--field-border-placement:';});
 for(const theme of ['Dark','Default']){
  await choose('Theme',theme);
  const panel=page.locator('#controls-settings');
  await expect(panel.locator('.ds-colour')).toHaveCount(0);
  expect(await panel.evaluate(node=>getComputedStyle(node).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
  const intermediatePaints=await page.locator('#controls-properties-panel').evaluate(node=>{
   const panel=node.closest('.ds-side-panel'),paints:string[]=[];
   for(let current:Element|null=node;current&&current!==panel;current=current.parentElement){const colour=getComputedStyle(current).backgroundColor;if(colour!=='rgba(0, 0, 0, 0)'&&colour!=='transparent')paints.push(colour);}
   return paints;
  });
  expect(intermediatePaints).toEqual([]);
 }
 expect(writes).toBe(0);expect(errors).toEqual([]);
});
test('selection panels stay in the preview and use component-owned panel overrides',async({page})=>{
 const settings=validateDesignSettings({...productTemplate,surfaces:{...productTemplate.surfaces,panel:{...productTemplate.surfaces.panel,width:'quarter',widthLimits:{minimum:0,mainMinimum:0},side:'end'}}});
 await page.route('**/authoring/design-systems**',async route=>{
  if(route.request().method()!=='GET'){await route.abort();return;}
  const path=new URL(route.request().url()).pathname;
  if(path==='/authoring/design-systems')await route.fulfill({json:[{id:'design-one',label:'Design one'}]});
  else if(path==='/authoring/design-systems/design-one')await route.fulfill({json:{designSystemId:'design-one',revision:1,settings}});
  else await route.fallback();
 });
 await page.setViewportSize({width:1800,height:1000});await openDesign(page,'/forms?section=multiSelectPanel');
 const preview=page.frameLocator('iframe[title="Layout viewport preview"]'),trigger=preview.locator('#controls-select');
 await trigger.click();const modal=preview.locator('dialog[open]');await expect(modal).toBeVisible();
 await expect(page.locator('dialog:modal')).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.style.overflow)).not.toBe('hidden');
 expect(await modal.evaluate(node=>node.ownerDocument.documentElement.style.overflow)).toBe('hidden');
 await modal.getByRole('checkbox',{name:'Starter',exact:true}).check();
 // A width-fit preview can extend below the authoring scroll area. Bring its
 // viewport into view before clicking footer controls in the embedded document.
 await page.locator('iframe[title="Layout viewport preview"]').scrollIntoViewIfNeeded();
 const footer=await modal.locator('.ds-dropdown-surface__footer').boundingBox(),sheet=await modal.boundingBox();
 expect(footer!.y+footer!.height).toBeLessThanOrEqual(sheet!.y+sheet!.height);
 await modal.getByRole('button',{name:'Done',exact:true}).click();
 const choose=async(label:string,value:string)=>{await page.getByRole('combobox',{name:label,exact:true}).or(page.getByRole('button',{name:label,exact:true})).click();await page.getByRole('option',{name:value,exact:true}).click();};
 await choose('Selection panel width source','Override for selection panel');await choose('Selection panel width','half');
 await choose('Selection panel header source','Override for selection panel');await page.getByRole('checkbox',{name:'Show selection panel header',exact:true}).uncheck();
 await trigger.click();await expect(modal.locator('.ds-panel-header')).toHaveCount(0);await expect(modal.getByRole('heading',{name:'Choose Text',exact:true})).toHaveClass('ds-panel-header-title--hidden');
 expect(await modal.evaluate(node=>Math.abs(node.getBoundingClientRect().width-node.ownerDocument.defaultView!.innerWidth/2))).toBeLessThan(2);
 await expect(modal.getByRole('checkbox',{name:'Starter',exact:true})).toBeChecked();
 await modal.getByRole('checkbox',{name:'Starter',exact:true}).press('Escape');await expect(trigger).toBeFocused();
 await choose('Selection panel width source','Inherit shared Side Panel');
 await trigger.click();expect(await modal.evaluate(node=>Math.abs(node.getBoundingClientRect().width-node.ownerDocument.defaultView!.innerWidth/4))).toBeLessThan(2);
});
test('isolated multi-select samples retain selections across variants without sharing sample indexes',async({page})=>{
 const preview=page.frameLocator('iframe[title="Layout viewport preview"]');
 await page.route('**/authoring/**',route=>route.request().method()==='GET'?route.fallback():route.abort());
 await openDesign(page,'/forms?section=multiSelectSimple');
 await inspectControls(page);
 await page.getByLabel('Sample fields',{exact:true}).fill('2');
 for(const variant of ['Simple','Panel']){
  if(variant==='Panel')await page.getByRole('link',{name:'Multi-select: Panel',exact:true}).click();
  const trigger=preview.locator('#controls-select'),popup=preview.locator('#controls-select-popup');
  await trigger.click();
  const starter=popup.getByRole('checkbox',{name:'Starter',exact:true});
  if(variant==='Panel')await expect(starter).toBeChecked();
  await starter.check();await expect(starter).toBeChecked();await expect(popup).toBeVisible();
  await starter.press('Space');await expect(starter).not.toBeChecked();
  await starter.click();await expect(starter).toBeChecked();
  await expect(popup.getByRole('checkbox',{name:'Enterprise',exact:true})).toBeDisabled();
  await page.locator('iframe[title="Layout viewport preview"]').scrollIntoViewIfNeeded();
  await popup.getByRole('button',{name:'Done',exact:true}).click();await expect(trigger).toContainText('Starter');
  await trigger.click();await expect(starter).toBeChecked();
  await starter.press('Escape');await expect(trigger).toBeFocused();
  await preview.locator('#controls-select-1').click();
  const second=preview.locator('#controls-select-1-popup');
  await expect(second.getByRole('checkbox',{name:'Starter',exact:true})).not.toBeChecked();
  await second.getByRole('button',{name:'Done',exact:true}).click();
 }
});
test('checked and mixed checkbox marks use governed hover and focus paint',async({page})=>{
 const settings=validateDesignSettings({...productTemplate,fields:{...productTemplate.fields,elements:{...productTemplate.fields.elements,checkbox:{anatomy:{choice:'flat'},colours:{checked:{surface:'action.primary.background',indicator:'action.primary.foreground'},hover:{surface:'surface.raised',indicator:'text.primary'}}}}}});
 await page.route('**/authoring/design-systems**',async route=>{
  if(route.request().method()!=='GET'){await route.abort();return;}
  const path=new URL(route.request().url()).pathname;
  if(path==='/authoring/design-systems')await route.fulfill({json:[{id:'design-one',label:'Design one'}]});
  else if(path==='/authoring/design-systems/design-one')await route.fulfill({json:{designSystemId:'design-one',revision:1,settings}});
  else await route.fallback();
 });
 await openDesign(page,'/forms?section=checkbox');
 await page.locator('.controls-states summary').click();
 for(const state of ['checked','mixed']){
  const box=page.locator('#checkbox-state-'+state);await box.hover();
  for(const interaction of ['hover','active']){
   if(interaction==='active')await box.focus();
   const paint=await box.evaluate((node,interaction)=>{
    const style=getComputedStyle(node),mark=getComputedStyle(node,'::before');
    const hex=(rgb:string)=>'#'+rgb.match(/\d+(?:\.\d+)?/g)!.slice(0,3).map(n=>Math.round(Number(n)).toString(16).padStart(2,'0')).join('');
    return {indicator:hex(mark.color).toUpperCase(),surface:hex(style.backgroundColor),expected:style.getPropertyValue('--ds-field-checked-'+interaction+'-indicator').trim().toUpperCase(),opacity:mark.opacity,selected:(node as HTMLInputElement).checked||(node as HTMLInputElement).indeterminate};
   },interaction);
   expect(paint.selected).toBe(true);expect(paint.opacity).toBe('1');
   expect(paint.indicator).toBe(paint.expected);expect(contrastRatio(paint.indicator,paint.surface)).toBeGreaterThanOrEqual(3);
  }
  await box.evaluate(node=>(node as HTMLElement).blur());
 }
 const unchecked=page.locator('#checkbox-state-rest');await unchecked.hover();
 expect(await unchecked.evaluate(node=>getComputedStyle(node,'::before').opacity)).toBe('0');
});
test('isolated checkbox samples keep selection controls and section switching synchronized',async({page})=>{
 await page.route('**/authoring/**',route=>route.request().method()==='GET'?route.fallback():route.abort());
 await openDesign(page,'/forms?section=checkbox');
 await inspectControls(page);
 await page.getByLabel('Sample fields',{exact:true}).fill('2');
 const first=page.locator('#checkbox-sample-0'),second=page.locator('#checkbox-sample-1');
 const selection=page.getByRole('combobox',{name:'Sample selection',exact:true}).or(page.getByRole('button',{name:'Sample selection',exact:true}));
 await first.check();await expect(selection).toContainText('Checked');await expect(second).not.toBeChecked();
 await selection.click();await page.getByRole('option',{name:'Mixed — partially selected',exact:true}).click();
 expect(await first.evaluate((node:HTMLInputElement)=>node.indeterminate)).toBe(true);
 expect(await second.evaluate((node:HTMLInputElement)=>node.indeterminate)).toBe(true);
 await first.click();await expect(first).toBeChecked();await expect(selection).toContainText('Checked');
 expect(await second.evaluate((node:HTMLInputElement)=>node.indeterminate)).toBe(true);
 await page.getByRole('link',{name:'Text Field',exact:true}).click();
 await page.getByRole('link',{name:'Checkbox',exact:true}).click();
 await expect(first).toBeChecked();expect(await second.evaluate((node:HTMLInputElement)=>node.indeterminate)).toBe(true);
 await page.getByLabel('Label text',{exact:true}).fill('Updated sample');
 await expect(first).toHaveAccessibleName('Updated sample');
 await first.focus();await page.keyboard.press('Space');await expect(first).not.toBeChecked();await expect(selection).toContainText('Unchecked');
});
test('content-height cards remain stable when boxless form scopes scroll offscreen',async({page})=>{
 const settings=validateDesignSettings({...productTemplate,surfaces:{...productTemplate.surfaces,card:{...productTemplate.surfaces.card,heightLimits:{minimum:'content',maximum:'content'},scrollbar:'minor'}}});
 await page.route('**/authoring/design-systems**',async route=>{
  if(route.request().method()!=='GET'){await route.abort();return;}
  const path=new URL(route.request().url()).pathname;
  if(path==='/authoring/design-systems')await route.fulfill({json:[{id:'design-one',label:'Design one'}]});
  else if(path==='/authoring/design-systems/design-one')await route.fulfill({json:{designSystemId:'design-one',revision:1,settings}});
  else await route.fallback();
 });
 await page.setViewportSize({width:1800,height:1000});
 await openDesign(page,'/forms?section=checkbox');
 await expect(page.locator('#checkbox-sample-0')).toBeVisible();
 await expect(page.getByText('Version 1',{exact:true})).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
 await page.locator('summary').filter({hasText:'All states — checkbox'}).click();
 const main=page.locator('[data-shell-slot="main"]').filter({has:page.locator('#controls-content')}).last(),card=main.locator('.controls-card');
 await expect(card.locator('.controls-field-scope')).toHaveCSS('display','contents');
 const measure=()=>main.evaluate(node=>({top:node.scrollTop,extent:node.scrollHeight,card:node.querySelector('.controls-card')!.getBoundingClientRect().height}));
 // Wait for initial content measurement, then compare every settled scroll step.
 await expect.poll(async()=>Math.abs((await card.boundingBox())!.height-parseFloat(await card.evaluate(node=>getComputedStyle(node).getPropertyValue('--ds-height-size'))))).toBeLessThan(1);
 const baseline=await measure();
 await main.evaluate(node=>{node.scrollTop=node.scrollHeight;});
 await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 expect((await measure()).card).toBeCloseTo(baseline.card,0);
 const bounds=(await main.boundingBox())!;await page.mouse.move(bounds.x+bounds.width*.7,bounds.y+bounds.height*.5);
 for(let i=0;i<6;i++){
  const before=await measure();await page.mouse.wheel(0,-37.25);
  await expect.poll(async()=>(await measure()).top).toBeLessThan(before.top);
  const after=await measure();expect(after.extent).toBe(baseline.extent);expect(after.card).toBeCloseTo(baseline.card,0);
 }
 // The rendered descendants must still be observed, not simply skipped.
 await card.locator('.controls-edit').evaluate(node=>node.remove());
 await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 const original=await card.boundingBox();
 await page.locator('#checkbox-sample-0').evaluate(node=>{
  const text=document.createElement('p');
  text.textContent='Additional content through the boxless form scope. '.repeat(40);
  node.closest('.controls-field-scope')!.append(text);
 });
 await expect.poll(async()=>(await card.boundingBox())!.height).toBeGreaterThan(original!.height);
});
test('both multi-select variants inherit Checkbox and activate each option only once',async({page})=>{
 const preview=page.frameLocator('iframe[title="Layout viewport preview"]');
 const settings=validateDesignSettings({...productTemplate,fields:{...productTemplate.fields,elements:{...productTemplate.fields.elements,checkbox:{radius:'0.125rem',borderPlacement:'box',sizes:{choice:1.75},colours:{rest:{label:'accent.background',helper:'accent.background'}}},select:{...productTemplate.fields.elements?.select,labelPlacement:'inside',borderPlacement:'bottom'}}}});
 await page.route('**/authoring/design-systems**',async route=>{
  if(route.request().method()!=='GET'){await route.abort();return;}
  const path=new URL(route.request().url()).pathname;
  if(path==='/authoring/design-systems')await route.fulfill({json:[{id:'design-one',label:'Design one'}]});
  else if(path==='/authoring/design-systems/design-one')await route.fulfill({json:{designSystemId:'design-one',revision:1,settings}});
  else await route.fallback();
 });
 await page.setViewportSize({width:1800,height:1000});
 for(const section of ['multiSelectSimple','multiSelectPanel']){
  await page.goto('/forms?section='+section);
  await expect(page.getByText('Version 1',{exact:true})).toBeVisible();
  await expect(page.getByRole('link',{name:'Open Checkbox settings',exact:true})).toHaveAttribute('href','/forms?section=checkbox');
  await preview.locator('#controls-select').click();
  const popup=preview.locator('#controls-select-popup'),check=popup.getByRole('checkbox',{name:'Starter',exact:true}),row=popup.locator('.ds-multiselect-option').filter({has:preview.getByRole('checkbox',{name:'Starter',exact:true})});
  await expect(check).toHaveCSS('width','28px');await expect(check).toHaveCSS('border-radius','2px');
  const rect=(await row.boundingBox())!;await row.click({position:{x:2,y:rect.height/2}});
  await expect(check).toBeChecked();await expect(check).toBeFocused();await expect(popup).toBeVisible();
  await expect(row).toHaveCSS('outline-style','none');
  await popup.locator('label[for="'+await check.getAttribute('id')+'"] span').first().click();await expect(check).not.toBeChecked();
  await check.click();await expect(check).toBeChecked();await check.press('Space');await expect(check).not.toBeChecked();
  await expect(popup.getByRole('checkbox',{name:'Enterprise',exact:true})).toBeDisabled();
  const text=await row.locator('label').evaluate(n=>{const style=getComputedStyle(n),hex=style.getPropertyValue('--field-label').trim();return {actual:style.color,expected:/^#[\da-f]{6}$/i.test(hex)?'rgb('+[1,3,5].map(start=>parseInt(hex.slice(start,start+2),16)).join(', ')+')':hex};});
  expect(text.actual).toBe(text.expected);
  await check.press('Escape');await expect(popup).not.toBeVisible();await expect(preview.locator('#controls-select')).toBeFocused();
 }
});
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
 const preview=page.frameLocator('iframe[title="Layout viewport preview"]');
 await openDesign(page,'/forms?section=multiSelectPanel');
 await page.getByRole('checkbox',{name:'Search options',exact:true}).check();
 await page.getByRole('checkbox',{name:'Push selected items to the top',exact:true}).check();
 const trigger=preview.locator('#controls-select');await trigger.click();
 let modal=preview.locator('dialog[open]');await expect(modal).toBeVisible();
 const team=modal.getByRole('checkbox',{name:'Team',exact:true});await team.check();await expect(team).toBeFocused();await expect(modal.getByRole('checkbox').first()).toHaveAccessibleName('Team');
 await page.locator('iframe[title="Layout viewport preview"]').scrollIntoViewIfNeeded();
 await modal.getByRole('button',{name:'Done',exact:true}).click();await expect(trigger).toBeFocused();
 await page.getByRole('checkbox',{name:'Give selected items their own area',exact:true}).check();
 await saveDesign(page);await page.reload();await waitForDesign(page);
 await expect(page.getByRole('checkbox',{name:'Push selected items to the top',exact:true})).toBeChecked();await expect(page.getByRole('checkbox',{name:'Give selected items their own area',exact:true})).toBeChecked();
 await trigger.click();modal=preview.locator('dialog[open]');await modal.getByRole('checkbox',{name:'Team',exact:true}).check();
 await expect(modal.getByRole('region',{name:'Selected options',exact:true}).getByRole('checkbox',{name:'Team',exact:true})).toBeChecked();
 await expect(modal.getByRole('region',{name:'Available options',exact:true}).getByRole('checkbox',{name:'Team',exact:true})).toHaveCount(0);
 const selected=modal.getByRole('checkbox',{name:'Team',exact:true});await expect(selected).toBeFocused();await selected.press('Space');await expect(modal.getByRole('region',{name:'Available options',exact:true}).getByRole('checkbox',{name:'Team',exact:true})).toBeFocused();
 await modal.getByRole('searchbox',{name:'Search Text',exact:true}).fill('studio');await expect(modal.getByRole('checkbox')).toHaveCount(1);
 await modal.getByRole('checkbox',{name:'Studio',exact:true}).check();await modal.getByRole('checkbox',{name:'Studio',exact:true}).press('Escape');await expect(trigger).toBeFocused();await expect(trigger).toContainText('Studio');
 const saved=(await readSavedDesign(page)).fields!;
 expect(saved.elements.select.dropdown.multiSelect).toEqual({selectedFirst:true,separateSelected:true});expect(JSON.stringify(saved)).not.toContain('studio');
});
test('mobile selection menus are fullscreen native modals with focus and scroll containment',async({page},info)=>{
 test.setTimeout(90000);
 await page.setViewportSize({width:320,height:800});
 await page.goto('/@fs'+new URL('./fixtures/shared-appearance.html',import.meta.url).pathname+'?multi=1&thumbnail=1');
 await page.getByRole('button',{name:'Switch direction',exact:true}).click();
 for(const theme of ['light','dark','desert']){
  await selectChoice(page,'Theme',theme);
  for(const id of ['independent-multi','independent-multi-panel','independent-plain','independent-thumbnail']){
   const trigger=page.locator('#'+id);await trigger.scrollIntoViewIfNeeded();expect(await trigger.getAttribute('aria-controls')).toBeNull();await trigger.click();
   const modal=page.locator('dialog[open]');await expect(modal).toBeVisible();await expect(modal).toHaveCSS('width','320px');await expect(modal).toHaveCSS('height','800px');expect(await modal.evaluate(n=>n.matches(':modal'))).toBe(true);
   await expect(modal).toHaveAttribute('id',id+'-popup');await expect(trigger).toHaveAttribute('aria-controls',id+'-popup');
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
 await page.setViewportSize({width:480,height:720});await openDesign(page,'/surfaces?section=border');
 await page.locator('dialog#surfaces-menu[open]').getByRole('button',{name:/^Close/}).click();
 await page.getByText('Palette colour',{exact:true}).click();
 const picker=page.getByRole('group',{name:'Border colour',exact:true}),trigger=picker.locator('.palette-tone-trigger');await trigger.click();
 const modal=page.locator('dialog[open]');await expect(modal).toBeVisible();await expect(modal).toHaveCSS('width','480px');await expect(modal).toHaveCSS('height','720px');
 await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await expect(modal).toHaveCount(0);await expect(trigger).toBeFocused();
});
test('simple select row height grows without thumbnails and saves shared settings',async({page})=>{
 await openDesign(page,'/forms?section=simpleSelect');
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
 await saveDesign(page);
 await setting.selectOption('1');expect((await readSavedDesign(page)).fields?.elements?.select?.dropdown?.rowLines).toBe(3);await setting.selectOption('3');await expect(setting).toHaveValue('3');
 await page.reload();await waitForDesign(page);await expect(setting).toHaveValue('3');
 await page.getByRole('link',{name:'Simple Select — Thumbnail',exact:true}).click();await expect(setting).toHaveValue('3');
 const saved=(await readSavedDesign(page)).fields!;
 expect(saved).toBeDefined();expect(saved.elements.select.dropdown.rowLines).toBe(3);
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
 await openDesign(page,'/forms?section=simpleSelect');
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
 await saveDesign(page);
 await page.getByRole('combobox',{name:'Thumbnail height',exact:true}).selectOption('1');
 expect((await readSavedDesign(page)).fields?.elements?.select?.dropdown?.thumbnail?.lines).toBe(3);await page.getByRole('combobox',{name:'Thumbnail height',exact:true}).selectOption('3');
 await expect(page.getByRole('combobox',{name:'Thumbnail height',exact:true})).toHaveValue('3');
 await page.reload();await waitForDesign(page);await expect(page.getByRole('combobox',{name:'Thumbnail height',exact:true})).toHaveValue('3');await expect(page.getByRole('combobox',{name:'Thumbnail shape',exact:true})).toHaveValue('circle');
 await page.getByRole('link',{name:'Simple Select',exact:true}).click();
 await expect(page.getByRole('checkbox',{name:'Search options',exact:true})).toBeChecked();await expect(trigger.locator('.ds-simple-select__thumbnail')).toHaveCount(0);
 await page.getByRole('combobox',{name:'Arrow behaviour',exact:true}).selectOption('down');
 await page.getByRole('link',{name:'Simple Select — Thumbnail',exact:true}).click();await expect(page.getByRole('combobox',{name:'Arrow behaviour',exact:true})).toHaveValue('down');
 const saved=(await readSavedDesign(page)).fields!;
 expect(saved).toBeDefined();expect(saved.elements.select.dropdown.thumbnail).toEqual({lines:3,shape:'circle',border:{width:2,style:'double',colour:'border.control',steps:0}});expect(JSON.stringify(saved)).not.toContain('data:image');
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
  await selectChoice(page,'Theme',theme);await trigger.scrollIntoViewIfNeeded();await trigger.press('ArrowDown');
  const row=page.locator('#independent-thumbnail-option-0');
  expect(await row.evaluate(n=>n.querySelector('.ds-simple-select__thumbnail')!.getBoundingClientRect().left>n.querySelector('.ds-simple-select__option-copy')!.getBoundingClientRect().left)).toBe(true);
  const list=page.locator('#independent-thumbnail-list');await list.focus();await list.press('ArrowDown');await expect(list).toHaveAttribute('aria-activedescendant','independent-thumbnail-option-2');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const scan=await new AxeBuilder({page}).analyze();await info.attach('thumbnail-'+theme+'-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
  // Native top-layer/overlap results need explicit review, not a conformance pass.
  if(scan.incomplete.length)info.annotations.push({type:'accessibility-needs-review',description:theme+': '+scan.incomplete.map(r=>r.id+':'+r.nodes.length).join(',')});
  await page.screenshot({path:info.outputPath('thumbnail-'+theme+'-rtl.png'),fullPage:true});await trigger.press('Escape');
  for(const id of ['independent-thumbnail','independent-plain']){
   const control=page.locator('#'+id);await expect(control).not.toHaveAttribute('aria-controls');await control.press('ArrowDown');
   const controls=await control.getAttribute('aria-controls');expect(controls).toBeTruthy();await expect(page.locator('[id="'+controls+'"]')).toHaveCount(1);
   await control.press('Escape');await expect(control).toBeFocused();
  }
 }
 expect(await page.locator('style[data-vite-dev-id]').evaluateAll(nodes=>nodes.some(n=>n.getAttribute('data-vite-dev-id')?.includes('/apps/design-system-authoring/frontend/src/')))).toBe(false);
});
test('text box size edits existing global height and padding settings with explicit saving',async({page})=>{
 await openDesign(page,'/forms?section=geometry');
 const input=page.locator('#controls-input');await expect(input).toBeVisible();
 await page.getByRole('slider',{name:'Minimum box height',exact:true}).fill('6');
 await page.getByRole('slider',{name:'Top and bottom padding',exact:true}).fill('0.5');
 await page.getByRole('slider',{name:'Start and end padding',exact:true}).fill('1.5');
 expect(await input.evaluate(n=>{const s=getComputedStyle(n);return {min:s.minHeight,block:s.paddingBlockStart,inline:s.paddingInlineStart};})).toEqual({min:'96px',block:'8px',inline:'24px'});
 await saveDesign(page);await page.reload();await waitForDesign(page);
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
 await openDesign(page,'/forms?section=textArea');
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
 await saveDesign(page);await page.reload();await waitForDesign(page);
 await expect(page.getByRole('combobox',{name:'Drag corner to resize',exact:true})).toHaveValue('both');
});
test('textarea manual resizing remains continuous with auto-grow enabled',async({page})=>{
 await openDesign(page,'/forms?section=textArea');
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
 await openDesign(page,'/forms?section=textArea');
 const area=page.locator('#controls-textarea');
 await expect(area).toBeVisible();const initial=(await area.boundingBox())!.height;
 await page.getByRole('checkbox',{name:'Grow height with text',exact:true}).check();
 await area.fill(Array(40).fill('A line of useful notes.').join('\n'));
 expect((await area.boundingBox())!.height).toBeGreaterThan(initial);
 const bounded=await area.evaluate(n=>({height:n.getBoundingClientRect().height,max:parseFloat(getComputedStyle(n).maxHeight),scroll:n.scrollHeight,client:n.clientHeight}));
 expect(bounded.height).toBeLessThanOrEqual(bounded.max+.5);expect(bounded.scroll).toBeGreaterThan(bounded.client);
 await area.fill('Short note');expect((await area.boundingBox())!.height).toBeCloseTo(initial,0);
 await saveDesign(page);
 await page.getByRole('link',{name:'Simple Select',exact:true}).click();
 const trigger=page.locator('#controls-select');await trigger.click();
 await trigger.press('End');await trigger.press('Enter');await expect(trigger).toHaveText('Community');
 await trigger.click();await trigger.press('Home');await trigger.press('Escape');await expect(trigger).toHaveText('Community');
 await page.getByRole('checkbox',{name:'Search options',exact:true}).check();
 await trigger.click();const search=page.getByRole('combobox',{name:'Search Text',exact:true});
 await search.fill('team');await expect(page.locator('#controls-select-list [role=option]')).toHaveCount(1);
 await search.press('ArrowDown');await search.press('Enter');await expect(trigger).toHaveText('Team');await expect(trigger).toBeFocused();
 await saveDesign(page);
 await page.reload();await waitForDesign(page);await expect(page.getByRole('checkbox',{name:'Search options',exact:true})).toBeChecked();
 await expect(page.locator('#controls-select')).toHaveText('A considered beginning');
 await page.getByRole('link',{name:'Text Area',exact:true}).click();await expect(page.getByRole('checkbox',{name:'Grow height with text',exact:true})).toBeChecked();
});
test('global form settings, all-state gallery and exact viewport consume one portable field policy',async({page},info)=>{
 test.setTimeout(180000);page.setDefaultTimeout(15000);page.setDefaultNavigationTimeout(45000);
 await page.setViewportSize({width:2560,height:1440});await openDesign(page,'/forms?section=textField');
 await inspectControls(page);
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
 await expect(page.getByRole('textbox',{name:'Placeholder text',exact:true})).toHaveCount(0);
 await expect(page.locator('#controls-input')).toHaveAttribute('placeholder','A considered beginning');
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
  await selectChoice(page,'Theme',theme);
  await input.click();
  const active=await input.evaluate(n=>({paint:getComputedStyle(n.closest('.ds-field__body')!).backgroundColor,expected:getComputedStyle(n).getPropertyValue('--ds-field-active-surface').trim()}));
  expect(active.paint).toBe(rgb(active.expected));
  await page.getByRole('heading',{name:'Forms',level:1,exact:true}).click();
  const paints=await gallery.locator('input').evaluateAll(ns=>ns.map(n=>({ink:getComputedStyle(n).color,placeholder:getComputedStyle(n,'::placeholder').color,surface:getComputedStyle(n.closest('.ds-field__body')!).backgroundColor})));
  for(const paint of paints){expect(contrastRatio(hex(paint.ink),hex(paint.surface))).toBeGreaterThanOrEqual(4.5);expect(contrastRatio(hex(paint.placeholder),hex(paint.surface))).toBeGreaterThanOrEqual(4.5);}
 }
 await saveDesign(page);
 const saved=(await readSavedDesign(page)).fields!;
 expect(saved.layout).toMatchObject({minSpan:6,maxSpan:8,maxColumns:2,boxed:true});expect(saved).toMatchObject({borderStyle:'solid',borderWidth:'0.1875rem',insetEdge:true,labelPlacement:'replacement',sizes:{insetGap:.25,label:1.25,placeholder:.9,helper:.85}});
 expect(saved.colours.rest.border).toBeTruthy();expect(saved.colourSteps.rest.border).toBeLessThan(0);
 await inspectControls(page);
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');
 const rtl=await boxes.evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width};}));expect(rtl[0]!.width).toBeCloseTo(rtl[1]!.width,1);expect(rtl[0]!.width).toBeGreaterThanOrEqual(192);expect(rtl[0]!.x).toBeGreaterThan(rtl[1]!.x);
 await page.locator('.controls-card').screenshot({path:info.outputPath('controls-global-rtl.png')});
 await page.getByText('Viewport',{exact:true}).click();
 await page.getByRole('combobox',{name:'Viewport preset',exact:true}).selectOption('480x720');
 const frame=page.frameLocator('iframe[title="Layout viewport preview"]');
 await expect(frame.locator('#controls-input')).toHaveAttribute('placeholder','A considered beginning');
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
 expect((await readSavedDesign(page)).fields).toEqual(saved);await page.locator('header').first().scrollIntoViewIfNeeded();
 const scan=await new AxeBuilder({page}).analyze();await info.attach('controls-global-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
});

test('field foundation uses container-aware tracks, equal boxes, explicit overrides and saved-only portability',async({page,context},info)=>{
 test.setTimeout(180000);context.setDefaultTimeout(20000);await page.setViewportSize({width:3840,height:1600});await openDesign(page,'/controls');
 await inspectControls(page);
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
 expect((await readSavedDesign(page)).fields!).not.toHaveProperty('layout');
  await saveDesign(page);
 await page.getByRole('slider',{name:'Maximum span',exact:true}).fill('6');expect((await readSavedDesign(page)).fields?.layout?.maxSpan).toBe(12);await page.getByRole('slider',{name:'Maximum span',exact:true}).fill('12');await page.getByRole('slider',{name:'Minimum span',exact:true}).fill('12');await expect(boxes.first()).toHaveAttribute('data-span','12');
 await page.getByRole('checkbox',{name:'Last sample uses full-width override',exact:true}).check();await expect(boxes.last()).toHaveAttribute('data-span','24');positions=await geometry();expect(positions[3]!.width).toBeGreaterThan(positions[0]!.width*1.9);
 await page.locator('.controls-card').screenshot({path:info.outputPath('controls-foundation-wide.png')});
 const saved=(await readSavedDesign(page)).fields!;expect(saved.layout).toEqual({span:24,gap:'contentGap',minSpan:12,maxSpan:12,maxColumns:2});expect(JSON.stringify(saved)).not.toMatch(/outlines|Sample fields|Choose a clear/);
 await inspectControls(page);await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');positions=await geometry();expect(positions[0]!.x).toBeGreaterThan(positions[1]!.x);await page.getByRole('button',{name:'Hide menu',exact:true}).click();await page.getByRole('button',{name:'Hide settings',exact:true}).click();
 // The reading budget includes column gaps, not only nominal track fractions.
 await page.setViewportSize({width:400,height:720});await expect(boxes.first()).toHaveAttribute('data-span','24');positions=await geometry();expect(positions[0]!.width).toBeGreaterThanOrEqual(192);expect(positions[1]!.y).toBeGreaterThan(positions[0]!.y);expect(positions[1]!.width).toBeCloseTo(positions[0]!.width,1);
 await page.setViewportSize({width:320,height:720});await expect(boxes.first()).toHaveAttribute('data-span','24');positions=await geometry();expect(positions[1]!.y).toBeGreaterThan(positions[0]!.y);expect(positions[1]!.width).toBeCloseTo(positions[0]!.width,1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await page.setViewportSize({width:1440,height:1000});await openDesign(page,'/showcase');await page.getByRole('button',{name:'Hide menu',exact:true}).click();await page.getByRole('button',{name:'Hide settings',exact:true}).click();const form=page.getByRole('form',{name:'Create a project demo',exact:true});await expect(form.locator('.ds-field-box').first()).toHaveAttribute('data-span','12');
 await form.getByRole('button',{name:'Create project',exact:true}).click();await expect(form.getByRole('textbox',{name:'Project name (required)',exact:true})).toHaveAttribute('aria-invalid','true');
 await page.close();const fresh=await context.newPage();try{await openDesign(fresh,'/controls');await expect(fresh.locator('.controls-card .ds-field-box')).toHaveAttribute('data-span','12');}finally{await fresh.close();}
});
test('text field foundation preserves native states and readable theme text with narrow RTL spacing overrides',async({page},info)=>{
 test.setTimeout(180000);page.setDefaultTimeout(20000);await openDesign(page,'/controls');await inspectControls(page);await page.getByRole('button',{name:'Edit',exact:true}).click();
 const input=page.getByRole('main').getByRole('textbox',{name:'Text',exact:true});
 await input.fill('A long entered value that stays available while the input scrolls naturally.');
 for(const theme of ['light','dark','desert']){
  await selectChoice(page,'Theme',theme);
  for(const state of ['default','error','disabled','readOnly']){
   await page.getByRole('combobox',{name:'Specimen state',exact:true}).selectOption(state);
   await expect(input).toHaveValue('A long entered value that stays available while the input scrolls naturally.');
   if(state==='error'){await expect(input).toHaveAttribute('aria-invalid','true');await expect(input).toHaveAttribute('aria-describedby',/controls-input-error/);}
   if(state==='disabled')await expect(input).toBeDisabled();else await expect(input).toBeEnabled();
   if(state==='readOnly')await expect(input).toHaveAttribute('readonly','');
   const paints=await input.evaluate(n=>{const s=getComputedStyle(n);return {text:s.color,surface:getComputedStyle(n.closest('.ds-field__body')??n).backgroundColor,placeholder:getComputedStyle(n,'::placeholder').color};});
   const hex=(rgb:string)=>'#'+rgb.match(/\d+(?:\.\d+)?/g)!.slice(0,3).map(n=>Math.round(Number(n)).toString(16).padStart(2,'0')).join('');
   expect(contrastRatio(hex(paints.text),hex(paints.surface)),theme+' '+state+' text').toBeGreaterThanOrEqual(4.5);
   expect(contrastRatio(hex(paints.placeholder),hex(paints.surface)),theme+' '+state+' placeholder').toBeGreaterThanOrEqual(4.5);
  }
 }
 await page.getByRole('combobox',{name:'Specimen state',exact:true}).selectOption('error');
 await page.getByRole('link',{name:'Text Area',exact:true}).click();
 await page.getByRole('textbox',{name:'Error text',exact:true}).fill('Explain the problem fully, with instructions that remain visible even when they span many lines.');
 await page.getByRole('link',{name:'Text Field',exact:true}).click();
 await page.getByRole('combobox',{name:'Reading direction',exact:true}).selectOption('rtl');await page.getByRole('button',{name:'Hide menu',exact:true}).click();await page.getByRole('button',{name:'Hide settings',exact:true}).click();await page.setViewportSize({width:320,height:720});await page.addStyleTag({content:'html{font-size:200%}.controls-workbench{line-height:1.5;letter-spacing:.12em;word-spacing:.16em}.controls-workbench p{margin-block-end:2em}'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);await expect(input).toBeVisible();
 const allocation=await page.locator('[data-shell-slot="main"]').filter({has:page.locator('#controls-content')}).last().evaluate(n=>({height:n.clientHeight,viewport:innerHeight,top:n.getBoundingClientRect().top,chrome:[...document.querySelectorAll('header,[aria-label="Design system actions"],.ds-bar-anchor,.ds-bar-surface,.ds-navigation-surface')].map(node=>({tag:node.tagName,class:node.className,height:node.getBoundingClientRect().height})),ancestors:[...document.querySelectorAll('.ds-side-panel-frame')].map(node=>({height:node.getBoundingClientRect().height,min:getComputedStyle(node).minBlockSize,max:getComputedStyle(node).maxBlockSize}))}));
 expect(allocation.height,JSON.stringify(allocation)).toBeGreaterThanOrEqual(200);
 await page.keyboard.press('Tab');await input.focus();await expect(input).toBeFocused();await expect(input).toBeInViewport({ratio:1});
 expect(await input.evaluate(n=>n.clientWidth)).toBeGreaterThanOrEqual(120);
 const scan=await new AxeBuilder({page}).analyze();await info.attach('controls-foundation-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
 await page.screenshot({path:info.outputPath('controls-foundation-rtl.png'),fullPage:true});
});

const paintChecks:readonly (readonly [string,string,ColourRole])[]=[
 ['.controls-workbench','background-color','surface.page'],['.controls-card','background-color','surface.raised'],['.controls-card','color','text.primary'],['.controls-card','border-top-color','border.control'],['#controls-input','background-color','surface.raised'],['#controls-input','color','text.primary'],['.controls-edit','background-color','action.secondary.background'],['.controls-edit','color','action.secondary.foreground'],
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
  await openDesign(page,'/controls');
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
  await expect(page.getByRole('button',{name:'Show settings',exact:true})).toHaveAttribute('aria-expanded','false');
  await expect(main.getByRole('button',{name:'Edit',exact:true})).toHaveAttribute('aria-expanded','false');
  await expect(page.getByRole('complementary',{name:'Properties panel',exact:true})).toHaveCount(0);
  await expect(page.getByRole('link', {name:'Forms', exact:true})).toHaveAttribute('aria-current','page');

  await input.focus();
  await page.keyboard.type('Start with the basics.');
  await expect(input).toHaveValue('Start with the basics.');
  await page.getByRole('button',{name:'Hide menu',exact:true}).click();await page.setViewportSize({width:320,height:640});
  await expect(input).toBeVisible();
  expect(await main.evaluate(element=>element.scrollWidth<=element.clientWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('Controls card and chrome consume selected design roles across page-wide inspection themes',async({page})=>{
 await openDesign(page,'/controls');await page.getByRole('button',{name:'Edit',exact:true}).click();const template=validateDesignSettings(productTemplate);
 for(const theme of ['light','dark','desert'] as const){await selectChoice(page,'Theme',theme);const roles=resolveRuntimeColours(template.colours!,theme).roles;await expect(page.locator('.controls-workbench')).toHaveAttribute('data-ds-colour-theme',theme);await expectDesignPaint(page,roles);await page.locator('#controls-input').focus();expect(await page.locator('#controls-input').evaluate(node=>getComputedStyle(node).outlineColor)).toBe(rgb(roles['focus.ring']));}
 await chooseDesign(page,'design-two');await expect.poll(()=>page.locator('.controls-workbench').evaluate(node=>node.closest('[data-ds-design]')?.getAttribute('data-ds-design'))).toBe('design-two');await expect(page.locator('.controls-workbench')).toHaveAttribute('data-ds-colour-theme','desert');await expect(page.locator('.controls-workbench')).toHaveAttribute('data-ds-colour-primary','#EB7E00');
});

test('floating and disappearing labels preview, save and retain native names',async({page})=>{
 await openDesign(page,'/forms?section=textField');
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
 await saveDesign(page);
 const saved=(await readSavedDesign(page)).fields!;
 expect(saved).toMatchObject({floatingLabel:true,floatingLabelDuration:240,floatingLabelScale:.8,disappearingLabel:true});
 await page.reload({waitUntil:'domcontentloaded'});await page.getByRole('link',{name:'Label behaviour',exact:true}).click();
 await expect(page.getByRole('checkbox',{name:'Floating label',exact:true})).toBeChecked();
 await expect(page.getByRole('slider',{name:'Floating resize amount',exact:true})).toHaveValue('20');
 await expect(page.getByRole('checkbox',{name:'Disappear label when editing or filled',exact:true})).toBeChecked();
});

test('click-focus inspection preserves governed field rings and keyboard focus',async({page})=>{
 await openDesign(page,'/controls');await inspectControls(page);const input=page.locator('#controls-input'),toggle=page.getByRole('checkbox',{name:'Show focus rings on click',exact:true}),edit=page.getByRole('button',{name:'Edit',exact:true}),outline=(element:typeof input)=>element.evaluate(node=>getComputedStyle(node).outlineStyle);
 // A few real keystrokes exercise editing focus without making this ring test a typing-throughput benchmark.
 await expect(toggle).not.toBeChecked();await input.click();await expect.poll(()=>outline(input)).toBe('solid');await input.pressSequentially('Edit');await expect(input).toHaveValue('Edit');await expect(input).toBeFocused();await input.press('ArrowLeft');await expect.poll(()=>outline(input)).toBe('solid');
 await edit.click();await expect.poll(()=>outline(edit)).toBe('none');
 await toggle.check();await input.click();await expect.poll(()=>outline(input)).toBe('solid');await edit.click();await expect.poll(()=>outline(edit)).toBe('solid');
 await toggle.uncheck();await edit.click();await expect.poll(()=>outline(edit)).toBe('none');await input.click();await expect.poll(()=>outline(input)).toBe('solid');await input.press('Tab');await expect(edit).toBeFocused();await expect.poll(()=>outline(edit)).toBe('solid');
});

test('Controls uses the shared side-menu and side-panel shell with retained input and mobile dismissal',async({page})=>{
 await openDesign(page,'/controls');const menu=page.locator('#controls-menu'),panel=page.locator('#controls-settings'),main=page.locator('#controls-content'),edit=main.getByRole('button',{name:'Edit',exact:true}),input=main.getByRole('textbox',{name:'Text',exact:true});
 const shells=page.locator('[data-ds-shell="side-panel"]');await expect(shells).toHaveCount(2);for(const shell of await shells.all())await expect(shell).toHaveAttribute('data-shell-layout-version','4');expect((await readSavedDesign(page)).shells).not.toHaveProperty('controls-demo');
 await edit.click();await expect(edit).toHaveAttribute('aria-expanded','true');await expect(panel.getByRole('heading',{name:'Text Field settings',exact:true})).toBeFocused();await expect(menu).toBeVisible();await expect(panel).toBeVisible();
 const [left,content,right]=await Promise.all([menu,main,panel].map(node=>node.boundingBox()));expect(left!.x+left!.width).toBeLessThanOrEqual(content!.x+1);expect(content!.x+content!.width).toBeLessThanOrEqual(right!.x+1);const initial=content!.width;
 await input.fill('Keep this input');await panel.getByRole('button',{name:'Close text field settings',exact:true}).click();await expect(panel).not.toBeVisible();await expect(page.getByRole('button',{name:'Show settings',exact:true})).toBeFocused();await expect(edit).toHaveAttribute('aria-expanded','false');await expect(input).toHaveValue('Keep this input');expect((await main.boundingBox())!.width).toBeGreaterThan(initial);
 await edit.focus();await edit.press('Enter');await expect(panel).toBeVisible();await expect(input).toHaveValue('Keep this input');await expect(panel.getByRole('group',{name:'Text field CSS',exact:true})).toBeVisible();await panel.getByRole('button',{name:'Close text field settings',exact:true}).click();
 await page.setViewportSize({width:320,height:640});const mobile=page.locator('dialog#controls-menu[open]');await expect(mobile).toBeVisible();expect(await mobile.evaluate(node=>node.matches(':modal'))).toBe(true);await mobile.getByRole('button',{name:'Close forms',exact:true}).click();await expect(input).toBeVisible();await expect(input).toHaveValue('Keep this input');expect(await page.locator('html').evaluate(node=>node.scrollWidth-node.clientWidth)).toBeLessThanOrEqual(1);
});
test('Slider section shows stepped and smooth native sliders that line up and respond to the keyboard',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await openDesign(page,'/forms?section=slider');
 const main=page.locator('.controls-main');
 await expect(page.getByRole('link',{name:'Slider',exact:true})).toHaveAttribute('aria-current','page');
 const stepped=main.getByRole('slider',{name:'Text',exact:true});
 await expect(stepped).toHaveAttribute('aria-valuetext','Good');
 await expect(main.locator('.ds-slider__mark')).toHaveCount(5);
 await stepped.focus();await page.keyboard.press('ArrowRight');
 await expect(stepped).toHaveAttribute('aria-valuetext','Very good');
 await expect(main.locator('.ds-slider__value').first()).toHaveText('Very good');
 // The fill ends, and the fourth mark sits, at the thumb centre for value 4 of 1–5.
 const geometry=await main.locator('.ds-slider').first().evaluate(slider=>{
  const box=(selector:string)=>slider.querySelector(selector)!.getBoundingClientRect();
  const control=box('.ds-slider__control'),fill=box('.ds-slider__fill'),mark=slider.querySelectorAll('.ds-slider__mark')[3]!.getBoundingClientRect();
  const thumb=parseFloat(getComputedStyle(slider).getPropertyValue('--ds-slider-thumb-size'))*parseFloat(getComputedStyle(document.documentElement).fontSize);
  return {expected:control.left+thumb/2+(control.width-thumb)*.75,fillEnd:fill.right,markCentre:mark.left+mark.width/2,labels:[...slider.querySelectorAll('.ds-slider__step-label')].map(label=>{const r=label.getBoundingClientRect();return {left:r.left,right:r.right};}),control:{left:control.left,right:control.right}};
 });
 expect(Math.abs(geometry.fillEnd-geometry.expected)).toBeLessThan(1.5);
 expect(Math.abs(geometry.markCentre-geometry.expected)).toBeLessThan(1.5);
 for(const label of geometry.labels){expect(label.left).toBeGreaterThanOrEqual(geometry.control.left-.5);expect(label.right).toBeLessThanOrEqual(geometry.control.right+.5);}
 await inspectControls(page);
 await page.getByLabel('Sample fields',{exact:true}).fill('2');
 const smooth=main.getByRole('slider',{name:'Text 2',exact:true});
 await expect(smooth).toHaveAttribute('step','any');await expect(smooth).toHaveAttribute('aria-valuetext','40%');
 await expect(main.locator('.ds-slider').nth(1).locator('.ds-slider__mark')).toHaveCount(0);
 await page.getByText('All states — slider',{exact:true}).click();
 const gallery=page.getByRole('group',{name:'Slider state gallery'}).or(page.getByLabel('Slider state gallery',{exact:true}));
 await expect(gallery.getByRole('slider')).toHaveCount(3);
 await expect(gallery.getByRole('slider').nth(1)).toHaveAttribute('aria-invalid','true');
 await expect(gallery.getByRole('slider').nth(2)).toBeDisabled();
 const scan=await new AxeBuilder({page}).include('.controls-main').analyze();await info.attach('slider-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
 expect(errors).toEqual([]);
});
test('Slider settings panel changes the shared slider samples live and restores defaults',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await openDesign(page,'/forms?section=slider');
 const main=page.locator('.controls-main'),panel=page.locator('#controls-settings');
 if(!await panel.isVisible())await page.getByRole('button',{name:'Edit',exact:true}).click();
 const sample=main.locator('.ds-slider').first();
 // Default track dots are rings at least 8px wide, so they stay visible on a thin track.
 const dot=await sample.locator('.ds-slider__mark').first().evaluate(mark=>{const style=getComputedStyle(mark);return {width:mark.getBoundingClientRect().width,border:parseFloat(style.borderTopWidth)};});
 expect(dot.width).toBeGreaterThanOrEqual(7.9);expect(dot.border).toBeGreaterThan(0);
 await selectChoice(page,'Step marks','segment');
 await expect(sample.locator('.ds-slider__segment')).toHaveCount(4);await expect(sample.locator('.ds-slider__mark')).toHaveCount(0);
 await selectChoice(page,'Step text shown','all');
 await expect(sample.locator('.ds-slider__step-label')).toHaveCount(5);
 await selectChoice(page,'Selected step text','bubble');
 await expect(sample).toHaveAttribute('data-ds-slider-selected','bubble');
 await selectChoice(page,'Current value display','thumb');
 await expect(sample.locator('.ds-slider__bubble')).toHaveText('Good');await expect(main.locator('.ds-slider__value')).toHaveCount(0);
 const thumb=panel.getByRole('slider',{name:'Thumb size',exact:true});
 await thumb.focus();await page.keyboard.press('ArrowRight');
 await expect(thumb).toHaveAttribute('aria-valuetext','1.375 rem');
 await expect.poll(()=>sample.evaluate(node=>getComputedStyle(node).getPropertyValue('--ds-slider-thumb-size').trim())).toBe('1.375rem');
 await selectChoice(page,'Thumb shape','bar');
 await expect(sample).toHaveAttribute('data-ds-slider-thumb','bar');
 await panel.getByRole('checkbox',{name:'Fill the track up to the thumb',exact:true}).click();
 await expect(sample).toHaveAttribute('data-ds-slider-fill','false');
 const scan=await new AxeBuilder({page}).analyze();await info.attach('slider-settings-axe.json',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
 await panel.getByRole('button',{name:'Restore default slider settings',exact:true}).click();
 await expect(sample).toHaveAttribute('data-ds-slider-marks','dot');await expect(sample).toHaveAttribute('data-ds-slider-fill','true');await expect(sample.locator('.ds-slider__step-label')).toHaveCount(2);
 expect(errors).toEqual([]);
});
