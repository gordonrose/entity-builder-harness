import test from 'node:test';
import assert from 'node:assert/strict';
import {renderToStaticMarkup} from 'react-dom/server';
import {SidePanel,SidePanelLayout,SurfacesScope,defaultSidePanelPolicy,defaultSurfacesPolicy,validateSurfaces,shellPanelWidths,resolveShellLayout,shadowPresets} from '../index.js';
import {sidePanelShell,panelPresentation} from '../06.patterns/SidePanel/SidePanel.js';
import {sidePanelShell as contractPanelShell,panelPresentation as contractPanelPresentation,panelBorderVariables,panelFrameBorderVariables} from '@kanbien/design-system-contracts/panel';
test('nested panel layouts leave content landmarks to their supplied content',()=>{
 const html=renderToStaticMarkup(<SidePanelLayout open title="Menu" onOpenChange={()=>{}} panel={<nav aria-label="Page menu"/>}><SidePanelLayout open title="Settings" onOpenChange={()=>{}} panel={<p>Settings fields</p>}><main>Page content</main></SidePanelLayout></SidePanelLayout>);
 assert.equal((html.match(/role="group" aria-label="Shell content"/g)??[]).length,2);
 assert.doesNotMatch(html,/role="region" aria-label="Shell content"/);
 assert.doesNotMatch(html,/role="group" aria-label="Shell content" tabindex="0"/);
 assert.doesNotMatch(html,/<section[^>]*data-shell-slot="main"/);
 assert.match(html,/<main>Page content<\/main>/);
});
test('panel rendering forwards contract presentation without copying defaults',()=>{
 assert.equal(sidePanelShell,contractPanelShell);assert.equal(panelPresentation,contractPanelPresentation);
 assert.deepEqual(panelBorderVariables(false),{'--ds-surface-border-width':'0px'});
 assert.deepEqual(panelBorderVariables(true),{});
 assert.deepEqual(panelFrameBorderVariables(undefined),{});
 assert.deepEqual(panelFrameBorderVariables(true),{borderWidth:0});
});
test('sixth and eighth docked fractions use selected minima rather than the old hidden floor',()=>{
 for(const width of ['sixth','eighth'] as const){
  const policy={...defaultSidePanelPolicy,width},layout=resolveShellLayout(sidePanelShell(policy,true));
  assert.equal(layout.breakpoint,40);assert.equal(layout.policy.sideMinimum,'0rem');
  const explicit=resolveShellLayout(sidePanelShell({...policy,widthLimits:{minimum:16,mainMinimum:24}},true));
  assert.equal(explicit.breakpoint,width==='sixth'?96:128);
 }
});
test('mobile panel presentation and heights are explicit and preserve legacy defaults',()=>{
 const {heightLimits,...legacyDefault}=defaultSidePanelPolicy;void heightLimits;
 assert.deepEqual(panelPresentation(defaultSidePanelPolicy,true),{mode:'docked',height:'parent',mobile:undefined});
 assert.equal(panelPresentation({...defaultSidePanelPolicy,mode:'overlay'},true).height,'viewport');
 for(const mode of ['top-push','side-overlay','fullscreen-overlay'] as const){const policy=validateSurfaces({...defaultSurfacesPolicy,panel:{...legacyDefault,height:'content',mobile:{mode,height:mode==='fullscreen-overlay'?'viewport':'content'}}}).panel!;assert.ok(Object.isFrozen(policy.mobile));assert.equal(panelPresentation(policy,false).height,'content');assert.equal(panelPresentation(policy,true).mode,mode==='top-push'?'docked':'overlay');assert.equal(panelPresentation(policy,true).mobile,mode);}
 for(const panel of [{...defaultSidePanelPolicy,height:undefined},{...defaultSidePanelPolicy,height:'fixed'},{...defaultSidePanelPolicy,mobile:null},{...defaultSidePanelPolicy,mobile:{mode:'top-push',height:'parent'}},{...defaultSidePanelPolicy,mobile:{mode:'fullscreen-overlay',height:'content'}},{...defaultSidePanelPolicy,mobile:{mode:'side-overlay',height:'content',width:100}},{...defaultSidePanelPolicy,mobile:{mode:'unknown',height:'viewport'}}])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,panel}),/surfaces.policy/);
});
test('mobile side width is optional, bounded, detached and side-overlay only',()=>{
 const mobile={mode:'side-overlay' as const,height:'viewport' as const,widthPercent:90};
 const policy=validateSurfaces({...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,mobile}});
 mobile.widthPercent=50;assert.equal(policy.panel!.mobile!.widthPercent,90);assert.ok(Object.isFrozen(policy.panel!.mobile));
 for(const widthPercent of [50,75,80,90,100])assert.equal(validateSurfaces({...policy,panel:{...policy.panel,mobile:{...mobile,widthPercent}}}).panel!.mobile!.widthPercent,widthPercent);
 for(const widthPercent of [undefined,null,'90',0,49,101,80.5,NaN,Infinity,-Infinity])assert.throws(()=>validateSurfaces({...policy,panel:{...policy.panel,mobile:{...mobile,widthPercent}}}),/surfaces.policy/);
 for(const mode of ['top-push','fullscreen-overlay'])assert.throws(()=>validateSurfaces({...policy,panel:{...policy.panel,mobile:{...mobile,mode}}}),/surfaces.policy/);
 const legacy=validateSurfaces({...policy,panel:{...policy.panel,mobile:{mode:'side-overlay',height:'viewport'}}});assert.equal(Object.hasOwn(legacy.panel!.mobile!,'widthPercent'),false);assert.deepEqual(validateSurfaces(legacy),legacy);
});
test('panel policy is optional, closed and detached with existing width fractions',()=>{
 const raw={...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy}},p=validateSurfaces(raw);raw.panel.padding=0;assert.equal(p.panel!.padding,'surfaceInset');assert.ok(Object.isFrozen(p.panel));
 assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'panel'),false);
 for(const shadow of shadowPresets){const migrated=validateSurfaces({...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,shadow}});assert.deepEqual(migrated.panel,defaultSidePanelPolicy);assert.equal(Object.hasOwn(migrated.panel!,'shadow'),false);assert.deepEqual(validateSurfaces(migrated),migrated);}
 for(const panel of [undefined,null,{}, {...defaultSidePanelPolicy,width:'sixteenth'}, {...defaultSidePanelPolicy,side:'left'}, {...defaultSidePanelPolicy,mode:'nonmodal-overlay'}, {...defaultSidePanelPolicy,padding:10}, {...defaultSidePanelPolicy,gap:1.5}, {...defaultSidePanelPolicy,tone:'unknown'}, {...defaultSidePanelPolicy,shadow:'unknown'}, {...defaultSidePanelPolicy,open:true}])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,panel}),/surfaces.policy/);
 for(const width of shellPanelWidths)for(const side of ['start','end'] as const){const policy=validateSurfaces({...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,width,side}}).panel!,layout=resolveShellLayout(sidePanelShell(policy,true));assert.ok(layout.mainTracks>=6);assert.equal(layout.order[side==='start'?0:1],'primary-panel');assert.equal(sidePanelShell({...policy,mode:'overlay'},true).sides['primary-panel'],null);assert.equal(sidePanelShell(policy,false).sides['primary-panel'],null);}
 const nonmodal=validateSurfaces({...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,mode:'overlay-nonmodal'}}).panel!,overlay=resolveShellLayout(sidePanelShell(nonmodal,true));assert.equal(overlay.mainTracks,24);assert.equal(overlay.policy.sides['primary-panel']!.mode,'overlay');
});
test('runtime panels use native landmarks and labelled native dialog with closed props',()=>{
 const html=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,panel:defaultSidePanelPolicy}}><SidePanelLayout open title="Properties" onOpenChange={()=>{}} panel={<p>Editable details</p>}><p>Main</p></SidePanelLayout></SurfacesScope>);assert.match(html,/data-ds-shell="side-panel"/);assert.match(html,/data-panel-mode="docked"/);assert.match(html,/<aside/);assert.match(html,/Close properties/);assert.match(html,/class="ds-side-panel-frame"/);assert.doesNotMatch(html,/class="ds-side-panel ds-shadow/);
 assert.match(html,/<h2[^>]+class="ds-type ds-heading ds-type--heading-3 ds-panel-header-title"[^>]+data-typography-role="heading-3"/);
 assert.match(html,/<div class="ds-side-panel-body ds-scrollbar--minor" role="region" aria-labelledby="[^"]+" tabindex="0">/);
 assert.doesNotMatch(html,/ds-side-panel-body ds-scrollbar--major/);
 const modal=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,mode:'overlay'}}}><SidePanel open={false} title="Properties" onOpenChange={()=>{}}>Details</SidePanel></SurfacesScope>);assert.match(modal,/<dialog/);assert.match(modal,/aria-modal="true"/);assert.doesNotMatch(modal,/<dialog[^>]*\sopen[=\s>]/);
 const nonmodal=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,mode:'overlay-nonmodal'}}}><SidePanelLayout open title="Properties" onOpenChange={()=>{}} panel="Details">Main</SidePanelLayout></SurfacesScope>);assert.match(nonmodal,/<aside[^>]+data-panel-mode="overlay-nonmodal"/);assert.doesNotMatch(nonmodal,/aria-modal|<dialog/);
 for(const props of [{title:''},{title:'x'.repeat(121)},{open:'true'},{style:{color:'red'}},{onOpenChange:null}])assert.throws(()=>renderToStaticMarkup(<SidePanel open={false} title="Properties" onOpenChange={()=>{}} {...props as any}>Details</SidePanel>),/surfaces.policy/);
});
