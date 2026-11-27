import {readFileSync} from 'node:fs';
import {expect,type Page} from '@playwright/test';
import type {DesignSettings} from '@kanbien/design-system-contracts/design-system';

// A per-test server substitute. Requests never reach a developer's saved data.
export async function installDesignAuthoring(page:Page){
 const template=JSON.parse(readFileSync(new URL('../../../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8')) as DesignSettings;
 const systems=new Map(['design-one','design-two'].map(id=>[id,{designSystemId:id,revision:1,settings:{...structuredClone(template),source:{...template.source,designId:id}}}]));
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
export async function chooseTheme(page:Page,value:string){
 await page.getByRole('combobox',{name:'Theme',exact:true}).click();
 await page.getByRole('option',{name:value==='light'?'Default':value==='dark'?'Dark':'Desert',exact:true}).click();
}
export async function saveDesign(page:Page){
 const response=page.waitForResponse(r=>r.url().includes('/authoring/design-systems/')&&r.request().method()==='PUT');
 await page.getByRole('button',{name:'Save design system',exact:true}).click();
 expect((await response).status()).toBe(200);
 await expect(page.getByRole('status').filter({hasText:/^Version /})).toBeVisible();
}
