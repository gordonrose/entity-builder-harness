import {test,expect} from '@playwright/test';
import {installDesignAuthoring,chooseTheme,saveDesign} from './fixtures/design-authoring';

test.beforeEach(async({page})=>{await installDesignAuthoring(page);});
test('governed Save, navigation, working drafts and design selection preserve isolated palettes',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/colour');await expect(page.getByRole('button',{name:'Save design system',exact:true})).toBeEnabled();
 const primary=page.locator('#composer-group-primary').getByRole('button',{name:/^Primary source #/});
 await primary.click();await page.getByRole('textbox',{name:'Primary HEX',exact:true}).fill('#224466');await page.getByRole('button',{name:'Apply primary',exact:true}).click();await saveDesign(page);
 await page.goto('/showcase');await expect(page.getByRole('combobox',{name:'Design system',exact:true})).toHaveAttribute('title','Design one');
 const scope=page.locator('#showcase-title'),value=()=>scope.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-action-primary-background').trim());await expect.poll(value).toBe('#224466');
 await page.goto('/colour');await expect(primary).toContainText('#224466');await primary.click();await page.getByRole('textbox',{name:'Primary HEX',exact:true}).fill('#990033');await page.getByRole('button',{name:'Apply primary',exact:true}).click();await chooseTheme(page,'dark');
 await expect(page.getByTestId('colour-specimen')).toHaveAttribute('data-ds-colour-theme','dark');await page.goto('/showcase');await expect.poll(value).toBe('#990033');await expect.poll(()=>scope.evaluate(n=>n.closest('[data-ds-colour-theme]')?.getAttribute('data-ds-colour-theme'))).toBe('dark');
 await page.goto('/colour');await expect(primary).toContainText('#990033');await saveDesign(page);await page.reload();await expect(primary).toContainText('#990033');await chooseTheme(page,'light');
 const design=page.getByRole('combobox',{name:'Design system',exact:true});await design.click();await page.getByRole('option',{name:'Design two',exact:true}).click();await expect(primary).not.toContainText('#990033');
 await design.click();await page.getByRole('option',{name:'Design one',exact:true}).click();await expect(primary).toContainText('#990033');await page.reload();await expect(primary).toContainText('#990033');expect(errors).toEqual([]);
});
test('Showcase does not load the named-colour collection or composer editor',async({page})=>{
 const requests:string[]=[];page.on('request',r=>requests.push(r.url()));await page.goto('/showcase');await expect(page.locator('#showcase-title')).toBeVisible();expect(requests.filter(url=>/NamedColoursPage|ComposerRoute|named-colours.*json|palette-index/.test(url))).toEqual([]);
});
