import type {Page,Locator} from '@playwright/test';
/** Select paint and then its semantic alias, if several roles share that paint. */
export async function choosePaletteRole(scope:Page|Locator,part:string,role:string){
 const title=part[0]!.toUpperCase()+part.slice(1),picker=scope.getByRole('group',{name:part==='backdrop'?'Modal backdrop colour':title+' colour',exact:true}),combo=picker.getByRole('combobox',{name:new RegExp('^'+title+' colour','i')});
 await combo.click();
 await scope.getByRole('listbox',{name:title+' colours',exact:true}).locator(`[role="option"][data-colour-roles~="${role}"]`).click();
 const aliases=picker.locator('.palette-tone-source');
 if(await aliases.count()){
  if(await aliases.getAttribute('open')===null)await aliases.locator('summary').click();
  await aliases.getByRole('combobox',{name:'Follow design role',exact:true}).selectOption(role);
 }
 return picker;
}
