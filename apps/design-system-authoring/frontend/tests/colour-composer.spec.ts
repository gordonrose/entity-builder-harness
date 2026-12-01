import {test,expect,type Page} from './fixtures/design-authoring';
import AxeBuilder from '@axe-core/playwright';
import {resolveComposerPreview} from '@kanbien/colour-catalogue';
import type {ColourRole,ColourTheme} from '@kanbien/design-system/colour';
import {chooseTheme,saveDesign,openDesign,waitForDesign} from './fixtures/design-authoring';

const source=(page:Page,stage:string)=>page.locator('#composer-group-'+stage).getByRole('button',{name:new RegExp('^'+stage[0]!.toUpperCase()+stage.slice(1)+' source #')});
const colour=(page:Page,role:string)=>page.getByTestId('colour-specimen').evaluate((node,r)=>getComputedStyle(node).getPropertyValue('--ds-colour-'+r.replaceAll('.','-')).trim(),role);
const expectedPaint=async(page:Page,role:ColourRole,theme:ColourTheme='light')=>{const source=JSON.parse((await page.locator('#colour-content').getAttribute('data-ds-composer-source'))!);return resolveComposerPreview(source.primary,source.secondary,source.accent,theme,source.treatments[theme],source.neutral).roles[role];};
const ready=waitForDesign;
const back=(page:Page)=>page.getByRole('button',{name:'Back to colour settings',exact:true}).click();

test('colour groups cover every role once; Neutral persists through governed Save and working drafts survive navigation',async({page},info)=>{
 test.setTimeout(90000);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await openDesign(page,'/colour');await ready(page);
 await expect(page.locator('.composer-colour-group h3')).toHaveText(['Primary','Secondary','Accent','Neutral','Backgrounds','Surfaces','Statuses','Text']);
 await expect(page.locator('.composer-applied-role')).toHaveCount(28);
 expect(new Set(await page.locator('.composer-applied-role').evaluateAll(rows=>rows.map(row=>row.getAttribute('aria-label')))).size).toBe(28);
 const original=await colour(page,'surface.page'),accent=await colour(page,'accent.background');
 await source(page,'neutral').click();
 const input=page.getByRole('textbox',{name:'Neutral HEX',exact:true});await expect(input).toBeFocused();
 await input.fill('bad');await page.getByRole('button',{name:'Apply neutral',exact:true}).click();
 await expect(page.locator('#composer-primary-error')).toContainText('six-digit HEX');expect(await colour(page,'surface.page')).toBe(original);
 await input.fill('#B8A692');await page.getByRole('button',{name:'Apply neutral',exact:true}).click();
 await expect.poll(()=>colour(page,'surface.page')).not.toBe(original);const selected=await colour(page,'surface.page');expect(await colour(page,'accent.background')).toBe(accent);
 await page.keyboard.press('Escape');await expect(source(page,'neutral')).toBeFocused();
 const status=page.getByRole('article',{name:'status.success.background applied colour',exact:true});
 await status.getByRole('button',{name:'Lighten status.success.background by one step',exact:true}).click();await expect(status).toContainText('1 step lighter');
 const text=page.getByRole('button',{name:/^text.primary #[A-F0-9]{6} — edit variants$/});
 await text.click();await expect(page.locator('#composer-role-title')).toBeFocused();await back(page);await expect(text).toBeFocused();
 await saveDesign(page);await page.reload();await waitForDesign(page);await ready(page);
 await expect(source(page,'neutral')).toContainText('#B8A692');await expect(status).toContainText('1 step lighter');
 for(const theme of ['dark','desert','light']){await chooseTheme(page,theme);await expect(page.getByTestId('colour-specimen')).toHaveAttribute('data-ds-colour-theme',theme);}
 expect(await colour(page,'surface.page')).toBe(selected);
 await source(page,'neutral').click();await page.getByRole('button',{name:'Use theme Neutral default',exact:true}).click();
 await expect.poll(()=>colour(page,'surface.page')).toBe(original);
 // Reload retains unsaved working edits; it is not the retired local reset control.
 await page.reload();await waitForDesign(page);await ready(page);await expect.poll(()=>colour(page,'surface.page')).toBe(original);
 await openDesign(page,'/typography');await ready(page);
 await expect.poll(()=>page.locator('#typography-content').evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-surface-page').trim())).toBe(original);
 await openDesign(page,'/colour');await ready(page);await expect(source(page,'neutral')).toContainText('#808080');
 await info.attach('grouped-primary',{body:await page.locator('#composer-group-primary').screenshot(),contentType:'image/png'});expect(errors).toEqual([]);
});

test('applied tone scales preview, save, reload and follow source and theme independently',async({page},info)=>{
 await openDesign(page,'/colour');await ready(page);
 const controls=page.getByRole('article',{name:'accent.background applied colour',exact:true}).locator('[data-tone-role="accent.background"]');
 const value=()=>colour(page,'accent.background'),original=await value();
 await expect(controls.getByRole('group',{name:'accent.background tone scale',exact:true})).toBeVisible();
 await controls.getByRole('button',{name:'Lighten accent.background by one step',exact:true}).click();await expect.poll(value).not.toBe(original);
 const selected=await value();await expect(controls).toContainText('1 step lighter');await saveDesign(page);
 await page.reload();await waitForDesign(page);await ready(page);await expect.poll(value).toBe(selected);await expect(controls).toContainText('1 step lighter');
 await chooseTheme(page,'dark');await expect(controls.getByRole('button',{name:'Restore accent.background original tone',exact:true})).toBeDisabled();
 await chooseTheme(page,'light');await expect.poll(value).toBe(selected);
 await source(page,'accent').click();await page.getByRole('textbox',{name:'Accent HEX',exact:true}).fill('#226688');await page.getByRole('button',{name:'Apply accent HEX',exact:true}).click();
 await expect.poll(value).not.toBe(selected);const changed=await value();await expect(controls).toContainText('1 step lighter');await back(page);
 const unavailable=page.getByRole('article',{name:'surface.page applied colour',exact:true}).locator('.composer-tone-swatch[aria-disabled="true"]').first();
 const before=await page.getByTestId('colour-specimen').getAttribute('style');await expect(unavailable).toBeDisabled();await unavailable.focus();await page.keyboard.press('Space');expect(await page.getByTestId('colour-specimen').getAttribute('style')).toBe(before);
 await saveDesign(page);await openDesign(page,'/typography');await ready(page);
 await expect.poll(()=>page.locator('#typography-content').evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-accent-background').trim())).toBe(changed);
 await openDesign(page,'/colour');await ready(page);await expect.poll(value).toBe(changed);
 await controls.getByRole('button',{name:'Restore accent.background original tone',exact:true}).click();await expect.poll(value).toBe(await expectedPaint(page,'accent.background'));await expect(controls.getByRole('button',{name:'Restore accent.background original tone',exact:true})).toBeDisabled();
 await info.attach('applied-tones',{body:await page.screenshot(),contentType:'image/png'});
});

test('tone swatches support keyboard, RTL, narrow growth and three-theme contrast scans',async({page},info)=>{
 test.setTimeout(90000);await openDesign(page,'/colour');await ready(page);
 const row=page.getByRole('article',{name:'banner.background applied colour',exact:true}),restore=row.getByRole('button',{name:'Restore banner.background original tone',exact:true}),lighten=row.getByRole('button',{name:'Lighten banner.background by one step',exact:true});
 await lighten.focus();await page.keyboard.press('Enter');await expect(lighten).toBeFocused();await expect(restore).toBeEnabled();await restore.focus();await page.keyboard.press('Space');await expect(restore).toBeDisabled();
 for(const theme of ['light','dark','desert']){
  await chooseTheme(page,theme);const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze();
  await info.attach(`axe-tones-${theme}`,{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);
  if(scan.incomplete.length)info.annotations.push({type:'needs-review',description:`${theme}: ${scan.incomplete.map(r=>r.id).join(', ')}`});
 }
 await page.getByRole('button',{name:'Hide menu',exact:true}).click();await page.getByRole('button',{name:'Hide settings',exact:true}).click();
 await page.evaluate(()=>{document.documentElement.dir='rtl';});await page.setViewportSize({width:320,height:900});
 await page.addStyleTag({content:'html{font-size:200%!important}p{margin-block-end:2em!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}'});
 await page.locator('#colour-families').scrollIntoViewIfNeeded();expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);await expect(row).toBeVisible();
 await page.getByRole('article',{name:'accent.background applied colour',exact:true}).getByRole('button',{name:'Lighten accent.background by one step',exact:true}).click();await info.attach('applied-tones-narrow-rtl',{body:await row.screenshot(),contentType:'image/png'});
});

test('secondary and accent accept exact HEX overrides and reject invalid edits',async({page})=>{
 await openDesign(page,'/colour');await ready(page);await source(page,'secondary').click();
 const input=page.getByRole('textbox',{name:'Secondary HEX',exact:true});await input.fill('  abcdef  ');await page.getByRole('button',{name:'Apply secondary HEX',exact:true}).click();await expect(source(page,'secondary')).toContainText('#ABCDEF');
 await input.fill('#nothex');await page.getByRole('button',{name:'Apply secondary HEX',exact:true}).click();await expect(page.locator('#composer-secondary-error')).toContainText('six-digit HEX');await expect(source(page,'secondary')).toContainText('#ABCDEF');
 await source(page,'accent').click();await page.getByRole('textbox',{name:'Accent HEX',exact:true}).fill('#FF0088');await page.getByRole('textbox',{name:'Accent HEX',exact:true}).press('Enter');await expect(source(page,'accent')).toContainText('#FF0088');
 await expect(page.getByTestId('colour-accent')).toHaveCSS('background-color','rgb(255, 0, 136)');await source(page,'secondary').click();await expect(input).toHaveValue('#ABCDEF');
});

test('hue-family controls refresh suggestions independently without replacing selected colours',async({page})=>{
 await openDesign(page,'/colour');await ready(page);const original=await source(page,'secondary').textContent();await source(page,'secondary').click();
 await page.getByRole('combobox',{name:'Relationship flexibility',exact:true}).selectOption('180');await page.getByRole('combobox',{name:'Suggested hue family',exact:true}).selectOption('blue');
 await expect(page.getByRole('button',{name:/^Use secondary #/}).first()).toBeVisible();await expect(source(page,'secondary')).toHaveText(original!);
 await page.getByRole('button',{name:/^Use secondary #/}).first().click();await source(page,'accent').click();await expect(page.getByRole('combobox',{name:'Suggested hue family',exact:true})).toHaveValue('');
 await page.getByRole('combobox',{name:'Suggested hue family',exact:true}).selectOption('red');await source(page,'secondary').click();await expect(page.getByRole('combobox',{name:'Suggested hue family',exact:true})).toHaveValue('blue');
});

test('banner text is uniform and editable links paint across themes',async({page})=>{
 await openDesign(page,'/colour/composer');await ready(page);const specimen=page.getByTestId('colour-specimen'),link=page.getByRole('link',{name:'Explore the colour families',exact:true});
 await expect(page.getByTestId('banner-page-colour-word')).toHaveCount(0);await expect(page.getByRole('heading',{name:'Make space for what matters.',exact:true})).toBeVisible();
 const checkColours=async()=>{const expected=await specimen.evaluate(n=>getComputedStyle(n).getPropertyValue('--ds-colour-text-link').trim()),rgb=expected.slice(1).match(/../g)!.map(v=>parseInt(v,16));await expect(link).toHaveCSS('color',`rgb(${rgb.join(', ')})`);await expect(link).toHaveCSS('text-decoration-line','underline');};
 await checkColours();await page.getByRole('button',{name:/^text.link #[A-F0-9]{6} — edit variants$/}).click();const old=await link.evaluate(n=>getComputedStyle(n).color);
 await page.getByRole('button',{name:/^Ink shade #[A-F0-9]{6}$/}).click();expect(await link.evaluate(n=>getComputedStyle(n).color)).not.toBe(old);await checkColours();
 for(const theme of ['dark','desert','light']){await chooseTheme(page,theme);await checkColours();}
});

test('applied role variants follow sources, remain theme-specific and reset independently',async({page})=>{
 await openDesign(page,'/colour/composer');await ready(page);const section=page.getByRole('button',{name:/^surface.section #[A-F0-9]{6} — edit variants$/}),value=()=>colour(page,'surface.section'),original=await value();
 await section.click();await expect(page.locator('#composer-role-title')).toBeFocused();const pale=page.getByRole('button',{name:/^Soft tint #[A-F0-9]{6}$/});await pale.click();await expect(pale).toHaveAttribute('aria-pressed','true');const selected=await value();expect(selected).not.toBe(original);
 await chooseTheme(page,'dark');await expect(page.getByRole('button',{name:'Reset to theme default',exact:true})).toBeDisabled();await page.getByRole('button',{name:/^Ink shade #[A-F0-9]{6}$/}).click();const dark=await value();
 await chooseTheme(page,'light');expect(await value()).toBe(selected);await chooseTheme(page,'dark');expect(await value()).toBe(dark);await chooseTheme(page,'light');
 await page.locator('#composer-role-title').focus();await page.keyboard.press('Escape');await expect(section).toBeFocused();await source(page,'secondary').click();await page.getByRole('button',{name:/^Use secondary #/}).first().click();
 await section.click();await expect(pale).toHaveAttribute('aria-pressed','true');expect(await value()).not.toBe(selected);await page.getByRole('button',{name:'Reset to theme default',exact:true}).click();await expect(page.getByRole('button',{name:'Reset to theme default',exact:true})).toBeDisabled();await expect(pale).toHaveAttribute('aria-pressed','false');
 await page.setViewportSize({width:320,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

test('composer refreshes candidates automatically, selects swatches live and restores panel focus',async({page})=>{
 await openDesign(page,'/colour/composer');await ready(page);const specimen=page.getByTestId('colour-specimen'),secondary=source(page,'secondary');await secondary.click();await expect(page.locator('#composer-panel-title')).toBeFocused();
 await expect(page.getByRole('combobox',{name:'Relationship to primary',exact:true})).toHaveValue('180');await expect(page.getByRole('spinbutton',{name:/Hue/})).toHaveCount(0);await expect(page.getByRole('spinbutton',{name:'Lightness shift from primary',exact:true})).toBeHidden();await expect(page.getByRole('button',{name:/Generate .* colours/})).toHaveCount(0);
 const options=page.getByRole('button',{name:/^Use secondary #/});await expect(options.first()).toBeVisible();const original=await options.allTextContents();await page.getByRole('combobox',{name:'Relationship to primary',exact:true}).selectOption('30');await expect.poll(()=>options.allTextContents()).not.toEqual(original);await page.getByRole('combobox',{name:'Relationship to primary',exact:true}).selectOption('180');
 const hex=(await options.first().getAttribute('aria-label'))!.match(/#[A-F0-9]{6}/)![0];await options.first().click();await expect(options.first()).toHaveAttribute('aria-pressed','true');await expect(source(page,'secondary')).toContainText(hex);expect(await colour(page,'action.secondary.background')).toBe(await expectedPaint(page,'action.secondary.background'));await page.keyboard.press('Escape');await expect(secondary).toBeFocused();
 await source(page,'accent').click();await expect(page.getByRole('combobox',{name:'Relationship to secondary',exact:true})).toHaveValue('0');await page.getByRole('combobox',{name:'Relationship flexibility',exact:true}).selectOption('180');const accents=page.getByRole('button',{name:/^Use accent #/});await expect(accents.first()).toBeVisible();const accent=(await accents.first().getAttribute('aria-label'))!.match(/#[A-F0-9]{6}/)![0];await accents.first().click();await expect(source(page,'accent')).toContainText(accent);expect(await colour(page,'accent.background')).toBe(await expectedPaint(page,'accent.background'));const previousAccents=await accents.allTextContents();
 await source(page,'primary').click();const input=page.getByRole('textbox',{name:'Primary HEX',exact:true});await expect(input).toBeFocused();await input.fill('#224466');await page.getByRole('button',{name:'Apply primary',exact:true}).click();await expect(source(page,'primary')).toContainText('#224466');expect(await colour(page,'banner.background')).toBe(await expectedPaint(page,'banner.background'));
 await input.fill('broken');await page.getByRole('button',{name:'Apply primary',exact:true}).click();await expect(page.locator('#composer-primary-error')).toContainText('six-digit HEX');await expect(source(page,'primary')).toContainText('#224466');expect(await colour(page,'banner.background')).toBe(await expectedPaint(page,'banner.background'));await page.keyboard.press('Escape');await expect(source(page,'primary')).toBeFocused();
 await source(page,'accent').click();await expect.poll(()=>accents.allTextContents()).not.toEqual(previousAccents);await page.getByText('Advanced settings',{exact:true}).click();await page.getByRole('spinbutton',{name:'Minimum contrast to primary',exact:true}).fill('21');await expect(page.getByText('No colours satisfy these settings.',{exact:false})).toBeVisible();
 const surfaces=[];await page.getByRole('textbox',{name:'Project name',exact:true}).fill('Keep this content');
 for(const theme of ['dark','desert','light']){await chooseTheme(page,theme);await expect(page.getByRole('combobox',{name:'Theme',exact:true})).toBeFocused();await expect(specimen).toHaveAttribute('data-ds-colour-theme',theme);surfaces.push(await colour(page,'surface.page'));expect(await colour(page,'action.primary.background')).toBe(await expectedPaint(page,'action.primary.background',theme as ColourTheme));await expect(source(page,'primary')).toContainText('#224466');await expect(page.getByRole('textbox',{name:'Project name',exact:true})).toHaveValue('Keep this content');await expect(source(page,'accent')).toContainText(accent);}
 expect(new Set(surfaces).size).toBe(3);
});

test('composer controls reflow and pass the complete accessibility scan',async({page},info)=>{
 test.setTimeout(60000);
 await openDesign(page,'/colour/composer');await ready(page);await source(page,'secondary').click();await expect(page.getByRole('button',{name:/^Use secondary #/}).first()).toBeVisible();
 const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze();await info.attach('axe',{body:JSON.stringify(scan),contentType:'application/json'});expect(scan.violations).toEqual([]);if(scan.incomplete.length)info.annotations.push({type:'needs-review',description:scan.incomplete.map(r=>r.id).join(', ')});
 await back(page);await expect(source(page,'secondary')).toBeFocused();await page.getByRole('button',{name:'Hide menu',exact:true}).click();await page.getByRole('button',{name:'Hide settings',exact:true}).click();
 await page.setViewportSize({width:320,height:900});await page.addStyleTag({content:'html{font-size:200%!important}p{margin-block-end:2em!important}*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}'});expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);await expect(page.getByRole('heading',{name:'Build a colour relationship',exact:true})).toBeVisible();
});
