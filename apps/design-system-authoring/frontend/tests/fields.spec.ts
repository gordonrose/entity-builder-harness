import {test,expect,openDesign,waitForDesign,selectChoice} from './fixtures/design-authoring';
import {readFileSync} from 'node:fs';
import {defaultDropdownSettings} from '@kanbien/design-system';

test('The previous Fields URL opens the same shared text-input starting point',async({page})=>{
 await openDesign(page,'/fields');
 await expect(page.getByRole('main').getByRole('textbox',{name:'Text',exact:true})).toBeVisible();
 await expect(page.locator('.controls-main').locator('input,textarea,select,button')).toHaveCount(2);
 await expect(page.getByRole('navigation',{name:'Design sections',exact:true}).getByRole('link',{name:'Forms',exact:true})).toHaveAttribute('aria-current','page');
 await expect(page.getByRole('link',{name:'Fields',exact:true})).toHaveCount(0);
});

test('top navigation and secondary selectors inherit governed appearance, sizing and navigation',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 const initial=JSON.parse(readFileSync(new URL('../../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8'));
 const first={id:'design-one',label:'First saved system'},second={id:'design-two',label:'Second saved system'};
 const settings=(id:string)=>({...initial,source:{...initial.source,designId:id},fields:{...initial.fields,elements:{...initial.fields.elements,select:{radius:id===first.id?'1rem':'0.75rem',borderWidth:'0.125rem',dropdown:{...defaultDropdownSettings,search:true,rowLines:3}}}}});
 await page.route('**/authoring/design-systems**',async route=>{
  const id=new URL(route.request().url()).pathname.split('/')[3];
  await route.fulfill({json:id?{designSystemId:id,revision:1,settings:settings(id)}:[first,second]});
 });
 await openDesign(page,'/forms?section=simpleSelect');
 const nav=page.getByRole('group',{name:'Design system actions',exact:true}),top=page.getByRole('navigation',{name:'Design sections',exact:true});
 const system=nav.getByRole('combobox',{name:'Design system',exact:true});
 const geometry=()=>nav.locator('.ds-simple-select__trigger').evaluateAll(nodes=>nodes.map(node=>{
  const surface=node.closest('.ds-field')?.querySelector('.ds-field__body')??node,rect=surface.getBoundingClientRect(),css=getComputedStyle(node);
  return {height:rect.height,font:css.fontSize,radius:css.getPropertyValue('--ds-field-radius').trim()};
 }));
 const balanced=async(radius:string)=>{
  await expect.poll(async()=>(await geometry()).map(m=>m.radius)).toEqual([radius,radius]);
  const buttons=await nav.getByRole('button',{name:/^(Save design system|Publish)$/}).evaluateAll(nodes=>nodes.map(node=>({height:node.getBoundingClientRect().height,font:getComputedStyle(node).fontSize})));
  expect(buttons).toHaveLength(2);
  for(const select of await geometry())for(const button of buttons){expect(select.height).toBeCloseTo(button.height,0);expect(select.font).toBe(button.font);}
 };
 await balanced('1rem');
 for(const id of ['theme','design-system'])await expect(nav.locator('[data-allocation-slot="'+id+'"]')).toHaveAttribute('data-allocation-span','4');
 await system.click();await expect(page.getByRole('combobox',{name:'Search Design system',exact:true})).toBeVisible();
 await expect(page.getByRole('listbox',{name:'Design system',exact:true}).getByRole('option')).toHaveCount(2);
 await page.keyboard.press('Escape');await expect(system).toBeFocused();
 await system.click();await page.getByRole('option',{name:second.label,exact:true}).click();await waitForDesign(page);await balanced('0.75rem');
 await page.getByRole('button',{name:'Hide menu',exact:true}).click();await page.getByRole('button',{name:'Hide settings',exact:true}).click();
 await page.setViewportSize({width:390,height:900});
 await expect(top.locator('.ds-top-nav')).toHaveAttribute('data-top-nav-overflow','true');
 await expect(top.getByRole('combobox',{name:'Design sections',exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await nav.getByRole('button',{name:'Publish',exact:true}).focus();await expect(nav.getByRole('button',{name:'Publish',exact:true})).toBeInViewport();
 await selectChoice(page,'Design sections','/colour');await expect(page).toHaveURL(/\/colour$/);await waitForDesign(page);
 await expect(page.getByRole('combobox',{name:'Design system',exact:true})).toContainText(second.label);expect(errors).toEqual([]);
});
