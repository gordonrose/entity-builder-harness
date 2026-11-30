import test from 'node:test';
import assert from 'node:assert/strict';
import {zipSync,unzipSync,strToU8,strFromU8} from 'fflate';
import {renderToStaticMarkup} from 'react-dom/server';
import {DesignSettingsScope} from '../04.providers/DesignSettingsScope.js';
import {DesignProvider} from '../04.providers/DesignProvider.js';
import {ActionsScope} from '../04.providers/ActionsScope.js';
import {defaultActionPolicy} from '../action-policy.js';
import {defaultFieldPolicy} from '../fields.js';
import {defaultDropdownSettings} from '../field-elements.js';
import {LayoutPrimitivesScope} from '../04.providers/LayoutPrimitivesScope.js';
import {defaultLayoutPrimitivesPolicy} from '../layout-primitives.js';
import {defaultSurfacesPolicy,defaultSidePanelPolicy} from '../surfaces.js';
import {defaultCursors,defaultCursorAppearance,defaultResizeBarPolicy,defaultScrollbars} from '../surfaces.js';
import {Surface,PageBackground} from '../05.primitives/Surface/Surface.js';
import {SidePanel} from '../06.patterns/SidePanel/SidePanel.js';
import {Dialog} from '../07.components/Dialog/Dialog.js';
import {defaultModalPolicy} from '../surfaces.js';
import {ShadowScope} from '../04.providers/ShadowScope.js';
import {FieldsScope} from '../04.providers/FieldsScope.js';
import {defaultShadowPolicy} from '../shadows.js';
import {settingTokenNames,type DesignSettings} from '../settings.js';
import {validateDesignSettings} from '../bundles/validate.js';
import {readDesignBundle,writeDesignBundle,bundleFilename,bundleLimits} from '../bundles/archive.js';
import {captureDesignSettings,readDesignTokens} from '../bundles/capture.js';
import {resolveComposerPreview} from '../colour/composer-runtime.js';
import {controlSizes,controlSizeSelections,controlSizingRanges,defaultControlSizingPolicy,validateControlSizeSelection,validateControlSizingPolicy,resolveControlSizing,PresentationPolicyError,type ControlSizeMetrics} from '@kanbien/design-system-contracts/foundations';
import {validatePublishedDesignSystem} from '@kanbien/design-system-contracts/design-system';
import {defaultTooltipSurfacePolicy} from '@kanbien/design-system-contracts';
import {defaultTooltipPolicy} from '@kanbien/design-system-contracts';
test('tooltip behaviour survives capture archive and publication without changing old settings',async()=>{
 const original=fixture();assert.equal(Object.hasOwn(original,'tooltip'),false);
 const tooltip={...defaultTooltipPolicy,openDelay:500,resetDelay:2000};
 const captured=captureDesignSettings({...original,tooltip},original);
 const restored=await readDesignBundle(await writeDesignBundle({settings:captured,fonts:[],files:{}}));
 const published=validatePublishedDesignSystem({schema:'kanbien.published-design-system/v1',designSystemId:'design-one',version:1,settings:restored.settings});
 assert.deepEqual(published.settings.tooltip,tooltip);assert.equal(Object.hasOwn(validateDesignSettings(original),'tooltip'),false);
 assert.throws(()=>validateDesignSettings({...original,tooltip:{...tooltip,openDelay:'PRIVATE_CANARY'}}),error=>error instanceof Error&&error.message==='design.settings');
});
import {TooltipSurface} from '../05.primitives/Surface/TooltipSurface.js';
test('tooltip surface and third scrollbar survive export publication and consumer rendering',async()=>{
 const surfaces={...defaultSurfacesPolicy,tooltip:{...defaultTooltipSurfacePolicy,maxWidth:20,maxHeight:8,typography:'caption' as const},scrollbars:{...defaultScrollbars,tooltip:{...defaultScrollbars.tooltip,thumb:'text.primary' as const}}};
 const settings=validateDesignSettings({...fixture(),surfaces}),restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));
 const published=validatePublishedDesignSystem({schema:'kanbien.published-design-system/v1',designSystemId:'design-one',version:1,settings:restored.settings});
 assert.deepEqual(restored.settings.surfaces,surfaces);assert.deepEqual(published.settings.surfaces,surfaces);
 const html=renderToStaticMarkup(<DesignSettingsScope settings={published.settings}><TooltipSurface>Published description</TooltipSurface></DesignSettingsScope>);
 assert.match(html,/--ds-tooltip-maximum-width:min\(100%, 20rem/);assert.match(html,/--ds-tooltip-maximum-height:max\(0px, min\(8rem/);assert.match(html,/ds-type--caption ds-scrollbar--tooltip/);
 assert.throws(()=>validateDesignSettings({...settings,surfaces:{...surfaces,tooltip:{...surfaces.tooltip,maxHeight:0}}}),/design.settings/);
});
import {ControlSizingScope} from '../04.providers/ControlSizingScope.js';
import {Button} from '../07.components/Actions/Actions.js';
import {TextInput} from '../07.components/Fields/TextInput.js';
import {SimpleSelect} from '../07.components/Fields/SimpleSelect.js';
import {TopNav} from '../07.components/TopNav/TopNav.js';
import {SecondaryNav} from '../07.components/SecondaryNav/SecondaryNav.js';
import {validateNavigationPolicy,defaultNavigationPolicy,resolveSecondaryNavAllocation,resolveSecondaryNavControlSize,type SecondaryNavAllocation} from '@kanbien/design-system-contracts';
import {spaceAllocationVariables} from '@kanbien/design-system-contracts/foundations';
function fixture():DesignSettings{
 const tokens=Object.fromEntries(settingTokenNames.map(k=>[k,k.endsWith('font-family')?'system-ui, sans-serif':k.endsWith('font-weight')?'400':k.endsWith('font-style')?'normal':k.endsWith('font-kerning')?'normal':k.endsWith('letter-spacing')?'0em':k.endsWith('line-height')?'1.5':k.endsWith('text-transform')?'none':k.includes('reading-max')||k.endsWith('maximum-reading')?'44rem':k.includes('wide-max')||k.endsWith('maximum-wide')?'80rem':'1rem']));
 return validateDesignSettings({schema:'kanbien.design-settings/v1',id:'preset-12345678-1234-1234-1234-123456789abc',name:'Harbour Editorial',description:'Quiet reading, strong opening.',source:{productId:'design-system-catalogue',designId:'design-one'},tokens,colours:null,actions:defaultActionPolicy,shadows:defaultShadowPolicy,page:null,regions:{},shells:{},authoring:{calibration:null,colours:null}});
}
test('shared control sizing admits coordinated presets and resolves explicit, parent and default selections',()=>{
 assert.deepEqual(controlSizes,['small','medium','large']);
 assert.deepEqual(controlSizeSelections,['inherit','small','medium','large']);
 assert.equal(defaultControlSizingPolicy.defaultSize,'medium');
 assert.deepEqual(defaultControlSizingPolicy.presets,{
  small:{height:2.25,fontSize:.875,lineHeight:1.5,paddingInline:.875,paddingBlock:.25,iconSize:1.09375,choiceSize:1},
  medium:{height:2.75,fontSize:1,lineHeight:1.5,paddingInline:1.125,paddingBlock:.375,iconSize:1.25,choiceSize:1.25},
  large:{height:3.25,fontSize:1.125,lineHeight:1.5,paddingInline:1.5,paddingBlock:.5,iconSize:1.40625,choiceSize:1.5},
 });
 assert.ok(Object.isFrozen(controlSizes)&&Object.isFrozen(controlSizeSelections)&&Object.isFrozen(controlSizingRanges));
 assert.ok(Object.isFrozen(defaultControlSizingPolicy)&&Object.isFrozen(defaultControlSizingPolicy.presets));
 const input=JSON.parse(JSON.stringify(defaultControlSizingPolicy));
 input.defaultSize='large';input.presets.small.height=2.5;
 const policy=validateControlSizingPolicy(input);
 input.presets.small.height=6;assert.equal(policy.presets.small.height,2.5);
 for(const size of controlSizes){
  assert.ok(Object.isFrozen(policy.presets[size]));
  for(const parent of controlSizeSelections){
   const explicit=resolveControlSizing(size,parent,policy);
   assert.equal(explicit.size,size);assert.deepEqual(explicit.metrics,policy.presets[size]);
   assert.ok(Object.isFrozen(explicit)&&Object.isFrozen(explicit.metrics));
  }
  assert.equal(resolveControlSizing('inherit',size,policy).size,size);
  const changedDefault={...policy,defaultSize:size};
  assert.equal(resolveControlSizing('inherit','inherit',changedDefault).size,size);
 }
 assert.equal(resolveControlSizing().size,'medium');
 assert.equal(resolveControlSizing('inherit','small',policy).metrics.height,2.5);
 // A nested inheriting scope passes the already resolved parent, not a DOM lookup.
 const parent=resolveControlSizing('small','large',policy);
 assert.deepEqual(resolveControlSizing('inherit',parent.size,policy),parent);
 const rejected=(run:()=>unknown,path:readonly string[],reason:string)=>assert.throws(run,cause=>{
  assert.ok(cause instanceof PresentationPolicyError);assert.equal(cause.code,'surfaces.policy');
  assert.deepEqual(cause.issues[0]!.path,path);assert.equal(cause.issues[0]!.code,'design.presentation.'+reason);
  assert.doesNotMatch(String(cause)+JSON.stringify(cause.issues),/SENSITIVE_CANARY/);return true;
 });
 for(const value of [null,undefined,'SENSITIVE_CANARY',3,[],true])rejected(()=>validateControlSizingPolicy(value),['controlSizing'],'object');
 rejected(()=>validateControlSizingPolicy({}),['controlSizing','defaultSize'],'required');
 rejected(()=>validateControlSizingPolicy({...policy,extra:'SENSITIVE_CANARY'}),['controlSizing'],'unknown-field');
 for(const value of ['inherit','SENSITIVE_CANARY',null,undefined,0,{}])rejected(()=>validateControlSizingPolicy({...policy,defaultSize:value}),['controlSizing','defaultSize'],'choice');
 for(const value of [null,undefined,'SENSITIVE_CANARY',{},'SMALL',1]){
  rejected(()=>validateControlSizeSelection(value),['controlSizing','size'],'choice');
  if(value!==undefined){
   rejected(()=>resolveControlSizing(value as never),['controlSizing','size'],'choice');
   rejected(()=>resolveControlSizing('small',value as never),['controlSizing','inheritedSize'],'choice');
  }
 }
 for(const size of controlSizes){
  const { [size]:removed,...missing }=policy.presets;void removed;
  rejected(()=>validateControlSizingPolicy({...policy,presets:missing}),['controlSizing','presets',size],'required');
  rejected(()=>validateControlSizingPolicy({...policy,presets:{...policy.presets,[size]:null}}),['controlSizing','presets',size],'object');
  rejected(()=>validateControlSizingPolicy({...policy,presets:{...policy.presets,[size]:{...policy.presets[size],extra:'SENSITIVE_CANARY'}}}),['controlSizing','presets',size],'unknown-field');
  for(const key of Object.keys(controlSizingRanges) as (keyof ControlSizeMetrics)[]){
   const range=controlSizingRanges[key];assert.ok(Object.isFrozen(range));
   const {[key]:removed,...missing}=policy.presets[size];void removed;
   const change=(metrics:unknown)=>({...policy,presets:{...policy.presets,[size]:metrics}});
   rejected(()=>validateControlSizingPolicy(change(missing)),['controlSizing','presets',size,key],'required');
   for(const value of [null,undefined,true,'SENSITIVE_CANARY',NaN,Infinity,-Infinity,range.minimum-.01,range.maximum+.01])rejected(()=>validateControlSizingPolicy(change({...policy.presets[size],[key]:value})),['controlSizing','presets',size,key],'range');
  }
 }
 rejected(()=>validateControlSizingPolicy({...policy,presets:{...policy.presets,extra:'SENSITIVE_CANARY'}}),['controlSizing','presets'],'unknown-field');
 for(const metrics of [{fontSize:2,lineHeight:2},{iconSize:2,paddingBlock:.25},{choiceSize:3}])rejected(()=>validateControlSizingPolicy({...policy,presets:{...policy.presets,small:{...policy.presets.small,height:2,...metrics}}}),['controlSizing','presets','small','height'],'fit');
 // Each declared endpoint is admitted with sufficient room for the other metrics.
 const roomy={height:6,fontSize:.75,lineHeight:1,paddingInline:0,paddingBlock:0,iconSize:.5,choiceSize:1};
 for(const key of Object.keys(controlSizingRanges) as (keyof ControlSizeMetrics)[])for(const value of Object.values(controlSizingRanges[key])){
  const checked=validateControlSizingPolicy({...policy,presets:{...policy.presets,small:{...roomy,[key]:value}}});
  assert.equal(checked.presets.small[key],value);
 }
});
test('navigation control sizing shares presets, retains legacy choices and rejects invalid selections',async()=>{
 const allocation:SecondaryNavAllocation={schema:'kanbien.space-allocation/v1',axis:'inline',slots:[{id:'spare',kind:'empty',preferred:20,minimum:0,priority:0},{id:'select',kind:'content',preferred:3,minimum:3,priority:1},{id:'save',kind:'content',preferred:1,minimum:1,priority:1,control:'square'}]};
 const base=fixture(),before=JSON.stringify(base),options=[{value:'one',label:'One'}];
 for(const size of controlSizes){
  const navigation=validateNavigationPolicy({...defaultNavigationPolicy,top:{controlSize:size},secondary:{...defaultNavigationPolicy.secondary,controlSize:size}});
  const settings=validateDesignSettings({...base,navigation});
  const restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));
  assert.deepEqual(restored.settings.navigation,navigation);
  assert.deepEqual(validatePublishedDesignSystem({schema:'kanbien.published-design-system/v1',designSystemId:'design-one',version:1,settings:restored.settings}).settings.navigation,navigation);
  const {id,name,description,...snapshot}=settings;void id;void name;void description;
  assert.deepEqual(captureDesignSettings(snapshot,settings).navigation,navigation);
  const controls=<><TopNav label="Top" brand={{label:'Home',href:'/'}} items={[{id:'one',label:'One',href:'/one'}]} end={<Button>Accessory</Button>}/><SecondaryNav label="Secondary" allocation={allocation} slots={{select:<FieldsScope><SimpleSelect label="Choice" options={options}/></FieldsScope>,save:<Button>Save</Button>}}/></>;
  const html=renderToStaticMarkup(<DesignSettingsScope settings={settings}>{controls}</DesignSettingsScope>);
  assert.equal((html.match(/--ds-l-span-initial:span 24/g)??[]).length,3);
  assert.equal((html.match(/--ds-l-span-xs:span 4/g)??[]).length,2);
  assert.equal((html.match(/--ds-l-span-xs:span 16/g)??[]).length,1);
  assert.equal((html.match(new RegExp('data-ds-control-size="'+size+'"','g'))??[]).length,5);
  assert.match(html,/--ds-allocation-source-unit:var\(--ds-control-height\)/);
  assert.match(html,new RegExp('--ds-control-height:'+defaultControlSizingPolicy.presets[size].height+'rem'));
 }
 const inherited=validateDesignSettings({...base,navigation:{...defaultNavigationPolicy,top:{controlSize:'inherit'},secondary:{...defaultNavigationPolicy.secondary,controlSize:'inherit'}},controlSizing:{...defaultControlSizingPolicy,defaultSize:'large'}});
 const html=renderToStaticMarkup(<DesignSettingsScope settings={inherited}><ControlSizingScope size="small"><TopNav label="Top inherited" brand={{label:'Home',href:'/'}} items={[]}/><SecondaryNav label="Secondary inherited" allocation={allocation} slots={{select:<SimpleSelect label="Inherited" options={options}/>,save:<Button>Save</Button>}}/></ControlSizingScope></DesignSettingsScope>);
 assert.equal((html.match(/data-ds-control-size="small"/g)??[]).length,3);assert.doesNotMatch(html,/data-ds-control-size="large"/);
 for(const size of controlSizes){
  const secondary={unit:('action-'+size) as 'action-small'|'action-medium'|'action-large',gap:'controlGap' as const};
  assert.equal(resolveSecondaryNavControlSize(secondary),size);
  assert.equal(resolveSecondaryNavControlSize({...secondary,controlSize:'inherit'}),'inherit');
  assert.equal(resolveSecondaryNavAllocation(allocation,{secondary}).unit,'control');
 }
 assert.equal(resolveSecondaryNavAllocation(allocation,{secondary:{unit:'contentGap',gap:0}}).unit,'contentGap');
 const resolved=resolveSecondaryNavAllocation(allocation,defaultNavigationPolicy);
 assert.equal(spaceAllocationVariables(resolved)['--ds-allocation-source-unit'],'var(--ds-control-height)');
 assert.equal(spaceAllocationVariables(resolved,80)['--ds-allocation-unit'],'80px');
 assert.equal(spaceAllocationVariables(resolved,80)['--ds-allocation-control-size'],'var(--ds-control-height)');
 assert.equal(spaceAllocationVariables(resolved,80,resolveControlSizing('large'))['--ds-control-height'],'3.25rem');
 for(const component of ['top','secondary'] as const)for(const controlSize of [null,undefined,4,'tiny','24px']){
  const policy={...defaultNavigationPolicy,[component]:{...defaultNavigationPolicy[component],controlSize}};
  assert.throws(()=>validateNavigationPolicy(policy),error=>error instanceof PresentationPolicyError&&error.issues[0]?.code==='design.presentation.choice'&&JSON.stringify(error.issues[0]?.path)===JSON.stringify(['navigation',component,'controlSize']));
  assert.throws(()=>validateDesignSettings({...base,navigation:policy}),/design.settings/);
 }
 assert.equal(JSON.stringify(base),before);
});
test('optional shared control sizing survives saved capture, ZIP and publication without changing older documents',async()=>{
 const old=fixture(),before=JSON.stringify(old);
 assert.equal(Object.hasOwn(old,'controlSizing'),false);
 const legacy=await readDesignBundle(await writeDesignBundle({settings:old,fonts:[],files:{}}));
 assert.deepEqual(legacy.settings,old);assert.equal(Object.hasOwn(legacy.settings,'controlSizing'),false);
 const controlSizing=validateControlSizingPolicy({...defaultControlSizingPolicy,defaultSize:'small',presets:{...defaultControlSizingPolicy.presets,medium:{...defaultControlSizingPolicy.presets.medium,fontSize:1.1}}});
 const settings=validateDesignSettings({...old,controlSizing});
 assert.deepEqual(settings.controlSizing,controlSizing);assert.notEqual(settings.controlSizing,controlSizing);
 const {id,name,description,...snapshot}=settings;void id;void name;void description;
 assert.deepEqual(captureDesignSettings(snapshot,settings).controlSizing,controlSizing);
 const input={settings,fonts:[],files:{}},bytes=await writeDesignBundle(input),restored=await readDesignBundle(bytes);
 assert.deepEqual(await writeDesignBundle(input),bytes);
 assert.deepEqual(restored.settings,settings);assert.deepEqual(Object.keys(restored.files).sort(),['manifest.json','settings.json']);
 const publication={schema:'kanbien.published-design-system/v1',designSystemId:'design-one',version:1,settings:restored.settings};
 assert.deepEqual(validatePublishedDesignSystem(publication).settings.controlSizing,controlSizing);
 const html=renderToStaticMarkup(<DesignSettingsScope settings={restored.settings}><Button>Saved default</Button><FieldsScope><TextInput id="saved-sized" label="Saved field"/></FieldsScope></DesignSettingsScope>);
 assert.equal((html.match(/data-ds-control-size="small"/g)??[]).length,2);
 const isolated=renderToStaticMarkup(<DesignSettingsScope settings={settings}><ControlSizingScope size="large"><DesignSettingsScope settings={null}><Button>Null boundary</Button><TextInput id="null-boundary" label="Null field"/></DesignSettingsScope><DesignSettingsScope settings={old}><Button>No foundation</Button></DesignSettingsScope></ControlSizingScope></DesignSettingsScope>);
 assert.doesNotMatch(isolated,/data-ds-control-size|--ds-control-font-size/);
 const other=renderToStaticMarkup(<DesignSettingsScope settings={settings}><ControlSizingScope size="large"><DesignSettingsScope settings={{...settings,controlSizing:{...controlSizing,defaultSize:'medium'}}}><Button>Other foundation</Button></DesignSettingsScope></ControlSizingScope></DesignSettingsScope>);
 assert.match(other,/data-ds-control-size="medium"/);assert.match(other,/--ds-control-font-size:1.1rem/);assert.doesNotMatch(other,/data-ds-control-size="large"/);
 assert.equal(JSON.stringify(old),before);
 for(const controlSizing of [undefined,null,{},'small',{...defaultControlSizingPolicy,defaultSize:'inherit'},{...defaultControlSizingPolicy,presets:{...defaultControlSizingPolicy.presets,small:{...defaultControlSizingPolicy.presets.small,height:Infinity}}}]){
  assert.throws(()=>validateDesignSettings({...old,controlSizing}),/design.settings/);
  assert.throws(()=>validatePublishedDesignSystem({...publication,settings:{...old,controlSizing}}),/design.settings/);
 }
});
test('thumbnail-select geometry round trips through ZIP as shared select settings, not option content',async()=>{
 const fields={...defaultFieldPolicy,elements:{select:{dropdown:{...defaultDropdownSettings,search:true,thumbnail:{lines:3 as const,shape:'circle' as const}}}}};
 const settings=validateDesignSettings({...fixture(),fields}),restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));
 assert.deepEqual(restored.settings.fields,fields);assert.deepEqual(Object.keys(restored.files).sort(),['manifest.json','settings.json']);
});
test('capture consumes only the explicit saved snapshot and retains identity/provenance',()=>{
 const base=fixture(),{id,name,description,...saved}=base;void id;void name;void description;
 const captured=captureDesignSettings(saved,{...base,name:'Renamed saved design'});
 assert.equal(captured.id,base.id);assert.equal(captured.name,'Renamed saved design');
 assert.deepEqual(captured.source,base.source);assert.deepEqual(captured.tokens,base.tokens);
 assert.throws(()=>captureDesignSettings({...saved,viewport:480} as typeof saved,base),/design.settings/);
 const fresh=captureDesignSettings(saved,null);assert.match(fresh.id,/^preset-/);
 const scope={ownerDocument:{defaultView:{getComputedStyle:(node:unknown)=>{assert.equal(node,scope);return {getPropertyValue:(key:string)=>base.tokens[key]};}}}};
 assert.deepEqual(readDesignTokens(scope as unknown as Element),base.tokens);
 assert.throws(()=>readDesignTokens({ownerDocument:{defaultView:null}} as unknown as Element),/scope is unavailable/);
});
test('named settings have stable identity and reject unsafe/unowned values',()=>{
 const s=fixture();assert.equal(bundleFilename(s.name),'harbour-editorial.zip');assert.equal(bundleFilename('../../日本語'),'design-preset.zip');
 assert.equal(validateDesignSettings({...s,name:' Another name '}).id,s.id);
 assert.equal(validateDesignSettings({...s,tokens:{...s.tokens,'--ds-layout-page-gutter':'24px'}}).tokens['--ds-layout-page-gutter'],'24px');
 for(const changes of [{name:' '},{id:'../../x'},{name:'x'.repeat(81)},{extra:true},{colours:{schema:'fake'}},{tokens:{...s.tokens,'--arbitrary':'red'}},{tokens:{...s.tokens,'--ds-typography-banner-font-family':'url(https://invalid)'}},{tokens:{...s.tokens,'--ds-layout-page-gutter':'calc(1rem)'}},{shadows:{...defaultShadowPolicy,strength:Infinity}},{authoring:{calibration:null,colours:{primary:'#123456'}}}])assert.throws(()=>validateDesignSettings({...s,...changes}),/design.settings/);
});
test('element role and lightness recipes survive portable save without resolved paint',async()=>{
 const old=fixture(),surfaces={...defaultSurfacesPolicy,border:{...defaultSurfacesPolicy.border,colourSteps:-2},card:{...defaultSurfacesPolicy.card,colour:'accent.background' as const,toneSteps:2},panel:{...defaultSidePanelPolicy,colour:'surface.section' as const,toneSteps:1},modal:{...defaultModalPolicy,colour:'surface.raised' as const,toneSteps:-1,backdropToneSteps:3},resizeBar:{...defaultResizeBarPolicy,colourSteps:-1},pageBackground:{kind:'solid' as const,baseColour:'surface.page' as const,baseSteps:-1}},shadows={...defaultShadowPolicy,colourSteps:-2};
 const settings=validateDesignSettings({...old,surfaces,shadows}),restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));
 assert.deepEqual(restored.settings.surfaces,surfaces);assert.deepEqual(restored.settings.shadows,shadows);assert.doesNotMatch(JSON.stringify(restored.settings.surfaces),/#[0-9a-f]{6}/i);
});
test('optional layout primitives retain old presets and travel through the same ZIP contract',async()=>{
 const old=fixture();assert.equal(Object.hasOwn(old,'layoutPrimitives'),false);
 const layoutPrimitives={...defaultLayoutPrimitivesPolicy,spaceUnit:.375,scaling:1.1,roles:{surfaceInset:{initial:3 as const,md:6 as const},contentGap:2 as const}};
 const surfaces={...defaultSurfacesPolicy,menu:{padding:'surfaceInset' as const,gap:2 as const},panel:{...defaultSidePanelPolicy,padding:'surfaceInset' as const,gap:'contentGap' as const},modal:{...defaultModalPolicy,padding:'surfaceInset' as const,gap:'controlGap' as const},divider:{...defaultSurfacesPolicy.divider,spacing:{surface:{before:'sectionGap' as const,after:'captionGap' as const},container:{before:0 as const,after:0 as const},menu:{before:1 as const,after:1 as const}}},resizeBar:{...defaultResizeBarPolicy,gap:'captionGap' as const}};
 const settings=validateDesignSettings({...old,layoutPrimitives,surfaces});
 const restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));
 assert.deepEqual(restored.settings.layoutPrimitives,layoutPrimitives);
 assert.deepEqual(restored.settings.surfaces,surfaces);
 const html=renderToStaticMarkup(<DesignSettingsScope settings={restored.settings}><LayoutPrimitivesScope><span>Consumer</span></LayoutPrimitivesScope></DesignSettingsScope>);
 assert.match(html,/--ds-space-4:1.65rem/);
 for(const value of [null,undefined,{...layoutPrimitives,scaling:0}])assert.throws(()=>validateDesignSettings({...old,layoutPrimitives:value}),/design.settings/);
});
test('optional surfaces round trip into a non-catalogue runtime consumer and preserve old presets',async()=>{
 const old=fixture();assert.equal(Object.hasOwn(old,'surfaces'),false);
 const policy={...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,mode:'overlay' as const,side:'start' as const},radius:1.25,nestedRadius:true,divider:{...defaultSurfacesPolicy.divider,depth:1.5,spacing:{surface:{before:7 as const,after:6 as const},container:{before:4 as const,after:5 as const},menu:{before:1 as const,after:2 as const}},effect:'inset' as const,strong:{width:3,style:'dashed' as const,colour:'text.primary' as const,colourMode:'surface-shade' as const,shade:'deep' as const}}};
 const settings=validateDesignSettings({...old,surfaces:policy}),restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));
 assert.deepEqual(restored.settings.surfaces,policy);
 const legacy=validateDesignSettings({...old,surfaces:{...policy,panel:{...policy.panel,shadow:'raised'}}});
 assert.deepEqual(legacy.surfaces,policy);
 const migrated=await readDesignBundle(await writeDesignBundle({settings:legacy,fonts:[],files:{}}));assert.equal(Object.hasOwn(migrated.settings.surfaces!.panel!,'shadow'),false);
 const nonmodal=validateDesignSettings({...old,surfaces:{...policy,panel:{...policy.panel,mode:'overlay-nonmodal'}}}),nonmodalRestored=await readDesignBundle(await writeDesignBundle({settings:nonmodal,fonts:[],files:{}}));assert.equal(nonmodalRestored.settings.surfaces!.panel!.mode,'overlay-nonmodal');
 const html=renderToStaticMarkup(<DesignSettingsScope settings={restored.settings}><Surface as="article">Consumer</Surface><SidePanel open={false} title="Runtime properties" onOpenChange={()=>{}}>Independent consumer</SidePanel><ShadowScope settings="local" policy={{...defaultShadowPolicy,softness:2}}/></DesignSettingsScope>);
 assert.match(html,/data-panel-mode="overlay"[^>]*data-panel-side="start"/);
 const {heightLimits,...legacyPanel}=policy.panel;assert.ok(heightLimits);
 const additions={...policy,panel:{...legacyPanel,height:'content' as const,mobile:{mode:'fullscreen-overlay' as const,height:'viewport' as const}},resizeBar:{thickness:3,colour:'border.control' as const,hoverColour:'focus.ring' as const},scrollbars:{major:{width:'auto' as const,thumb:'text.primary' as const,track:'surface.page' as const},minor:{width:'thin' as const,thumb:'text.secondary' as const,track:'surface.raised' as const}}};
 const portable=validateDesignSettings({...old,surfaces:additions}),portableRestored=await readDesignBundle(await writeDesignBundle({settings:portable,fonts:[],files:{}}));assert.deepEqual(portableRestored.settings.surfaces,additions);
 const migratedHeight=validateDesignSettings({...old,surfaces:{...additions,panel:{...additions.panel,heightLimits}}});
 const migratedHeightRestored=await readDesignBundle(await writeDesignBundle({settings:migratedHeight,fonts:[],files:{}}));
 assert.deepEqual(migratedHeightRestored.settings.surfaces,{...additions,panel:{...legacyPanel,heightLimits,mobile:{mode:'fullscreen-overlay'}}});
 const mobileWidth={...additions,panel:{...additions.panel,mobile:{mode:'side-overlay' as const,height:'content' as const,widthPercent:90}}};
 const mobileSettings=validateDesignSettings({...old,surfaces:mobileWidth}),mobileRestored=await readDesignBundle(await writeDesignBundle({settings:mobileSettings,fonts:[],files:{}}));assert.deepEqual(mobileRestored.settings.surfaces,mobileWidth);
 const interactive={...mobileWidth,cursors:{...defaultCursors,pointer:'default' as const},resizeBar:{...defaultResizeBarPolicy,appearance:'double' as const,length:72,radius:4,track:'surface.section' as const},scrollbars:{...defaultScrollbars,major:{...defaultScrollbars.major,appearance:{thickness:20,radius:10,inset:4,hover:'text.primary' as const}}}};
 const interactiveSettings=validateDesignSettings({...old,surfaces:interactive}),interactiveRestored=await readDesignBundle(await writeDesignBundle({settings:interactiveSettings,fonts:[],files:{}}));assert.deepEqual(interactiveRestored.settings.surfaces,interactive);
 const custom={...interactive,cursorAppearance:Object.fromEntries(Object.keys(defaultCursors).map(key=>[key,{...defaultCursorAppearance,style:'two-tone' as const}])),resizeBar:{...interactive.resizeBar,gap:5 as const}};
 const customSettings=validateDesignSettings({...old,surfaces:custom}),customRestored=await readDesignBundle(await writeDesignBundle({settings:customSettings,fonts:[],files:{}}));assert.deepEqual(customRestored.settings.surfaces,custom);assert.deepEqual(Object.keys(customRestored.files).sort(),['manifest.json','settings.json']);
 for(const pageBackground of [{kind:'solid' as const},{kind:'gradient' as const,colour:'accent.background' as const,strength:24,angle:135},{kind:'pattern' as const,pattern:'grid' as const,colour:'text.primary' as const,strength:8,size:32}]){
  const settings=validateDesignSettings({...old,surfaces:{...policy,pageBackground}}),restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));assert.deepEqual(restored.settings.surfaces!.pageBackground,pageBackground);
  const consumer=renderToStaticMarkup(<DesignSettingsScope settings={restored.settings}><PageBackground><Surface tone="raised">Independent reading content</Surface></PageBackground></DesignSettingsScope>);assert.match(consumer,new RegExp('data-background-kind="'+pageBackground.kind+'"'));
 }
 assert.match(html,/--ds-surface-radius:1.25rem/);assert.match(html,/--ds-shadow-softness:2/);
 for(const surfaces of [undefined,null,{...policy,radius:Infinity}])assert.throws(()=>validateDesignSettings({...old,surfaces}),/design.settings/);
 const withModal={...policy,modal:{...defaultModalPolicy,width:'wide' as const,mobile:'fullscreen' as const,backdropColour:'accent.background' as const,backdropToneSteps:2}},modalSettings=validateDesignSettings({...old,surfaces:withModal}),modalRestored=await readDesignBundle(await writeDesignBundle({settings:modalSettings,fonts:[],files:{}}));assert.deepEqual(modalRestored.settings.surfaces,withModal);
 const consumer=renderToStaticMarkup(<DesignSettingsScope settings={modalRestored.settings}><Dialog open={false} title="Consumer task" onOpenChange={()=>{}}>Portable appearance</Dialog></DesignSettingsScope>);assert.match(consumer,/data-modal-mobile="fullscreen"/);assert.match(consumer,/--ds-modal-width:var\(--ds-layout-container-wide-max/);assert.doesNotMatch(consumer,/modal-surface-demo|A considered beginning/);
});
test('stored ZIP round trips all named values deterministically',async()=>{
 const settings=validateDesignSettings({...fixture(),fields:{...defaultFieldPolicy,radius:'1rem',colours:{focus:{border:'accent.background'},checked:{surface:'accent.background',text:'accent.foreground',border:'border.control'}},elements:{radio:{radioRing:true,sizes:{innerRing:.75,innerRingStroke:.125},colours:{rest:{innerRing:'text.link'}}},checkbox:{sizes:{choice:2,indicator:.5},colours:{rest:{label:'text.link'},checked:{indicator:'accent.foreground'}},indicators:{checkbox:'cross'},motion:{indicator:{effects:['lift','grow'],duration:200,easing:'ease-out',lift:.25,scale:1.1}}}}},actions:{...defaultActionPolicy,restInset:2.5,colours:{rest:{secondary:{inset:'border.control'}},pressed:{primary:{inset:'accent.background'}}}}}),input={settings,fonts:[],files:{}};
 const a=await writeDesignBundle(input),b=await writeDesignBundle(input);assert.deepEqual(a,b);
 const restored=await readDesignBundle(a);assert.deepEqual(restored.settings,settings);assert.deepEqual(restored.fonts,[]);
});
test('composer tone relationships survive named ZIP export without fixed-HEX authoring overrides',async()=>{
 const source={primary:'#EB7E00',secondary:'#D4EAFF',accent:'#002E51',treatments:{light:{'accent.background':{kind:'tone',base:'default',steps:2}},dark:{},desert:{}}} as const;
 const settings=validateDesignSettings({...fixture(),authoring:{calibration:null,colours:source}});
 const restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));
 assert.deepEqual(restored.settings.authoring.colours,source);
 const actual=restored.settings.authoring.colours!;
 assert.equal(resolveComposerPreview(actual.primary,actual.secondary,actual.accent,'light',actual.treatments.light).roles['accent.background'],resolveComposerPreview(source.primary,source.secondary,source.accent,'light',source.treatments.light).roles['accent.background']);
});
test('optional Neutral and all-role tone edits survive ZIP authoring without admitting unknown fields',async()=>{
 const colours={primary:'#EB7E00',secondary:'#D4EAFF',accent:'#002E51',neutral:'#B8A692',treatments:{light:{'status.info.background':{kind:'tone',base:'default',steps:1}},dark:{},desert:{}}} as const;
 const settings=validateDesignSettings({...fixture(),authoring:{calibration:null,colours}}),restored=await readDesignBundle(await writeDesignBundle({settings,fonts:[],files:{}}));
 assert.deepEqual(restored.settings.authoring.colours,colours);
 for(const neutral of [null,undefined,'not-a-colour',123])assert.throws(()=>validateDesignSettings({...fixture(),authoring:{calibration:null,colours:{...colours,neutral}}}));
 assert.throws(()=>validateDesignSettings({...fixture(),authoring:{calibration:null,colours:{...colours,unexpected:true}}}));
});
test('optional fields preserve legacy settings and isolate imported versus local scopes',async()=>{
 const old=fixture();assert.equal(Object.hasOwn(old,'fields'),false);
 const legacy=await readDesignBundle(await writeDesignBundle({settings:old,fonts:[],files:{}}));assert.deepEqual(legacy.settings,old);
 for(const fields of [undefined,null,{...defaultFieldPolicy,focusWidth:0}])assert.throws(()=>validateDesignSettings({...old,fields}),/design.settings/);
 const current=validateDesignSettings({...old,fields:{...defaultFieldPolicy,radius:'1rem',layout:{span:12,gap:'controlGap'}}});
 const html=renderToStaticMarkup(<DesignSettingsScope settings={current}><FieldsScope><FieldsScope/></FieldsScope></DesignSettingsScope>);
 assert.match(html,/--ds-field-radius:1rem/);assert.match(html,/--ds-field-radius:0.375rem/);
 const local=renderToStaticMarkup(<DesignSettingsScope settings={current}><FieldsScope settings="local"/></DesignSettingsScope>);assert.doesNotMatch(local,/--ds-field-radius:1rem/);
});
test('archive admission rejects corruption, unknown files, paths and compressed variants',async()=>{
 const bytes=await writeDesignBundle({settings:fixture(),fonts:[],files:{}}),files=unzipSync(bytes);
 const repack=(f:Record<string,Uint8Array>,level:0|6=0)=>zipSync(f,{level});
 await assert.rejects(()=>readDesignBundle(bytes.subarray(0,bytes.length-1)),/design.bundle/);
 await assert.rejects(()=>readDesignBundle(new Uint8Array(bundleLimits.archive+1)),/design.bundle/);
 await assert.rejects(()=>readDesignBundle(repack({...files,'../escape.txt':strToU8('no')})),/design.bundle/);
 await assert.rejects(()=>readDesignBundle(repack({...files,'script.js':strToU8('no')})),/design.bundle/);
 await assert.rejects(()=>readDesignBundle(repack({...files,'settings.json':strToU8(strFromU8(files['settings.json']!).replace('Harbour','Changed'))})),/design.bundle/);
 await assert.rejects(()=>readDesignBundle(repack(files,6)),/design.bundle/);
 const manifest=JSON.parse(strFromU8(files['manifest.json']!));manifest.schema='future';
 await assert.rejects(()=>readDesignBundle(repack({...files,'manifest.json':strToU8(JSON.stringify(manifest))})),/design.bundle/);
});
test('missing custom font faces cannot silently become fallback fonts',async()=>{
 const s=fixture(),tokens={...s.tokens,'--ds-typography-banner-font-family':'"Missing Face", sans-serif'};
 await assert.rejects(()=>writeDesignBundle({settings:validateDesignSettings({...s,tokens}),fonts:[],files:{}}),/design.bundle/);
});
test('runtime settings retain host registry identity, isolate scopes and allow nested action overrides',()=>{
 const settings=fixture(),registry={schema:'kanbien.runtime-design-registry/v1' as const,productId:'kanbien-platform',defaultDesign:'kanbien-default',designs:[{id:'kanbien-default',label:'Default'}]};
 const html=renderToStaticMarkup(<DesignSettingsScope settings={{...settings,actions:{...defaultActionPolicy,radius:'1.25rem'}}}><DesignProvider registry={registry}><ActionsScope><ActionsScope policy={{...defaultActionPolicy,radius:'2rem'}}/></ActionsScope></DesignProvider><DesignSettingsScope settings={null}><DesignProvider registry={registry}/></DesignSettingsScope></DesignSettingsScope>);
 assert.match(html,/data-ds-product="kanbien-platform"/);assert.doesNotMatch(html,/data-ds-product="design-system-catalogue"/);
 assert.match(html,/--ds-action-radius:1.25rem/);assert.match(html,/--ds-action-radius:2rem/);
 assert.equal((html.match(/--ds-typography-banner-font-family:/g)??[]).length,1);
});
