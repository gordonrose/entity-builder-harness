import test from 'node:test';
import assert from 'node:assert/strict';
import {adjustColourTone,colourToneScale,colourToneStep,composerRoleTones,composerToneBase,resolveComposerPreview,composerRoleSources,composerRoleVariants,colourRoles,ColourInputError,toOklch,toSrgbHex,type ComposerRole,type ComposerTreatments} from '../colour/index.js';

test('tone increments preserve exact zero, are deterministic and preserve hue within sRGB',()=>{
 assert.equal(colourToneStep,.04);
 for(const source of ['#EB7E00','#D4EAFF','#002E51','#000000','#FFFFFF','#808080','#00FF00']){
  assert.equal(adjustColourTone(source,0).hex,source);
  const scale=colourToneScale(source);assert.deepEqual(scale,colourToneScale(source));
  assert.equal(new Set(scale.map(t=>t.hex)).size,scale.length);assert.ok(scale.some(t=>t.steps===0&&t.hex===source));
  assert.equal(scale[0]!.hex,'#FFFFFF');assert.equal(scale.at(-1)!.hex,'#000000');
  for(let step=-25;step<=25;step++){
   const tone=adjustColourTone(source,step),actual=toOklch(tone.hex),base=toOklch(source);
   assert.deepEqual(tone,adjustColourTone(source,step));assert.ok(Object.isFrozen(tone));
   const target=Math.max(0,Math.min(1,base.l+step*.04));
   assert.equal(tone.hex,step===0?source:toSrgbHex({...base,l:target}).hex);
   // Near black, 8-bit HEX quantisation is coarser than an OKLCH increment.
   if(target>=.1)assert.ok(Math.abs(actual.l-target)<.006);
   if(actual.c>.03&&actual.l>.1&&actual.l<.95){const difference=Math.abs(actual.h-base.h);assert.ok(Math.min(difference,360-difference)<5);}
  }
 }
 assert.equal(adjustColourTone('#000000',-1).hex,'#000000');assert.equal(adjustColourTone('#FFFFFF',1).hex,'#FFFFFF');
 assert.equal(adjustColourTone('#FFFFFF',1).clamped,true);assert.equal(adjustColourTone('#00FF00',10).gamutReduced,true);
 assert.equal(adjustColourTone('#000000',1).hex,'#000000');assert.notEqual(adjustColourTone('#000000',2).hex,'#000000');
 assert.equal(composerRoleTones('#EB7E00','#D4EAFF','#000000','light','accent.background').lighterAvailable,true);
 for(const step of [NaN,Infinity,1.5,26,-26,'1',null])assert.throws(()=>adjustColourTone('#123456',step as number),ColourInputError);
 assert.throws(()=>colourToneScale('bad'),ColourInputError);
});

test('tone treatments preserve old recipes and apply after theme/source resolution',()=>{
 for(const theme of ['light','dark','desert'] as const){
  const plain=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme);
  for(const role of Object.keys(composerRoleSources) as ComposerRole[]){
   assert.deepEqual(resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{[role]:{kind:'tone',base:'default',steps:0}}),plain);
   for(const variant of composerRoleVariants('#EB7E00','#D4EAFF','#002E51',theme,role)){
    assert.deepEqual(resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{[role]:{kind:'tone',base:variant.id,steps:0}}),resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{[role]:variant.id}));
   }
   const scale=composerRoleTones('#EB7E00','#D4EAFF','#002E51',theme,role);
   assert.equal(scale.original,plain.roles[role]);assert.ok(scale.tones.some(t=>t.steps===0&&t.available));
   for(const tone of scale.tones){
    const run=()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{[role]:{kind:'tone',base:'default',steps:tone.steps}});
    if(tone.available){const next=run();assert.equal(next.roles[role],tone.hex);assert.equal(next.pairs.length,26);}
    else assert.throws(run,ColourInputError);
   }
  }
 }
 const treatment:ComposerTreatments={'accent.background':{kind:'tone',base:'default',steps:1}};
 const edited=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',treatment);
 assert.equal(edited.roles['accent.background'],adjustColourTone('#002E51',1).hex);
 assert.notEqual(edited.roles['accent.background'],resolveComposerPreview('#EB7E00','#D4EAFF','#226688','light',treatment).roles['accent.background']);
 assert.equal(composerToneBase(treatment['accent.background']),'default');assert.equal(composerToneBase('pale'),'pale');
});

test('invalid tone shapes, unsafe themes and insufficient contrast reject without mutation',()=>{
 const resolve=(value:unknown)=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{'surface.section':value} as ComposerTreatments);
 for(const value of [null,{},[],{kind:'tone',base:'default',steps:NaN},{kind:'tone',base:'default',steps:'1'},{kind:'tone',base:'bad',steps:1},{kind:'tone',base:'default',steps:26},{kind:'tone',base:'default',steps:1,hex:'#000000'},{kind:'tone',base:'default',steps:1.5}])assert.throws(()=>resolve(value),ColourInputError);
 assert.throws(()=>resolve({kind:'tone',base:'default',steps:-20}),ColourInputError);
 assert.throws(()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','dark',{'surface.page':{kind:'tone',base:'default',steps:2}}),ColourInputError);
 const policy={kind:'tone',base:'shade',steps:1} as const,treatments={'accent.background':policy};
 const before=JSON.stringify(treatments);resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',treatments);assert.equal(JSON.stringify(treatments),before);
});

test('all28 existing roles support closed tone edits and paired foregrounds resolve independently of key order',()=>{
 for(const theme of ['light','dark','desert'] as const){
  const plain=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme);
  for(const role of colourRoles){
   assert.deepEqual(resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{[role]:{kind:'tone',base:'default',steps:0}}),plain);
   const scale=composerRoleTones('#EB7E00','#D4EAFF','#002E51',theme,role);
   assert.equal(scale.original,plain.roles[role]);assert.ok(scale.tones.some(t=>t.steps===0&&t.available));
   for(const tone of scale.tones){
    const run=()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{[role]:{kind:'tone',base:'default',steps:tone.steps}});
    if(tone.available)assert.equal(run().roles[role],tone.hex);else assert.throws(run,ColourInputError);
   }
  }
 }
 const foreground={kind:'tone',base:'default',steps:0} as const,background={kind:'tone',base:'default',steps:-15} as const;
 const a=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{'status.success.foreground':foreground,'status.success.background':background});
 const b=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{'status.success.background':background,'status.success.foreground':foreground});
 assert.deepEqual(a,b);assert.equal(a.roles['status.success.foreground'],'#FFFFFF');
 const scale=composerRoleTones('#EB7E00','#D4EAFF','#002E51','light','status.success.foreground',{'status.success.background':background,'status.success.foreground':foreground});
 assert.equal(scale.original,'#FFFFFF');
 assert.throws(()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{'text.primary':'pale'}),ColourInputError);
 assert.throws(()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{'text.primary':{kind:'tone',base:'pale',steps:0}}),ColourInputError);
});

test('Neutral is explicit and theme-safe, preserving old outputs and unrelated sources when omitted',()=>{
 for(const theme of ['light','dark','desert'] as const){
  const old=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme);
  assert.deepEqual(resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{},undefined),old);
  const warm=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{},'#B8A692');
  const cool=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme,{},'#8499B1');
  assert.notEqual(warm.roles['text.primary'],cool.roles['text.primary']);
  if(theme!=='desert')assert.notEqual(warm.roles['surface.raised'],cool.roles['surface.raised']);
  else assert.equal(warm.roles['surface.page'],old.roles['surface.page']);
  for(const role of ['action.primary.background','action.secondary.background','accent.background','status.success.background'] as const)assert.equal(warm.roles[role],old.roles[role]);
  assert.equal(warm.pairs.length,26);
 }
 for(const bad of [null,'bad',123])assert.throws(()=>resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light',{},bad as string),ColourInputError);
});
