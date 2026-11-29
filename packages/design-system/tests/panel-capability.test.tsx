import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {capabilityFamilies,capabilitiesByFamily,panelCapability,validatePanelSettings,heightLimitCapability,scrollBoundaryCapability,type CapabilitySetting} from '../capabilities/index.js';
import {defaultSidePanelPolicy,defaultSurfacesPolicy,validateSurfaces,type SidePanelPolicy} from '../surfaces.js';
import {SidePanel,panelPresentation} from '../06.patterns/SidePanel/SidePanel.js';
import {SurfacesScope} from '../04.providers/SurfacesScope.js';
import {LayoutInputError} from '../validation.js';
import {colourToneStepRange,adjustColourTone} from '../colour/tones.js';
import {validatePanelPolicy,PanelPolicyError} from '@kanbien/design-system-contracts';

test('the renderer and discovery entry use the same shared server-safe admission function',()=>{
 assert.equal(validatePanelSettings,validatePanelPolicy);
 assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,width:'SENSITIVE_CANARY'}}),cause=>{
  assert.ok(cause instanceof PanelPolicyError);assert.deepEqual(cause.issues[0]!.path,['width']);return true;
 });
});

const complete={...defaultSidePanelPolicy,showHeader:true,colour:'accent.background',toneSteps:-2,height:'content',mobile:{mode:'side-overlay',height:'viewport',widthPercent:80}} as const satisfies SidePanelPolicy;
const {heightLimits:modernHeightLimits,...legacyDefault}=defaultSidePanelPolicy;void modernHeightLimits;
const rejected=(value:unknown)=>assert.throws(()=>validatePanelSettings(value),error=>error instanceof LayoutInputError&&error.message==='surfaces.policy');

test('family discovery exposes the implemented layout contracts and immutable panel data',()=>{
 assert.deepEqual(Object.keys(capabilitiesByFamily),capabilityFamilies);
 assert.deepEqual(capabilitiesByFamily.layout,[heightLimitCapability,scrollBoundaryCapability]);assert.deepEqual(capabilitiesByFamily['form-controls'],[]);
 assert.equal(capabilitiesByFamily['surfaces-and-spaces'][0],panelCapability);
 assert.equal(panelCapability.id,'surface.side-panel');assert.equal(panelCapability.version,1);assert.equal(panelCapability.status,'pilot');
 assert.deepEqual(JSON.parse(JSON.stringify(panelCapability)),panelCapability);
 const frozen=(value:object)=>{assert.ok(Object.isFrozen(value));for(const nested of Object.values(value))if(nested&&typeof nested==='object')frozen(nested);};
 frozen(capabilitiesByFamily);assert.deepEqual(panelCapability.defaults,defaultSidePanelPolicy);
 assert.notEqual(panelCapability.defaults,defaultSidePanelPolicy);
});

test('description covers all current editable fields, nested fields and required defaults',()=>{
 assert.deepEqual(Object.keys(panelCapability.settings).sort(),Object.keys(complete).sort());
 assert.deepEqual(Object.keys(panelCapability.settings.mobile.settings).sort(),Object.keys(complete.mobile).sort());
 for(const [key,description] of Object.entries(panelCapability.settings)){
  assert.ok(description.description.length>10);assert.equal(description.variantOverride,key!=='height');
  if(description.required)assert.ok(Object.hasOwn(defaultSidePanelPolicy,key));
 }
 assert.deepEqual(validatePanelSettings(defaultSidePanelPolicy),defaultSidePanelPolicy);
 assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'panel'),false);
});

test('every advertised top-level choice passes owner admission; invented choices fail',()=>{
 for(const [key,description] of Object.entries(panelCapability.settings) as [keyof SidePanelPolicy,CapabilitySetting][]){
  if(description.kind!=='choice')continue;
  for(const value of description.values)assert.equal(validatePanelSettings({...key==='height'?legacyDefault:defaultSidePanelPolicy,[key]:value})[key],value,key);
  rejected({...defaultSidePanelPolicy,[key]:'PRIVATE_CANARY'});
 }
 for(const key of ['colour','height','toneSteps','mobile'])rejected({...defaultSidePanelPolicy,[key]:undefined});
 for(const [key,description] of Object.entries(panelCapability.settings))if(description.required){const input:Record<string,unknown>={...defaultSidePanelPolicy};delete input[key];rejected(input);}
});

test('tone steps share the colour owner bounds and reject fractional or nonfinite values',()=>{
 const settings=panelCapability.settings.toneSteps;assert.equal(settings.minimum,colourToneStepRange.minimum);assert.equal(settings.maximum,colourToneStepRange.maximum);
 for(let toneSteps=settings.minimum;toneSteps<=settings.maximum;toneSteps++){
  assert.equal(validatePanelSettings({...defaultSidePanelPolicy,toneSteps}).toneSteps,toneSteps);
  assert.equal(adjustColourTone('#567890',toneSteps).steps,toneSteps);
 }
 for(const toneSteps of [settings.minimum-1,settings.maximum+1,.5,NaN,Infinity,'1',null])rejected({...defaultSidePanelPolicy,toneSteps});
});

test('mobile choices and conditional rules match actual presentation without new behaviours',()=>{
 const settings=panelCapability.settings.mobile.settings;
 for(const mode of settings.mode.values)for(const height of settings.height.values){
  const input={...legacyDefault,mobile:{mode,height}};
  if(mode==='fullscreen-overlay'&&height!=='viewport'){rejected(input);continue;}
  const policy=validatePanelSettings(input),presentation=panelPresentation(policy,true);
  assert.equal(presentation.mode,mode==='top-push'?'docked':'overlay');
  assert.equal(presentation.mobile,mode);assert.equal(presentation.height,height);
  assert.deepEqual(panelPresentation(policy,false),panelPresentation(defaultSidePanelPolicy,false));
 }
 for(const mode of ['other',undefined])rejected({...complete,mobile:{...complete.mobile,mode}});
 for(const height of ['parent',undefined])rejected({...complete,mobile:{...complete.mobile,height}});
 for(const widthPercent of [settings.widthPercent.minimum,80,settings.widthPercent.maximum])assert.equal(validatePanelSettings({...complete,mobile:{...complete.mobile,widthPercent}}).mobile!.widthPercent,widthPercent);
 for(const widthPercent of [49,101,80.5,NaN,Infinity,'80',undefined])rejected({...complete,mobile:{...complete.mobile,widthPercent}});
 for(const mode of ['top-push','fullscreen-overlay'])rejected({...complete,mobile:{...complete.mobile,mode}});
});

test('application inputs and invariant override attempts cannot enter saved panel settings',()=>{
 for(const key of [...panelCapability.applicationInputs,'focusTrap','ariaModal','restoreFocus','breakpoint','style','css','invariants','settings','schema','unknown'])rejected({...defaultSidePanelPolicy,[key]:false});
 rejected({...complete,mobile:{...complete.mobile,focusTrap:false}});
 rejected({...defaultSidePanelPolicy,colour:'#FFFFFF'});
 assert.equal(panelCapability.invariants.length,5);
 assert.ok(panelCapability.invariants.every(rule=>rule.description.length>10));
});

test('admission remains detached and preserves legacy normalisation instead of creating an editor escape',()=>{
 const input={...complete,mobile:{...complete.mobile,widthPercent:Number(complete.mobile.widthPercent)}};const before=JSON.stringify(input),output=validatePanelSettings(input);
 assert.equal(JSON.stringify(input),before);input.mobile.widthPercent=90;
 assert.equal(output.mobile!.widthPercent,80);assert.ok(Object.isFrozen(output));assert.ok(Object.isFrozen(output.mobile));
 assert.deepEqual(validatePanelSettings(output),output);
 assert.equal(Object.hasOwn(panelCapability.settings,'shadow'),false);
 assert.deepEqual(validatePanelSettings({...defaultSidePanelPolicy,shadow:'floating'}),defaultSidePanelPolicy);
 rejected({...defaultSidePanelPolicy,shadow:'invented'});
});

test('current Design One saved panel has the same admitted values and existing renderer output',()=>{
 const settings=JSON.parse(readFileSync(new URL('../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8'));
 const before=JSON.stringify(settings),policy=validateSurfaces(settings.surfaces).panel??defaultSidePanelPolicy;
 const admitted=validatePanelSettings(policy);assert.deepEqual(admitted,policy);assert.equal(JSON.stringify(settings),before);
 const render=(panel:SidePanelPolicy)=>renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,panel}}><SidePanel open title="Details" onOpenChange={()=>{}}>Body</SidePanel></SurfacesScope>);
 assert.equal(render(admitted),render(policy));
 const modal=render({...admitted,mode:'overlay'});assert.match(modal,/<dialog/);assert.match(modal,/aria-modal="true"/);assert.match(modal,/Close details/);
 rejected({...admitted,mode:'squeezed-overlay'});
});
