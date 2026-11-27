import {test, expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {defaultDropdownSettings} from '@kanbien/design-system';

test('The previous Fields URL opens the same shared text-input starting point', async ({page}) => {
  test.setTimeout(90000);
  await page.goto('/fields');
  await expect(page.getByRole('main').getByRole('textbox', {name:'Text', exact:true})).toBeVisible({timeout:30000});
  await expect(page.locator('.controls-main').locator('input,textarea,select,button')).toHaveCount(2);
  await expect(page.getByRole('combobox',{name:'Design section',exact:true})).toContainText('Forms');
  await expect(page.getByRole('link', {name:'Fields', exact:true})).toHaveCount(0);
});

test('top menus use governed Simple Select appearance, allocation and navigation',async({page})=>{
  test.setTimeout(90000);
  const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  const initial=JSON.parse(readFileSync(new URL('../../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8'));
  const first={id:'design-one',label:'First saved system'},second={id:'design-two',label:'Second saved system'};
  const settings=(id:string)=>({...initial,fields:{...initial.fields,
    layout:{span:24 as const,gap:'controlGap' as const,minSpan:id===first.id?8 as const:16 as const,maxSpan:24 as const,maxColumns:3 as const},
    elements:{...initial.fields.elements,select:{radius:id===first.id?'1rem':'0.75rem',borderWidth:'0.125rem',sizes:{minHeight:4},
      dropdown:{...defaultDropdownSettings,search:true,rowLines:3 as const}}},
  }});
  await page.route('**/authoring/design-systems**',async route=>{
    const id=new URL(route.request().url()).pathname.split('/')[3];
    await route.fulfill({json:id?{designSystemId:id,revision:1,settings:settings(id)}:[first,second].map(({id,label})=>({id,label}))});
  });
  await page.goto('/forms?section=simpleSelect');
  await expect(page.getByRole('button',{name:'Save design system',exact:true})).toBeEnabled({timeout:30000});
  const nav=page.getByRole('navigation',{name:'Design specimens',exact:true});
  const section=nav.getByRole('button',{name:'Design section',exact:true}),system=nav.getByRole('button',{name:'Design system',exact:true});
  const assertButtonRow=async()=>{const save=(await nav.getByRole('button',{name:'Save design system',exact:true}).boundingBox())!,publish=(await nav.getByRole('button',{name:'Publish',exact:true}).boundingBox())!;expect(Math.abs(save.y-publish.y)).toBeLessThan(1);expect(publish.x).toBeGreaterThan(save.x);expect(publish.x+publish.width).toBeLessThanOrEqual(page.viewportSize()!.width);};
  await assertButtonRow();
  const metrics=async()=>nav.locator('.ds-simple-select__trigger').evaluateAll(nodes=>nodes.map(node=>{
    const css=getComputedStyle(node),box=node.closest('.ds-field-box')!,grid=box.parentElement!;
    const tracks=getComputedStyle(grid).gridTemplateColumns.split(/\s+/).map(Number.parseFloat),minimum=Number(box.getAttribute('data-field-min-span'));
    const gap=(grid.getBoundingClientRect().width-tracks.reduce((a,b)=>a+b,0))/23;
    return {radius:css.borderRadius,border:css.borderTopWidth,minHeight:css.minHeight,span:Number((box as HTMLElement).style.getPropertyValue('--ds-item-span')),
      minimumWidth:tracks.slice(0,minimum).reduce((a,b)=>a+b,0)+gap*(minimum-1),
      minimum:Number(box.getAttribute('data-field-min-span')),width:box.getBoundingClientRect().width,grid:grid.getBoundingClientRect().width};
  }));
  await expect.poll(async()=>(await metrics()).map(m=>m.minimum)).toEqual([8,8]);
  const reference=await page.locator('#controls-select').evaluate(node=>{const css=getComputedStyle(node);return {radius:css.borderRadius,border:css.borderTopWidth,minHeight:css.minHeight};});
  for(const actual of await metrics()){
    expect({radius:actual.radius,border:actual.border,minHeight:actual.minHeight}).toEqual(reference);
    expect(actual.radius).toBe('16px');expect(actual.border).toBe('2px');expect(actual.minHeight).toBe('64px');
    expect(actual.span).toBeGreaterThanOrEqual(actual.minimum);
    expect(actual.width).toBeGreaterThanOrEqual(actual.minimumWidth-1);
  }
  await page.getByLabel('Minimum row height',{exact:true}).selectOption('2');
  await expect.poll(()=>nav.locator('.ds-simple-select').evaluateAll(nodes=>nodes.map(node=>(node as HTMLElement).style.getPropertyValue('--ds-dropdown-row-lines')))).toEqual(['2','2']);
  await section.click();await expect(page.getByRole('combobox',{name:'Search Design section',exact:true})).toBeVisible();
  await expect(page.getByRole('listbox',{name:'Design section',exact:true}).getByRole('option')).toHaveCount(5);
  await expect(page.getByRole('option',{name:'Showcase',exact:true})).toHaveCount(0);
  await page.keyboard.press('Escape');await expect(section).toBeFocused();
  await system.click();await page.getByRole('option',{name:second.label,exact:true}).click();
  await expect.poll(async()=>(await metrics()).map(m=>m.minimum)).toEqual([16,16]);
  for(const actual of await metrics()){expect(actual.radius).toBe('12px');expect(actual.span).toBeGreaterThanOrEqual(16);}
  await page.setViewportSize({width:390,height:900});
  await expect.poll(async()=>(await metrics()).map(m=>m.span)).toEqual([24,24]);
  await expect.poll(()=>nav.evaluate(node=>node.scrollWidth<=node.clientWidth)).toBe(true);
  await assertButtonRow();
  await section.click();await page.getByRole('option',{name:'Colour',exact:true}).click();await expect(page).toHaveURL(/\/colour$/);
  await expect(page.getByRole('button',{name:'Save design system',exact:true})).toBeEnabled({timeout:30000});
  await expect(page.getByRole('button',{name:'Design system',exact:true})).toContainText(second.label);
  expect(errors).toEqual([]);
});
