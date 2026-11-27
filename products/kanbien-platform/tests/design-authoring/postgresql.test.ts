// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.proof.design-panel-postgresql
//   version: 1
//   status: active
//   created_on: "2026-11-22"
//   updated_on: "2026-11-27"
//   layer: 03.product
//   domain: design-authoring
//   disciplines: [architecture, frontend]
//   kind: script
//   purpose: Prove the approved panel slice at its postgresql boundary.
//   portability: {class: source-only, targets: []}
//   effects: [read-only, writes-files]
//   used_by:
//   - id: repo.check-selection.catalog
//     path: scripts/repo/check-selection/checks.yml
import test from 'node:test';import assert from 'node:assert/strict';
import {createLocalDesignProof} from '../test-infrastructure/local-design-proof/design-proof';
import {panelBaselineReference} from '@kanbien/design-system-contracts';
test('real PostgreSQL authoring, immutable publication, concurrency, rollback and server restart',async()=>{
 const proof=await createLocalDesignProof();
 try{
  // Each request opens a new connection, including after the deliberate API restart.
  const request=async(path:string,method='GET',body?:unknown,token=proof.token)=>{const response=await fetch('http://127.0.0.1:'+proof.port+path,{method,headers:{connection:'close',authorization:'Bearer '+token,...(body===undefined?{}:{'content-type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})});return {status:response.status,body:await response.json()};};
  const key={scope:'app.entity-smoke',designId:'design-one'},savedPath='/authoring/configurations/app.entity-smoke/design-one',publishedPath='/designs/published/app.entity-smoke/design-one/';
  const input=(expectedRevision:number,settings:unknown)=>({...key,expectedRevision,settings,baseline:panelBaselineReference,capabilityVersion:1});
  assert.equal((await request('/authoring/capabilities/surface.side-panel')).status,200);
  assert.equal((await request(savedPath,'GET',undefined,proof.consumerToken)).status,403);
  assert.equal((await request('/authoring/configurations','PUT',input(0,{}),proof.consumerToken)).status,403);
  const created=await request('/authoring/configurations','PUT',input(0,{width:'quarter'}));assert.equal(created.status,200);assert.equal(created.body.revision,1);assert.deepEqual(created.body.settings,{width:'quarter'});
  const invalid=await request('/authoring/configurations','PUT',input(1,{mobile:{mode:'fullscreen-overlay',height:'content'}}));assert.equal(invalid.status,422);assert.deepEqual(invalid.body.error.issues[0].path,['mobile','height']);
  assert.equal((await request('/authoring/configurations','PUT',input(0,{width:'half'}))).status,409);
  assert.equal((await request('/authoring/configurations','PUT',{...input(1,{}),scope:'app.other'})).status,403);
  const publish=()=>request('/authoring/publications','POST',{...key,expectedRevision:1});const v1=await publish();assert.equal(v1.status,200);assert.equal(v1.body.version,1);assert.deepEqual((await publish()).body,v1.body);
  assert.deepEqual((await request(publishedPath+'1','GET',undefined,proof.consumerToken)).body,v1.body);
  const second=await request('/authoring/configurations','PUT',input(1,{width:'half',mode:'overlay-nonmodal'}));assert.equal(second.body.revision,2);
  assert.equal((await request(publishedPath+'2','GET',undefined,proof.consumerToken)).status,404);assert.equal((await request(publishedPath+'1','GET',undefined,proof.consumerToken)).body.settings.width,'quarter');
  assert.equal((await request('/authoring/publications','POST',{...key,expectedRevision:2})).status,200);
  await proof.pool.query({text:"CREATE FUNCTION design_authoring.reject_revision() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'SENSITIVE_CANARY'; END; $$"});
  await proof.pool.query({text:'CREATE TRIGGER reject_revision BEFORE INSERT ON design_authoring.design_revision FOR EACH ROW EXECUTE FUNCTION design_authoring.reject_revision()'});
  const rolledBack=await request('/authoring/configurations','PUT',input(2,{width:'third'}));assert.equal(rolledBack.status,503);assert.equal(JSON.stringify(rolledBack).includes('SENSITIVE_CANARY'),false);assert.equal((await request(savedPath)).body.revision,2);
  const history=await proof.pool.query({text:'SELECT count(*) AS total FROM design_authoring.design_revision'});assert.equal(history.rows[0]!.total,'2');
  await proof.pool.query({text:'DROP TRIGGER reject_revision ON design_authoring.design_revision'});
  const concurrent=await Promise.all([request('/authoring/configurations','PUT',input(2,{width:'third'})),request('/authoring/configurations','PUT',input(2,{width:'three-quarters'}))]);assert.deepEqual(concurrent.map(r=>r.status).sort(),[200,409]);
  await proof.restart();assert.equal((await request(savedPath)).body.revision,3);assert.equal((await request(publishedPath+'1','GET',undefined,proof.consumerToken)).body.settings.width,'quarter');assert.equal((await request(publishedPath+'2','GET',undefined,proof.consumerToken)).body.settings.width,'half');
  const listing=await request('/authoring/design-systems');assert.equal(listing.status,200);assert.ok(listing.body.length>1);
  const systemPath='/authoring/design-systems/design-one',base=await request(systemPath);assert.equal(base.status,200);assert.equal(base.body.revision,0);
  const settings={...base.body.settings,surfaces:{...base.body.settings.surfaces,radius:.5,panel:{...base.body.settings.surfaces.panel,width:'half'}}};
  const saveSystem=(revision:number,value= settings)=>request(systemPath,'PUT',{expectedRevision:revision,settings:value});
  assert.equal((await saveSystem(0)).status,200);assert.equal((await saveSystem(0)).status,409);
  assert.equal((await request(systemPath,'PUT',{expectedRevision:1,settings},proof.consumerToken)).status,403);
  const invalidSystem=await saveSystem(1,{...settings,tokens:{'--unsafe':'SENSITIVE_CANARY'}});assert.equal(invalidSystem.status,422);assert.equal(JSON.stringify(invalidSystem).includes('SENSITIVE_CANARY'),false);
  const publication=await request(systemPath+'/publications','POST',{expectedRevision:1});assert.equal(publication.status,200);assert.equal(publication.body.schema,'kanbien.published-design-system/v1');assert.equal(publication.body.designSystemId,'design-one');assert.equal('scope' in publication.body,false);
  assert.equal((await request('/designs/systems/design-one/1','GET',undefined,proof.consumerToken)).body.settings.surfaces.radius,.5);
  assert.equal((await saveSystem(1,{...settings,surfaces:{...settings.surfaces,radius:.75}})).status,200);
  assert.equal((await request('/designs/systems/design-one/1')).body.settings.surfaces.radius,.5);
  const other=listing.body.find((d:{id:string})=>d.id!=='design-one');assert.equal((await request('/authoring/design-systems/'+other.id)).body.revision,0);
  await proof.pool.query({text:"CREATE FUNCTION design_authoring.reject_system_revision() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'SENSITIVE_CANARY'; END; $$"});
  await proof.pool.query({text:'CREATE TRIGGER reject_system_revision BEFORE INSERT ON design_authoring.design_system_revision FOR EACH ROW EXECUTE FUNCTION design_authoring.reject_system_revision()'});
  const failedSystem=await saveSystem(2);assert.equal(failedSystem.status,503);assert.equal(JSON.stringify(failedSystem).includes('SENSITIVE_CANARY'),false);assert.equal((await request(systemPath)).body.revision,2);
  await proof.restart();assert.equal((await request(systemPath)).body.settings.surfaces.radius,.75);
 }finally{await proof.close();}
});
