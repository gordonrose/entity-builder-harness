import {readFileSync} from 'node:fs';
import {test as base,expect,type Page,type BrowserContext,type FrameLocator} from '@playwright/test';
import type {DesignSettings} from '@kanbien/design-system-contracts/design-system';
export {expect};
export type {Page,Locator,FrameLocator} from '@playwright/test';
type SavedDesign={designSystemId:string;revision:number;settings:DesignSettings|null};

// A per-test server substitute. Requests never reach a developer's saved data.
export async function installDesignAuthoring(page:Page|BrowserContext){
 const template=JSON.parse(readFileSync(new URL('../../../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8')) as DesignSettings;
 const systems=new Map<string,SavedDesign>([
  ['design-one',{designSystemId:'design-one',revision:1,settings:template}],
  ['design-two',{designSystemId:'design-two',revision:0,settings:null}],
 ]);
 await page.route('**/authoring/design-systems**',async route=>{
  const request=route.request(),id=new URL(request.url()).pathname.split('/')[3],saved=systems.get(id!);
  if(request.method()==='GET')return route.fulfill({json:id?saved:[{id:'design-one',label:'Design one'},{id:'design-two',label:'Design two'}]});
  if(request.method()!=='PUT'||!saved)return route.fulfill({status:405,json:{error:'fixture-operation-not-supported'}});
  const input=request.postDataJSON();
  if(input.expectedRevision!==saved.revision)return route.fulfill({status:409,json:{error:'fixture-revision-conflict'}});
  const next={...saved,revision:saved.revision+1,settings:input.settings as DesignSettings};systems.set(id!,next);
  return route.fulfill({json:next});
 });
 return systems;
}
// Context routing also covers fresh tabs and embedded preview documents.
export const test=base.extend<{savedDesigns:Map<string,SavedDesign>}>({
 savedDesigns:[async({context},use)=>{await use(await installDesignAuthoring(context));},{auto:true}],
});
export async function chooseTheme(page:Page,value:string){
 const control=page.getByRole('combobox',{name:'Theme',exact:true}).or(page.getByRole('button',{name:'Theme',exact:true}));
 if(await control.evaluate(node=>node.tagName==='SELECT')){await control.selectOption(value);return;}
 await control.click();
 await page.getByRole('option',{name:value==='light'?'Default':value==='dark'?'Dark':'Desert',exact:true}).click();
}
export async function chooseDesign(page:Page,id:string){
 const control=page.getByRole('combobox',{name:'Design system',exact:true}).or(page.getByRole('button',{name:'Design system',exact:true}));
 await control.click();await page.getByRole('option',{name:id==='design-one'?'Design one':'Design two',exact:true}).click();await waitForDesign(page);
}
/** Exercise either a native select or the same field's governed popup. */
export async function selectChoice(page:Page|FrameLocator,name:string,value:string){
 const control=page.getByRole('combobox',{name,exact:true}).or(page.getByRole('button',{name,exact:true}));
 await expect(control).toBeVisible();
 if(await control.evaluate(node=>node.tagName==='SELECT')){await control.selectOption(value);return;}
 const selected=await control.locator('..').locator('select option').evaluateAll((nodes,value)=>{const index=nodes.findIndex(node=>(node as HTMLOptionElement).value===value);return index>0?{index:index-1,label:nodes[index]!.textContent}:null;},value);
 if(!selected?.label)throw Error('Unknown choice '+value+' for '+name);
 await control.click();const option=page.getByRole('listbox',{name,exact:true}).locator('[role="option"][data-option-index="'+selected.index+'"]');await expect(option).toContainText(selected.label);await option.click();
}
/** Read the mock server baseline, not the live working-policy DOM attributes. */
export async function readSavedDesign(page:Page,id='design-one'){
 return page.evaluate(async id=>{const response=await fetch('/authoring/design-systems/'+id);if(!response.ok)throw Error('Saved design unavailable');return (await response.json()).settings as DesignSettings;},id);
}
export const waitForDesign=(page:Page)=>expect(page.getByRole('button',{name:'Save design system',exact:true,includeHidden:true})).toBeEnabled({timeout:30000});
export async function openDesign(page:Page,path:string){
 await page.goto(path,{waitUntil:'domcontentloaded'});await waitForDesign(page);
}
/** Dismiss the real catalogue menu, including its native narrow-screen dialog. */
export async function closeCatalogueMenu(page:Page){
 const trigger=page.getByRole('button',{name:'Hide menu',exact:true,includeHidden:true});
 if(!await trigger.count())return;
 const id=await trigger.getAttribute('aria-controls');
 const menu=page.locator('[id="'+id+'"]');
 if(await menu.evaluate(node=>node.matches('dialog:modal')))await menu.getByRole('button',{name:/^Close/}).first().click();
 else await trigger.click();
}
export async function saveDesign(page:Page){
 await waitForDesign(page);
 const response=page.waitForResponse(r=>r.url().includes('/authoring/design-systems/')&&r.request().method()==='PUT',{timeout:15000});
 await page.getByRole('button',{name:'Save design system',exact:true}).click();
 expect((await response).status()).toBe(200);
 await expect(page.getByRole('status').filter({hasText:/^Version /})).toBeVisible();
}
