import {test,expect} from './fixtures/design-authoring';
import {chooseTheme,saveDesign,openDesign,waitForDesign} from './fixtures/design-authoring';

test('governed Save, navigation, working drafts and design selection preserve isolated palettes',async({page})=>{
 test.setTimeout(180000);
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await openDesign(page,'/colour');await expect(page.getByRole('button',{name:'Save design system',exact:true})).toBeEnabled();
 const primary=page.locator('#composer-group-primary').getByRole('button',{name:/^Primary source #/});
 await primary.click();await page.getByRole('textbox',{name:'Primary HEX',exact:true}).fill('#224466');await page.getByRole('button',{name:'Apply primary',exact:true}).click();await saveDesign(page);
 await openDesign(page,'/typography');await expect(page.getByRole('combobox',{name:'Design system',exact:true})).toHaveAttribute('title','Design one');
 const scope=page.locator('#typography-content'),value=()=>scope.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-action-primary-background').trim());await expect.poll(value).toBe('#224466');
 await openDesign(page,'/colour');await expect(primary).toContainText('#224466');await primary.click();await page.getByRole('textbox',{name:'Primary HEX',exact:true}).fill('#990033');await page.getByRole('button',{name:'Apply primary',exact:true}).click();await chooseTheme(page,'dark');
 await expect(page.getByTestId('colour-specimen')).toHaveAttribute('data-ds-colour-theme','dark');await openDesign(page,'/typography');await expect.poll(value).toBe('#990033');await expect.poll(()=>scope.evaluate(n=>n.closest('[data-ds-colour-theme]')?.getAttribute('data-ds-colour-theme'))).toBe('dark');
 await openDesign(page,'/colour');await expect(primary).toContainText('#990033');await saveDesign(page);await page.reload();await waitForDesign(page);await expect(primary).toContainText('#990033');await chooseTheme(page,'light');
 const design=page.getByRole('combobox',{name:'Design system',exact:true});await design.click();await page.getByRole('option',{name:'Design two',exact:true}).click();await expect(primary).not.toContainText('#990033');
 await design.click();await page.getByRole('option',{name:'Design one',exact:true}).click();await expect(primary).toContainText('#990033');await page.reload();await waitForDesign(page);await expect(primary).toContainText('#990033');expect(errors).toEqual([]);
});
test('Typography does not load the named-colour collection or composer editor',async({page},info)=>{
 test.setTimeout(90000);
 const requests:string[]=[],errors:string[]=[],pending=new Set<string>();
 page.on('request',r=>{requests.push(r.url());pending.add(r.url());});
 page.on('requestfinished',r=>pending.delete(r.url()));
 page.on('requestfailed',r=>{pending.delete(r.url());errors.push(r.url()+': '+r.failure()?.errorText);});
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 try{
  await openDesign(page,'/typography');await expect(page.locator('#typography-content')).toBeVisible();expect(requests.filter(url=>/NamedColoursPage|ComposerRoute|named-colours.*json|palette-index/.test(url))).toEqual([]);
  expect(errors).toEqual([]);
 }finally{await info.attach('typography-loading.json',{body:JSON.stringify({errors,pending:[...pending]},null,2),contentType:'application/json'});}
});
