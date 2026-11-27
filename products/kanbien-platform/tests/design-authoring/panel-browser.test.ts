// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.proof.design-panel-browser
//   version: 1
//   status: active
//   created_on: "2026-11-22"
//   updated_on: "2026-11-27"
//   layer: 03.product
//   domain: design-authoring
//   disciplines: [architecture, frontend]
//   kind: script
//   purpose: Prove the approved panel slice at its browser boundary.
//   portability: {class: source-only, targets: []}
//   effects: [read-only, writes-files]
//   used_by:
//   - id: repo.check-selection.catalog
//     path: scripts/repo/check-selection/checks.yml
import test from 'node:test';import assert from 'node:assert/strict';
import {resolve} from 'node:path';import {createServer} from 'vite';import {chromium,expect} from '@playwright/test';
import {createLocalDesignProof} from '../test-infrastructure/local-design-proof/design-proof';
test('top navigation saves the whole selected design system and independent consumers share its publication',async()=>{
 const proof=await createLocalDesignProof();process.env.DESIGN_LOCAL_API_ORIGIN='http://127.0.0.1:'+proof.port;process.env.DESIGN_LOCAL_PROOF_TOKEN=proof.token;process.env.DESIGN_LOCAL_CONSUMER_TOKEN=proof.consumerToken;
 const author=await createServer({configFile:resolve('products/design-system-catalogue/frontend/vite.config.ts'),server:{port:0,strictPort:true}}),consumer=await createServer({configFile:resolve('products/kanbien-platform/frontend/vite.config.ts'),server:{port:0,strictPort:true}});let browser:Awaited<ReturnType<typeof chromium.launch>>|undefined;
 try{await author.listen();await consumer.listen();browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:1440,height:1000}}),editor=await context.newPage(),view=await context.newPage(),other=await context.newPage(),errors:string[]=[];for(const page of [editor,view,other])page.on('pageerror',e=>errors.push(e.message));
  const url=author.resolvedUrls!.local[0]!,consumerUrl=consumer.resolvedUrls!.local[0]!,api='http://127.0.0.1:'+proof.port,save=editor.getByRole('button',{name:'Save design system',exact:true}),selector=editor.getByRole('combobox',{name:'Design system',exact:true}),notice=editor.locator('.design-system-save-status');
  const request=async(path:string,method='GET',body?:unknown)=>{const r=await fetch(api+path,{method,headers:{connection:'close',authorization:'Bearer '+proof.token,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});return {status:r.status,body:await r.json()};};
  await editor.goto(url+'surfaces?section=panel',{waitUntil:'domcontentloaded',timeout:60000});await expect(save).toBeEnabled({timeout:15000});await expect(selector).toHaveCount(1);await expect(editor.getByRole('button',{name:'Design presets',exact:true})).toHaveCount(0);await expect(editor.getByLabel('Design target',{exact:true})).toHaveCount(0);
  await editor.getByRole('button',{name:'Edit panel properties',exact:true}).click();await editor.getByLabel('Panel width',{exact:true}).selectOption('quarter');await editor.getByLabel('Panel side',{exact:true}).selectOption('start');
  const body=editor.locator('#side-panel-properties .ds-side-panel-body');await expect(body).toHaveClass(/ds-scrollbar--minor/);await body.hover({position:{x:30,y:60}});await editor.mouse.wheel(0,400);await expect.poll(()=>body.evaluate(n=>n.scrollTop)).toBeGreaterThan(0);
  await editor.getByRole('navigation',{name:'Surface foundations',exact:true}).getByRole('link',{name:'Radius',exact:true}).click();await editor.getByLabel('Surface corner radius',{exact:true}).fill('0.5');
  await editor.goto(url+'?layout=primitives',{waitUntil:'domcontentloaded'});await expect(save).toBeEnabled();await editor.getByText('Shared spacing and scaling',{exact:true}).click();await editor.getByLabel('Spacing scaling',{exact:true}).fill('1.1');
  await editor.goto(url+'typography',{waitUntil:'domcontentloaded'});await expect(save).toBeEnabled();await editor.locator('#typography-pairing').selectOption('1');await expect(notice).toContainText('Unsaved');
  await save.click();await expect(notice).toContainText('Saved all changes');let stored=await request('/authoring/design-systems/design-one');assert.equal(stored.body.revision,1);assert.equal(stored.body.settings.surfaces.panel.width,'quarter');assert.equal(stored.body.settings.surfaces.panel.side,'start');assert.equal(stored.body.settings.surfaces.radius,.5);assert.equal(stored.body.settings.layoutPrimitives.scaling,1.1);assert.ok(stored.body.settings.authoring.calibration);
  console.log('One Save persisted pending panel, surface, spacing and typography edits across navigation.');
  const systemField=()=>editor.getByRole('navigation',{name:'Design specimens',exact:true}).locator('.ds-field').filter({has:editor.locator('label.ds-field__label',{hasText:'Design system'})});
  const selectSystem=async(id:string)=>{const field=systemField(),label=await field.locator('select option').evaluateAll((nodes,id)=>nodes.find(n=>(n as HTMLOptionElement).value===id)?.textContent,id);assert.ok(label);await field.locator('.ds-simple-select__trigger').click();await editor.getByRole('option',{name:label!,exact:true}).click();};
  const choices=await systemField().locator('select option').evaluateAll(nodes=>nodes.map(n=>(n as HTMLOptionElement).value)),second=choices.find(id=>id&&id!=='design-one')!;assert.ok(second);
  await editor.goto(url+'surfaces?section=panel',{waitUntil:'domcontentloaded'});await expect(save).toBeEnabled();await selectSystem(second);await expect(save).toBeEnabled();await editor.getByRole('button',{name:'Edit panel properties',exact:true}).click();await editor.getByLabel('Panel width',{exact:true}).selectOption('half');await selectSystem('design-one');await expect(save).toBeEnabled({timeout:15000});await expect(editor.getByLabel('Panel width',{exact:true})).toHaveValue('quarter');await selectSystem(second);await expect(save).toBeEnabled({timeout:15000});await expect(editor.getByLabel('Panel width',{exact:true})).toHaveValue('half');await save.click();await expect(notice).toContainText('Saved all changes');assert.equal((await request('/authoring/design-systems/'+second)).body.settings.surfaces.panel.width,'half');assert.equal((await request('/authoring/design-systems/design-one')).body.settings.surfaces.panel.width,'quarter');
  await selectSystem('design-one');await expect(save).toBeEnabled();await editor.getByRole('button',{name:'Publish',exact:true}).click();await expect(notice).toContainText('Published design system version 1');
  await Promise.all([view.goto(consumerUrl,{waitUntil:'domcontentloaded'}),other.goto(consumerUrl,{waitUntil:'domcontentloaded'})]);for(const p of [view,other])await expect(p.locator('[data-published-design-system="design-one"]')).toBeVisible();const panel=view.locator('.ds-side-panel'),first=(await panel.boundingBox())!.width;await expect(panel).toHaveAttribute('data-panel-side','start');assert.ok(Math.abs((await other.locator('.ds-side-panel').boundingBox())!.width-first)<2);assert.notEqual(await panel.evaluate(n=>getComputedStyle(n).backgroundColor),'rgba(0, 0, 0, 0)');
  await editor.getByLabel('Panel width',{exact:true}).selectOption('half');await view.reload({waitUntil:'domcontentloaded'});await expect(view.locator('[data-published-version="1"]')).toBeVisible();assert.ok(Math.abs((await panel.boundingBox())!.width-first)<2);
  await editor.route('**/authoring/design-systems/design-one',route=>route.request().method()==='PUT'?route.fulfill({status:409,contentType:'application/json',body:'{}'}):route.fallback());await save.click();await expect(notice).toContainText('changes are retained');await expect(editor.getByLabel('Panel width',{exact:true})).toHaveValue('half');await editor.unroute('**/authoring/design-systems/design-one');
  await save.click();await expect(notice).toContainText('revision 2');assert.equal((await request('/designs/systems/design-one/2')).status,404);await editor.getByRole('button',{name:'Publish',exact:true}).click();await expect(notice).toContainText('version 2');
  await view.goto(consumerUrl+'?version=2',{waitUntil:'domcontentloaded'});await expect(view.locator('[data-published-version="2"]')).toBeVisible();assert.ok((await panel.boundingBox())!.width>first+30);await other.reload({waitUntil:'domcontentloaded'});await expect(other.locator('[data-published-version="1"]')).toBeVisible();assert.ok(Math.abs((await other.locator('.ds-side-panel').boundingBox())!.width-first)<2);
  await proof.restart();await editor.reload({waitUntil:'domcontentloaded'});await expect(save).toBeEnabled();await editor.getByRole('button',{name:'Edit panel properties',exact:true}).click();await expect(editor.getByLabel('Panel width',{exact:true})).toHaveValue('half');await view.reload({waitUntil:'domcontentloaded'});await expect(view.locator('[data-published-version="2"]')).toBeVisible();
  await view.goto(consumerUrl+'?version=99',{waitUntil:'domcontentloaded'});await expect(view.getByRole('alert')).toContainText('does not exist');await expect(view.locator('.ds-side-panel')).toHaveCount(0);
  assert.deepEqual(errors,[]);await context.close();console.log('System switching, independent consumers, failed-save retention, pinned publication and restart passed.');
 }finally{await browser?.close();await Promise.all([author.close(),consumer.close()]);await proof.close();}
});
