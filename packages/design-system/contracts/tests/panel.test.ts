import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultSidePanelPolicy,validatePanelPolicy,resolvePanelOverrides,panelOverrides,PanelPolicyError,panelCapability,validatePublishedDesign,resolvePublishedPanel,panelBaselineReference,defaultSideMenuPanelPolicy,validateSideMenuPanelPolicy,defaultPanelWidthLimits,panelWidthLimitBounds,panelWidthVariables,panelShellWidthLimits} from '../src/index';

test('width limits are optional, detached, bounded and explained at their actual field',()=>{
 const {widthLimits,...legacy}=defaultSidePanelPolicy;void widthLimits;
 assert.equal(Object.hasOwn(validatePanelPolicy(legacy),'widthLimits'),false);
 const input={...defaultSidePanelPolicy,widthLimits:{minimum:8,mainMinimum:24}},output=validatePanelPolicy(input);
 input.widthLimits.minimum=16;assert.equal(output.widthLimits!.minimum,8);assert.ok(Object.isFrozen(output.widthLimits));
 for(const [limits,path]of [[{minimum:-1,mainMinimum:24},'minimum'],[{minimum:panelWidthLimitBounds.minimum.maximum+1,mainMinimum:24},'minimum'],[{minimum:1.5,mainMinimum:24},'minimum'],[{minimum:'SENSITIVE_CANARY',mainMinimum:24},'minimum'],[{minimum:0,mainMinimum:Infinity},'mainMinimum'],[{minimum:0},'mainMinimum']] as const){
  assert.throws(()=>validatePanelPolicy({...defaultSidePanelPolicy,widthLimits:limits}),cause=>{assert.ok(cause instanceof PanelPolicyError);assert.deepEqual(cause.issues[0]!.path,['widthLimits',path]);assert.equal(JSON.stringify(cause.issues).includes('SENSITIVE_CANARY'),false);return true;});
 }
 assert.throws(()=>validatePanelPolicy({...defaultSidePanelPolicy,widthLimits:{...defaultPanelWidthLimits,css:'bad'}}));
});
test('fractional modal and non-modal widths have no hidden floor; explicit floors are consumed',()=>{
 for(const [width,expected]of [['sixth',100/6],['eighth',100/8]] as const){
  const policy=validatePanelPolicy({...defaultSidePanelPolicy,width}),variables=panelWidthVariables(policy,false);
  const modal=/,([^,]+)dvw\)\)$/.exec(variables['--ds-side-panel-width'])!,overlay=/,([^,]+)%\)\)$/.exec(variables['--ds-side-panel-overlay-width'])!;
  assert.ok(Math.abs(Number(modal[1])-expected)<1e-9);assert.ok(Math.abs(Number(overlay[1])-expected)<1e-9);
  assert.match(variables['--ds-side-panel-width'],/max\(0rem,/);assert.match(variables['--ds-side-panel-overlay-width'],/max\(0rem,/);
  assert.deepEqual(panelShellWidthLimits(policy),{mainMinimum:'24rem',sideMinimum:'0rem'});
  const limited={...policy,widthLimits:{minimum:16,mainMinimum:32}},limitedVariables=panelWidthVariables(limited,false);
  assert.match(limitedVariables['--ds-side-panel-width'],/max\(16rem,/);assert.match(limitedVariables['--ds-side-panel-overlay-width'],/max\(16rem,/);
  assert.deepEqual(panelShellWidthLimits(limited),{mainMinimum:'32rem',sideMinimum:'16rem'});
 }
 const mobile=validatePanelPolicy({...defaultSidePanelPolicy,mobile:{mode:'side-overlay',height:'viewport',widthPercent:80}});
 assert.equal(panelWidthVariables(mobile,true)['--ds-side-panel-width'],'min(100dvw,max(0rem,80dvw))');
 const fullscreen=validatePanelPolicy({...mobile,mobile:{mode:'fullscreen-overlay',height:'viewport'}});
 assert.equal(panelWidthVariables(fullscreen,true)['--ds-side-panel-width'],'min(100dvw,max(0rem,100dvw))');
});
test('side menu width limits are selected independently rather than copied from ordinary panel values',()=>{
 const panel=validatePanelPolicy({...defaultSidePanelPolicy,widthLimits:{minimum:16,mainMinimum:32}});
 const menu=validateSideMenuPanelPolicy({...defaultSideMenuPanelPolicy,width:'eighth'});
 assert.deepEqual(panelShellWidthLimits(panel),{mainMinimum:'32rem',sideMinimum:'16rem'});
 assert.deepEqual(panelShellWidthLimits(menu),{mainMinimum:'24rem',sideMinimum:'0rem'});
 const {widthLimits,...legacy}=defaultSideMenuPanelPolicy;void widthLimits;
 assert.equal(Object.hasOwn(validateSideMenuPanelPolicy(legacy),'widthLimits'),false);
 assert.throws(()=>validateSideMenuPanelPolicy({...menu,widthLimits:{minimum:-1,mainMinimum:24}}));
});
test('panel descriptors and server-safe validation share every advertised choice',()=>{
 const {heightLimits,...legacyDefault}=defaultSidePanelPolicy;void heightLimits;
 for(const [field,setting]of Object.entries(panelCapability.settings))if(setting.kind==='choice')for(const value of setting.values)assert.equal((validatePanelPolicy({...field==='height'?legacyDefault:defaultSidePanelPolicy,[field]:value}) as Record<string,unknown>)[field],value);
 assert.equal(validatePanelPolicy({...defaultSidePanelPolicy,shadow:'raised'}).width,'third');assert.equal('shadow'in validatePanelPolicy({...defaultSidePanelPolicy,shadow:'raised'}),false);
});
test('new panel and side-menu height limits use one validator and replace concrete legacy fields only when selected',()=>{
 const {heightLimits,...legacyPanel}=defaultSidePanelPolicy;void heightLimits;
 const input={...legacyPanel,height:'parent',mobile:{mode:'side-overlay',height:'viewport'}};
 const old=validatePanelPolicy(input);assert.equal(old.height,'parent');assert.equal(old.mobile!.height,'viewport');assert.equal(Object.hasOwn(old,'heightLimits'),false);
 const migrated=validatePanelPolicy({...input,heightLimits:{minimum:'content',maximum:'available-viewport'}});
 assert.deepEqual(migrated.heightLimits,{minimum:'content',maximum:'available-viewport'});assert.ok(Object.isFrozen(migrated.heightLimits));
 assert.equal(Object.hasOwn(migrated,'height'),false);assert.equal(Object.hasOwn(migrated.mobile!,'height'),false);
 const {heightLimits:menuLimits,...legacyMenu}=defaultSideMenuPanelPolicy;void menuLimits;
 assert.equal(validateSideMenuPanelPolicy({...legacyMenu,height:'viewport'}).height,'viewport');
 assert.deepEqual(validateSideMenuPanelPolicy({...legacyMenu,height:'viewport',heightLimits:migrated.heightLimits}).heightLimits,migrated.heightLimits);
 assert.throws(()=>validatePanelPolicy({...defaultSidePanelPolicy,heightLimits:{minimum:'content',maximum:'SENSITIVE_CANARY'}}),cause=>{assert.ok(cause instanceof PanelPolicyError);assert.deepEqual(cause.issues[0]!.path,['heightLimits','maximum']);assert.equal(JSON.stringify(cause.issues).includes('SENSITIVE_CANARY'),false);return true;});
});
test('field issues explain bounds and mobile constraints without disclosing rejected values',()=>{
 for(const [value,path]of [[{...defaultSidePanelPolicy,width:'SENSITIVE_CANARY'},['width']],[{...defaultSidePanelPolicy,mobile:{mode:'side-overlay',height:'viewport',widthPercent:101}},['mobile','widthPercent']],[{...defaultSidePanelPolicy,mobile:{mode:'fullscreen-overlay',height:'content'}},['mobile','height']]] as const){assert.throws(()=>validatePanelPolicy(value),cause=>{assert.ok(cause instanceof PanelPolicyError);assert.deepEqual(cause.issues[0]!.path,path);assert.equal(JSON.stringify(cause.issues).includes('SENSITIVE_CANARY'),false);return true;});}
});
test('omission retains baseline inheritance, not copied resolved defaults',()=>{
 assert.deepEqual(panelOverrides({width:'quarter'}),{width:'quarter'});assert.deepEqual(resolvePanelOverrides({width:'quarter'}),{...defaultSidePanelPolicy,width:'quarter'});assert.deepEqual(panelOverrides({}),{});
});
test('published identity, baseline and capability versions are checked before application',()=>{
 const document={schema:'kanbien.published-design/v1',scope:'app.entity-smoke',designId:'design-one',version:1,capability:'surface.side-panel',capabilityVersion:1,baseline:panelBaselineReference,settings:{width:'quarter'}};
 const selection={scope:document.scope,designId:document.designId,version:1};assert.equal(resolvePublishedPanel(selection,document).width,'quarter');
 for(const patch of [{capabilityVersion:2},{baseline:{...panelBaselineReference,version:2}},{version:0},{settings:{css:'SENSITIVE_CANARY'}}])assert.throws(()=>validatePublishedDesign({...document,...patch}));
 assert.throws(()=>resolvePublishedPanel({...selection,version:2},document));
});
