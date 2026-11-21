import test from 'node:test';
import assert from 'node:assert/strict';
import {typographyCalibrations} from '@kanbien/design-catalogue';
import {eligibleRoleFonts} from '../src/typography/font-choices';
import {typographyDraft,typographySessionKey,validateSessionTypography,saveSessionTypography,loadSessionTypography,resolveTypographyFonts} from '../src/typography-session';
import {colourSessionKey} from '../src/colour-session';
const direction=typographyCalibrations.find(d=>d.id==='neutral')!,pairing=direction.pairings[0]!;
const candidate=eligibleRoleFonts(direction.id,'heading',pairing.roles.heading.font,false)[0]!;
const value=typographyDraft('design-system-catalogue','design-one',direction.id,pairing.id,false,{'heading-1':candidate});
function memory(){const data=new Map<string,string>();return {data,getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>{data.set(k,v);}};}
test('typography saves isolate product, imported preset and reset revision',()=>{
 const storage=memory(),product=saveSessionTypography(storage,value,value.productId,value.designId);
 const saved=saveSessionTypography(storage,{...value,fonts:{}},value.productId,value.designId,'preset-example:1');
 assert.deepEqual(loadSessionTypography(storage,value.productId,value.designId).value,product);
 assert.deepEqual(loadSessionTypography(storage,value.productId,value.designId,'preset-example:1').value,saved);
 assert.equal(loadSessionTypography(storage,value.productId,value.designId,'preset-example:2').value,null);
});
test('round-trips native choices, expands all headings and leaves colours and other designs alone',()=>{
 const storage=memory(),colourKey=colourSessionKey(value.productId,value.designId);storage.setItem(colourKey,'colour baseline');
 const saved=saveSessionTypography(storage,value,value.productId,value.designId);
 assert.deepEqual(loadSessionTypography(storage,value.productId,value.designId).value,saved);
 assert.equal(loadSessionTypography(storage,value.productId,'design-two').value,null);
 assert.equal(loadSessionTypography(storage,'other',value.designId).value,null);
 const fonts=resolveTypographyFonts(saved);assert.equal(Object.keys(fonts).length,6);
 for(const font of Object.values(fonts))assert.equal(font.id,candidate.id);
 assert.deepEqual(Object.keys(saved.fonts),['heading-1']);assert.equal(storage.getItem(colourKey),'colour baseline');
 assert.ok(!JSON.stringify(saved).includes('cssFamily'));assert.ok(Object.isFrozen(saved.fonts['heading-1']));
});
test('rejects malformed, foreign, unsupported, stale and CSS-bearing saved data visibly',()=>{
 const bad=[null,{}, {...value,productId:'foreign'},{...value,designId:'foreign'},{...value,extra:true},
  {...value,direction:'unknown'},{...value,pairing:'unknown'},{...value,conditioned:'yes'},
  {...value,fonts:{'heading-2':value.fonts['heading-1']}},{...value,fonts:{code:value.fonts['heading-1']}},
  {...value,fonts:{'heading-1':{...value.fonts['heading-1'],cssFamily:'url(evil)'}}},
  {...value,fonts:{'heading-1':{...value.fonts['heading-1'],id:'not-a-font'}}},
  {...value,fonts:{'heading-1':{...value.fonts['heading-1'],weight:123.456}}},
  {...value,fonts:{'heading-1':{...value.fonts['heading-1'],style:'oblique'}}}];
 for(const raw of bad){
  assert.throws(()=>validateSessionTypography(raw,value.productId,value.designId));
  const storage=memory();storage.setItem(typographySessionKey(value.productId,value.designId),JSON.stringify(raw));
  const loaded=loadSessionTypography(storage,value.productId,value.designId);assert.equal(loaded.value,null);assert.ok(loaded.notice);
 }
 for(const raw of ['{',' '.repeat(8193)]){const storage=memory();storage.setItem(typographySessionKey(value.productId,value.designId),raw);assert.ok(loadSessionTypography(storage,value.productId,value.designId).notice);}
});
test('only direction and role eligible alternatives can be restored, restricted Banner requires opt-in',()=>{
 let restricted=false,ineligible=false;
 for(const d of typographyCalibrations){
  const p=d.pairings[0]!;
  const fonts=eligibleRoleFonts(d.id,'banner',p.roles.banner.font,true);
  const f=fonts.find(f=>f.restricted);
  if(f&&!restricted){
   const draft=typographyDraft(value.productId,value.designId,d.id,p.id,true,{banner:f});
   assert.throws(()=>validateSessionTypography({...draft,conditioned:false},value.productId,value.designId));restricted=true;
  }
  if(!eligibleRoleFonts(d.id,'heading',p.roles.heading.font,false).some(f=>f.id===candidate.id)&&!ineligible){
   assert.throws(()=>validateSessionTypography({...value,direction:d.id,pairing:p.id},value.productId,value.designId));ineligible=true;
  }
  if(restricted&&ineligible)break;
 }
 assert.ok(restricted,'fixture exercises restricted Banner admission');assert.ok(ineligible,'fixture exercises a direction mismatch');
});
test('failed writes preserve the baseline and report unavailable storage',()=>{
 const storage=memory();saveSessionTypography(storage,value,value.productId,value.designId);
 const before=storage.getItem(typographySessionKey(value.productId,value.designId));
 assert.throws(()=>saveSessionTypography(storage,{...value,pairing:'bad'},value.productId,value.designId));
 assert.throws(()=>saveSessionTypography({...storage,setItem:()=>{throw Error('quota');}},value,value.productId,value.designId),/could not save/);
 assert.equal(storage.getItem(typographySessionKey(value.productId,value.designId)),before);
 assert.throws(()=>saveSessionTypography(null,value,value.productId,value.designId),/Nothing was saved/);
 assert.ok(loadSessionTypography(null,value.productId,value.designId).notice);
});
