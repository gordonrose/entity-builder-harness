import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generateColourCandidates,resolveComposerPreview,secondaryRelationship,accentRelationship,composerRoleSources,composerRoleVariants,type ComposerRole,type ComposerTreatments} from '../colour/composer.js';
import {contrastRatio,hueDistance,toOklch,validateDarkSurfaces,validateDesertSurfaces} from '@kanbien/design-system/colour';
import {composerHueFamilies,composerHueFamily} from '../colour/composer.js';
import {hueFamilyIds} from '../colour/classification-config.js';

test('hue-family suggestions use final catalogue membership and retain relationship constraints',()=>{
 const relaxed={...secondaryRelationship,hueTolerance:180,lightnessOffset:0,lightnessSpread:.2,chromaFactor:1};
 for(const family of hueFamilyIds){
  const result=generateColourCandidates('#EB7E00',null,relaxed,family);
  assert.ok(result.candidates.length>0,`No candidates for ${family}`);
  assert.deepEqual(result,generateColourCandidates('#EB7E00',null,relaxed,family));
  for(const candidate of result.candidates){assert.equal(composerHueFamily(candidate.hex),family);assert.ok(candidate.primarySeparation>=relaxed.minimumSeparation);}
  assert.equal(composerHueFamily(composerHueFamilies[family].reference),family);
 }
 assert.deepEqual(generateColourCandidates('#EB7E00',null,secondaryRelationship),generateColourCandidates('#EB7E00',null,secondaryRelationship,null));
 assert.equal(composerHueFamily('#888888'),null);
 assert.throws(()=>generateColourCandidates('#EB7E00',null,relaxed,'invalid' as never),RangeError);
 assert.equal(generateColourCandidates('#EB7E00',null,{...secondaryRelationship,hueTolerance:5},'red').candidates.length,0);
 const accents=generateColourCandidates('#EB7E00','#D4EAFF',{...accentRelationship,hueTolerance:180},'blue');
 assert.ok(accents.candidates.length>0);
 for(const c of accents.candidates){assert.equal(composerHueFamily(c.hex),'blue');assert.ok(c.secondaryContrast!>=accentRelationship.minimumSecondaryContrast);assert.ok(c.secondarySeparation!>=accentRelationship.minimumSeparation);}
});

test('composer secondary candidates are deterministic, distinct, bounded and satisfy realised constraints',()=>{
 const first=generateColourCandidates('#EB7E00',null,secondaryRelationship);
 assert.deepEqual(first,generateColourCandidates('#EB7E00',null,secondaryRelationship));
 assert.ok(first.candidates.length>0&&first.candidates.length<=24);
 assert.equal(new Set(first.candidates.map(c=>c.hex)).size,first.candidates.length);
 for(const c of first.candidates){assert.ok(c.primaryHueError<=secondaryRelationship.hueTolerance);assert.ok(c.primarySeparation>=secondaryRelationship.minimumSeparation);assert.ok(c.primaryContrast>=secondaryRelationship.minimumPrimaryContrast);assert.equal(c.secondaryContrast,null);assert.match(c.hex,/^#[0-9A-F]{6}$/);}
});
test('accent filtering measures both anchors after gamut mapping and rejects impossible intersections',()=>{
 const result=generateColourCandidates('#EB7E00','#D4EAFF',accentRelationship);assert.ok(result.candidates.length>0);
 for(const c of result.candidates){
  assert.ok(c.secondaryHueError!==null&&c.secondaryHueError<=accentRelationship.hueTolerance);
  assert.ok(c.primaryHueError<=accentRelationship.hueTolerance);
  assert.equal(c.secondaryContrast,contrastRatio('#D4EAFF',c.hex));
  assert.ok(c.secondaryContrast!>=accentRelationship.minimumSecondaryContrast);
  assert.ok(c.secondarySeparation!>=accentRelationship.minimumSeparation);
 }
 const impossible=generateColourCandidates('#EB7E00','#D4EAFF',{...accentRelationship,secondaryHueOffset:180,hueTolerance:5});
 assert.deepEqual(impossible.candidates,[]);
 const different=generateColourCandidates('#EB7E00','#884400',accentRelationship);
 assert.notDeepEqual(different.candidates,result.candidates);
 for(const c of different.candidates)assert.ok(hueDistance(toOklch(c.hex).h,toOklch('#884400').h)<=accentRelationship.hueTolerance);
});
test('neutral anchors explicitly use fallback hue; invalid relationships fail closed',()=>{
 const result=generateColourCandidates('#888888',null,secondaryRelationship);
 assert.equal(result.primaryNeutral,true);assert.ok(result.candidates.length>0);
 for(const c of result.candidates)assert.ok(hueDistance(c.actual.h,210)<=30);
 for(const bad of[NaN,Infinity,-1,181])assert.throws(()=>generateColourCandidates('#EB7E00',null,{...secondaryRelationship,hueTolerance:bad}),RangeError);
 assert.throws(()=>generateColourCandidates('invalid',null,secondaryRelationship));
 assert.throws(()=>generateColourCandidates('#EB7E00','invalid',accentRelationship));
});
test('composer preview keeps exact chosen colours and validates all semantic pairs including extreme seeds',()=>{
 for(const primary of['#EB7E00','#000000','#FFFFFF','#00FF00','#FF00FF'])for(const secondary of['#D4EAFF','#000000','#FFFFFF','#FFFF00']){
  const result=resolveComposerPreview(primary,secondary,'#002E51');
  assert.equal(result.roles['banner.background'],primary);assert.equal(result.roles['action.secondary.background'],secondary);assert.equal(result.roles['accent.background'],'#002E51');
  assert.equal(Object.keys(result.variables).length,28);assert.equal(result.pairs.length,26);
  for(const pair of result.pairs)assert.ok(pair.ratio>=pair.minimum);
 }
});
test('composer themes preserve selected anchors and validate all contrast pairs and shared surface bounds',()=>{
 for(const theme of ['light','dark','desert'] as const)for(const primary of ['#EB7E00','#000000','#FFFFFF','#00FF00','#FF00FF'])for(const secondary of ['#D4EAFF','#000000','#FFFFFF','#FFFF00']){
  const result=resolveComposerPreview(primary,secondary,'#13471D',theme),r=result.roles;
  assert.deepEqual(result,resolveComposerPreview(primary,secondary,'#13471D',theme));
  assert.deepEqual(result.selection,{primary,secondary,theme});
  assert.equal(r['action.primary.background'],primary);assert.equal(r['accent.background'],'#13471D');
  assert.equal(result.pairs.length,26);for(const pair of result.pairs)assert.ok(pair.ratio>=pair.minimum);
  const surfaces={page:r['surface.page'],section:r['surface.section'],raised:r['surface.raised']};
  if(theme==='dark')validateDarkSurfaces({...surfaces,banner:r['banner.background']});
  else {assert.equal(r['banner.background'],primary);assert.equal(r['action.secondary.background'],secondary);}
  if(theme==='desert')validateDesertSurfaces(surfaces);
 }
 assert.throws(()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','invalid' as never),RangeError);
});
test('composer chooses the stronger black or white foreground, including the orange example and crossover',()=>{
 for(const primary of ['#EB7E00','#13471D','#747474','#757575','#777777','#FFFFFF','#000000']){
  const result=resolveComposerPreview(primary,primary,primary),white=contrastRatio('#FFFFFF',primary),black=contrastRatio('#000000',primary);
  const expected=white>black?'#FFFFFF':'#000000';
  for(const role of ['banner.foreground','action.primary.foreground','action.secondary.foreground','accent.foreground'] as const)assert.equal(result.roles[role],expected);
 }
 assert.equal(resolveComposerPreview('#EB7E00','#FFC1A9','#13471D').roles['banner.foreground'],'#000000');
 assert.equal(resolveComposerPreview('#EB7E00','#FFC1A9','#13471D').roles['accent.foreground'],'#FFFFFF');
});
test('applied role variants stay distinct, deterministic and valid across themes and extreme source colours',()=>{
 const roles=Object.keys(composerRoleSources) as ComposerRole[];
 for(const theme of ['light','dark','desert'] as const)for(const source of ['#EB7E00','#FFFFFF','#000000','#00FF00','#0000FF']){
  const treatments:ComposerTreatments={};
  for(const role of roles){
   const variants=composerRoleVariants(source,source,source,theme,role,treatments);
   assert.ok(variants.length>0&&variants.length<=8);
   assert.equal(new Set(variants.map(v=>v.hex)).size,variants.length);
   assert.deepEqual(variants,composerRoleVariants(source,source,source,theme,role,treatments));
   for(const variant of variants){
    const preview=resolveComposerPreview(source,source,source,theme,{...treatments,[role]:variant.id});
    assert.equal(preview.roles[role],variant.hex);
    for(const pair of preview.pairs)assert.ok(pair.ratio>=pair.minimum);
   }
   treatments[role]=variants[variants.length-1]!.id;
  }
  assert.ok(resolveComposerPreview(source,source,source,theme,treatments).pairs.length===26);
 }
});
test('role treatments follow the source, isolate sibling roles and reset without fixed HEX overrides',()=>{
 const before=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51');
 const treatments={ 'surface.section':'soft' } as const;
 const edited=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',treatments);
 assert.notEqual(edited.roles['surface.section'],before.roles['surface.section']);
 for(const role of Object.keys(before.roles) as (keyof typeof before.roles)[])if(role!=='surface.section')assert.equal(edited.roles[role],before.roles[role]);
 const changedSource=resolveComposerPreview('#EB7E00','#FFC1A9','#002E51','light',treatments);
 assert.notEqual(changedSource.roles['surface.section'],edited.roles['surface.section']);
 assert.equal(changedSource.roles['action.secondary.background'],'#FFC1A9');
 assert.deepEqual(resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{}),before);
 assert.throws(()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{'invalid':'soft'} as never),RangeError);
 assert.throws(()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{'surface.section':'#FFFFFF'} as never),RangeError);
 assert.throws(()=>composerRoleVariants('#EB7E00','#D4EAFF','#002E51','light','invalid' as never),RangeError);
});
test('link variants stay readable on every surface',()=>{
 for(const theme of ['light','dark','desert'] as const)for(const primary of ['#EB7E00','#000000','#FFFFFF','#00FF00','#0000FF']){
  for(const variant of composerRoleVariants(primary,'#D4EAFF','#002E51',theme,'text.link')){
   const edited=resolveComposerPreview(primary,'#D4EAFF','#002E51',theme,{'text.link':variant.id});
   assert.equal(edited.roles['text.link'],variant.hex);
   for(const surface of ['surface.page','surface.section','surface.raised'] as const)assert.ok(contrastRatio(variant.hex,edited.roles[surface])>=4.5);
  }
 }
 assert.notEqual(resolveComposerPreview('#EB7E00','#D4EAFF','#002E51').roles['text.link'],resolveComposerPreview('#224466','#D4EAFF','#002E51').roles['text.link']);
});
