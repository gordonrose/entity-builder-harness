import test from 'node:test';
import {defaultTooltipPolicy,validateTooltipPolicy,tooltipCapability,chooseTooltipPlacement,positionTooltip} from '@kanbien/design-system-contracts';
import {Tooltip} from '../07.components/Tooltip/Tooltip.js';
import {createTooltipSession} from '../07.components/Tooltip/session.js';
test('tooltip interaction validates shared timing and coordinates a document browsing session',()=>{
 assert.deepEqual(validateTooltipPolicy(defaultTooltipPolicy),{openDelay:1500,resetDelay:1500,closeDelay:150});
 assert.deepEqual(Object.keys(tooltipCapability.settings).sort(),Object.keys(defaultTooltipPolicy).sort());
 for(const bad of [null,{}, {...defaultTooltipPolicy,openDelay:'1500'}, {...defaultTooltipPolicy,resetDelay:-1},{...defaultTooltipPolicy,closeDelay:151},{...defaultTooltipPolicy,openDelay:NaN},{...defaultTooltipPolicy,extra:'PRIVATE_CANARY'}])assert.throws(()=>validateTooltipPolicy(bad),error=>error instanceof Error&&error.message==='surfaces.policy'&&!error.message.includes('PRIVATE_CANARY'));
 let time=0,closed=0;const session=createTooltipSession(()=>time),first={},second={};
 assert.equal(session.delay(1500),1500);session.activate(first,()=>{closed++;session.release(first,1500);});assert.equal(session.delay(1500),0);
 session.activate(second,()=>{});assert.equal(closed,1);assert.equal(session.delay(1500),0);session.release(second,1500);
 time=1499;assert.equal(session.delay(1500),0);time=1500;assert.equal(session.delay(1500),1500);
 assert.equal(createTooltipSession(()=>time).delay(1500),1500);
 assert.match(renderToStaticMarkup(<Tooltip description="Explains a property">Name</Tooltip>),/tabindex="0"/);
 assert.throws(()=>renderToStaticMarkup(<Tooltip description=" ">Name</Tooltip>),/surfaces.policy/);
});
test('tooltip placement fits viewport edges and keeps the arrow aimed at its trigger',()=>{
 const viewport={left:8,top:8,right:792,bottom:592};
 for(const anchor of [{left:10,right:50,top:10,bottom:30},{left:750,right:790,top:560,bottom:590},{left:350,right:400,top:250,bottom:280}]){
  const natural={width:240,height:140},placement=chooseTooltipPlacement(anchor,viewport,natural,8);
  const bubble={width:Math.min(natural.width,placement.width),height:Math.min(natural.height,placement.height)};
  const p=positionTooltip(anchor,viewport,bubble,placement.side,8);
  assert.ok(p.x>=viewport.left&&p.y>=viewport.top);assert.ok(p.x+bubble.width<=viewport.right&&p.y+bubble.height<=viewport.bottom);
  assert.ok(p.arrowX>=0&&p.arrowX<=bubble.width);assert.ok(p.arrowY>=0&&p.arrowY<=bubble.height);
 }
 const constrained=chooseTooltipPlacement({left:100,right:120,top:20,bottom:40},{left:0,right:200,top:0,bottom:100},{width:500,height:500},8);
 assert.ok(constrained.width<=200&&constrained.height<=100);
});
import {TooltipSurface,defaultTooltipSurfacePolicy,validateTooltipSurfacePolicy,tooltipSurfaceCapability,tooltipSurfaceVariables,tooltipArrowSides,spacingValueCSS} from '../index.js';
test('tooltip surface validates governed settings and preserves older documents',()=>{
 const tooltip={...defaultTooltipSurfacePolicy,maxWidth:18,maxHeight:8,paddingInline:3 as const,border:'all' as const};
 const policy=validateSurfaces({...defaultSurfacesPolicy,tooltip,scrollbars:{...defaultScrollbars,tooltip:{...defaultScrollbars.tooltip,thumb:'text.primary' as const}}});
 assert.deepEqual(policy.tooltip,tooltip);assert.notEqual(policy.tooltip,tooltip);assert.ok(Object.isFrozen(policy.tooltip));
 assert.deepEqual(Object.keys(tooltipSurfaceCapability.settings).sort(),Object.keys(defaultTooltipSurfacePolicy).sort());
 assert.deepEqual(validateTooltipSurfacePolicy(tooltipSurfaceCapability.defaults),defaultTooltipSurfacePolicy);
 const legacy={...defaultSurfacesPolicy,scrollbars:{major:defaultScrollbars.major,minor:defaultScrollbars.minor}};
 assert.deepEqual(validateSurfaces(legacy),legacy);assert.equal(Object.hasOwn(validateSurfaces(legacy),'tooltip'),false);
 assert.equal(Object.hasOwn(validateSurfaces(legacy).scrollbars!,'tooltip'),false);
 assert.equal(surfacesVariables(legacy)['--ds-scrollbar-tooltip-width'],'thin');
 const invalid=[null,undefined,{}, {...tooltip,maxWidth:7},{...tooltip,maxWidth:49},{...tooltip,maxWidth:NaN},{...tooltip,maxWidth:8.5},{...tooltip,maxHeight:3},{...tooltip,maxHeight:41},{...tooltip,maxHeight:Infinity},{...tooltip,colour:'PRIVATE_CANARY'},{...tooltip,textColour:'#ffffff'},{...tooltip,typography:'missing'},{...tooltip,paddingInline:10},{...tooltip,arrowSize:-1},{...tooltip,viewportInset:null},{...tooltip,radius:2},{...tooltip,border:'bottom'},{...tooltip,shadow:'new'},{...tooltip,scrollbar:'none'},{...tooltip,extra:true}];
 for(const value of invalid)assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,tooltip:value}),error=>error instanceof Error&&error.message==='surfaces.policy'&&!error.message.includes('PRIVATE_CANARY'));
 for(const value of [null,undefined,{...defaultScrollbars.tooltip,width:'none'}])assert.throws(()=>validateSurfaces({...legacy,scrollbars:{...legacy.scrollbars,tooltip:value}}),/surfaces.policy/);
});
test('tooltip surface consumes its selected policy and leaves the arrow outside overflow',()=>{
 const tooltip={...defaultTooltipSurfacePolicy,maxWidth:18,maxHeight:8,typography:'caption' as const,paddingInline:3 as const,border:'all' as const,radius:'square' as const,scrollbar:'tooltip' as const};
 const surfaces={...defaultSurfacesPolicy,tooltip,border:{...defaultSurfacesPolicy.border,width:3}};
 const html=renderToStaticMarkup(<SurfacesScope policy={surfaces}><TooltipSurface scrollLabel="Additional information">A description</TooltipSurface></SurfacesScope>);
 assert.match(html,/data-ds-surface="tooltip"/);assert.match(html,/--ds-tooltip-maximum-width:min\(100%, 18rem/);assert.match(html,/--ds-tooltip-maximum-height:max\(0px, min\(8rem/);
 assert.ok(html.includes('--ds-tooltip-padding-inline:'+spacingValueCSS(3)));assert.match(html,/--ds-tooltip-border-width:var\(--ds-surface-border-width\)/);assert.match(html,/--ds-surface-border-width:3px/);
 assert.ok(html.includes('--ds-tooltip-content-margin:'+spacingValueCSS(0)));
 assert.match(html,/ds-type--caption ds-scrollbar--tooltip/);assert.match(html,/aria-label="Additional information" tabindex="0"/);assert.match(html,/A description<\/div><svg/);assert.doesNotMatch(html,/role="tooltip"|popover=/);
 for(const side of tooltipArrowSides)assert.ok(tooltipSurfaceVariables(tooltip,side)['--ds-tooltip-arrow-transform']);
 assert.throws(()=>renderToStaticMarkup(<TooltipSurface {...{style:{}} as any}>Bad</TooltipSurface>),/surfaces.policy/);
 assert.throws(()=>tooltipSurfaceVariables(tooltip,'invalid' as any),/surfaces.policy/);
 assert.match(renderToStaticMarkup(<ScrollArea label="Tooltip content" variant="tooltip">Text</ScrollArea>),/ds-scrollbar--tooltip/);
});
test('tooltip surface protects requested text in each theme without rewriting the request',()=>{
 const tooltip={...defaultTooltipSurfacePolicy,colour:'accent.background' as const,textColour:'accent.background' as const};
 for(const theme of ['light','dark','desert'] as const){
  const roles=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme).roles;
  const html=renderToStaticMarkup(<ColourContext.Provider value={roles}><SurfacesScope policy={{...defaultSurfacesPolicy,tooltip}}><TooltipSurface>Readable supporting text</TooltipSurface></SurfacesScope></ColourContext.Provider>);
  const ink=html.match(/--ds-surface-ink:(#[\da-f]{6})/i)![1]!;
  assert.ok(contrastRatio(ink,roles['accent.background'])>=4.5);
  assert.equal(validateSurfaces({...defaultSurfacesPolicy,tooltip}).tooltip!.textColour,'accent.background');
 }
});
import {PanelHeader,defaultPanelHeaderPolicy,defaultSidePanelPolicy,defaultSideMenuPanelPolicy} from '../index.js';
import {PanelHeaderFrame} from '../06.patterns/PanelHeader/PanelHeader.js';
test('shared panel header settings round-trip and reject unknown or malformed values',()=>{
 const raw={...defaultSurfacesPolicy,panelHeader:{...defaultPanelHeaderPolicy,height:9 as const},panel:{...defaultSidePanelPolicy,showHeader:false},sideMenuPanel:{...defaultSideMenuPanelPolicy,showHeader:false},modal:{...defaultModalPolicy,showHeader:false}},p=validateSurfaces(raw);
 assert.deepEqual(p,raw);assert.ok(Object.isFrozen(p.panelHeader));assert.notEqual(p.panelHeader,raw.panelHeader);
 assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'panelHeader'),false);
 for(const panelHeader of [null,undefined,{}, {...defaultPanelHeaderPolicy,colour:'PRIVATE_CANARY'},{...defaultPanelHeaderPolicy,textColour:'#FFFFFF'},{...defaultPanelHeaderPolicy,height:10},{...defaultPanelHeaderPolicy,height:'viewport'},{...defaultPanelHeaderPolicy,typography:'unknown'},{...defaultPanelHeaderPolicy,extra:true},{...defaultPanelHeaderPolicy,border:'unknown'},{...defaultPanelHeaderPolicy,border:null},{...defaultPanelHeaderPolicy,border:undefined}])assert.throws(()=>validateSurfaces({...raw,panelHeader}));
 for(const part of ['panel','sideMenuPanel','modal'] as const)for(const showHeader of [undefined,null,'false',0])assert.throws(()=>validateSurfaces({...raw,[part]:{...raw[part],showHeader}}));
});
test('header consumes shared height and typography without removing dismissal',()=>{
 const policy={...defaultSurfacesPolicy,panelHeader:{...defaultPanelHeaderPolicy,height:9 as const,typography:'heading-4' as const}};
 const html=renderToStaticMarkup(<SurfacesScope policy={policy}><PanelHeader title="Details" onClose={()=>{}}/></SurfacesScope>);
 assert.match(html,/--ds-panel-header-minimum:var\(--ds-space-9/);assert.match(html,/data-typography-role="heading-4"/);assert.match(html,/aria-label="Close details"/);
 const hidden=renderToStaticMarkup(<SurfacesScope policy={policy}><PanelHeaderFrame title="Details" id="details-title" visible={false} onClose={()=>{}}/></SurfacesScope>);
 assert.doesNotMatch(hidden,/<header|<button/);assert.match(hidden,/id="details-title"/);assert.match(hidden,/ds-panel-header-title--hidden/);
});
test('remaining surface spacing accepts governed roles and preserves legacy numeric recipes',()=>{
 const raw={...defaultSurfacesPolicy,menu:{padding:'surfaceInset' as const,gap:'controlGap' as const},panel:{width:'third' as const,side:'end' as const,mode:'docked' as const,padding:'surfaceInset' as const,gap:'contentGap' as const,tone:'raised' as const},modal:{...defaultModalPolicy,padding:'surfaceInset' as const,gap:'controlGap' as const},resizeBar:{...defaultResizeBarPolicy,gap:'captionGap' as const},divider:{...defaultSurfacesPolicy.divider,spacing:{surface:{before:'sectionGap' as const,after:'contentGap' as const},container:{before:4 as const,after:4 as const},menu:{before:2 as const,after:2 as const}}}};
 const p=validateSurfaces(raw),v=surfacesVariables(p);assert.deepEqual(p,raw);assert.deepEqual(validateSurfaces(p),p);
 assert.match(v['--ds-menu-padding']!,/--ds-spacing-surface-inset/);assert.match(v['--ds-menu-gap']!,/--ds-spacing-control-gap/);
 assert.match(v['--ds-modal-padding']!,/--ds-spacing-surface-inset/);assert.match(v['--ds-modal-gap']!,/--ds-spacing-control-gap/);
 assert.match(v['--ds-resize-gap']!,/--ds-spacing-caption-gap/);assert.match(v['--ds-divider-surface-space-before']!,/--ds-spacing-section-gap/);
 const {menu,...old}=defaultSurfacesPolicy;void menu;
 const legacy=validateSurfaces({...old,card:{...old.card,padding:5,gap:4},panel:{...raw.panel,padding:5,gap:4},modal:{...raw.modal,padding:5,gap:4}});
 assert.equal(legacy.card.padding,5);assert.equal(legacy.panel!.padding,5);assert.equal(legacy.modal!.gap,4);assert.equal(Object.hasOwn(legacy,'menu'),false);
 assert.equal(surfacesVariables(legacy)['--ds-menu-padding'],'var(--ds-space-3,0.75rem)');assert.equal(surfacesVariables(legacy)['--ds-menu-gap'],'var(--ds-space-2,0.5rem)');
 for(const value of ['PRIVATE_CANARY',undefined,null,10])for(const key of ['menu','panel','modal'] as const)assert.throws(()=>validateSurfaces({...raw,[key]:{...raw[key],padding:value}}),/^LayoutInputError: surfaces.policy$/);
 assert.throws(()=>validateSurfaces({...raw,modal:{...raw.modal,gutter:'surfaceInset'}}),/^LayoutInputError: surfaces.policy$/);
});
test('card spacing binds roles without rewriting explicit numeric recipes',()=>{
 const p=validateSurfaces({...defaultSurfacesPolicy,card:{...defaultSurfacesPolicy.card,padding:'surfaceInset',gap:'contentGap'}});
 assert.equal(p.card.padding,'surfaceInset');assert.equal(p.card.gap,'contentGap');
 assert.equal(surfacesVariables(p)['--ds-card-padding'],'var(--ds-spacing-surface-inset,var(--ds-space-5,1.5rem))');
 assert.equal(surfacesVariables({...defaultSurfacesPolicy,card:{...defaultSurfacesPolicy.card,padding:5}})['--ds-card-padding'],'var(--ds-space-5,1.5rem)');
 for(const padding of ['PRIVATE_CANARY',undefined,null,10])assert.throws(()=>validateSurfaces({...p,card:{...p.card,padding}}),/^LayoutInputError: surfaces.policy$/);
});
import {Dialog} from '../07.components/Dialog/Dialog.js';
import {defaultModalPolicy,modalWidths,modalPresentationStyles} from '../contracts.js';
test('modal construction encodes instance identity and preserves backdrop/fullscreen requirements',()=>{
 const styles=modalPresentationStyles('R:1</style>',defaultModalPolicy);
 assert.ok(Object.isFrozen(styles));assert.match(styles.instance,/^[a-z0-9_-]+$/i);
 assert.ok(!styles.rules.includes('</style>'));assert.ok(styles.rules.includes('data-modal-instance="'+styles.instance+'"'));
 assert.ok(styles.rules.includes('background:#0000007a;'));
 assert.ok(styles.rules.includes('@media(max-width:40rem)'));
 assert.ok(styles.rules.includes('inline-size:100dvw;max-inline-size:100dvw;block-size:100dvh;max-block-size:100dvh;border-radius:0;margin:0;'));
 assert.ok(modalPresentationStyles('one',{...defaultModalPolicy,backdropOpacity:0}).rules.includes('background:#00000000;'));
});
import assert from 'node:assert/strict';
import {renderToStaticMarkup} from 'react-dom/server';
import {readFileSync} from 'node:fs';
import {ColourScope} from '../04.providers/ColourScope.js';
import {resolveRuntimeColours,resolveComposerPreview,contrastRatio,type ColourRole,type HexColour} from '../colour/index.js';
import {resolveScrollbarColours,resolveSurfaceColours,resolveResizeColours,resolveCursorColours,surfaceColourVariables} from '../contracts.js';
import {ColourContext} from '../04.providers/colourContext.js';
import {DropdownSurface} from '../05.primitives/Surface/DropdownSurface.js';
test('dropdown surface consolidates shared appearance and slots without owning interaction semantics',()=>{
 const policy={...defaultSurfacesPolicy,border:{...defaultSurfacesPolicy.border,width:3,style:'dashed' as const},menu:{padding:2 as const,gap:1 as const}};
 const html=renderToStaticMarkup(<SurfacesScope policy={policy}><DropdownSurface header={<span>Search header</span>} footer={<button>Done</button>} colour="surface.section" toneSteps={-1}><span>Body content</span></DropdownSurface></SurfacesScope>);
 assert.match(html,/data-ds-surface="dropdown"/);assert.match(html,/data-dropdown-scroll="body"/);assert.match(html,/--ds-surface-border-width:3px/);assert.match(html,/--ds-surface-border-style:dashed/);assert.match(html,/ds-dropdown-surface__header/);assert.match(html,/ds-dropdown-surface__body ds-scrollbar--minor/);assert.match(html,/ds-dropdown-surface__footer/);assert.doesNotMatch(html,/role="menu"|role="dialog"|popover=/);
 const plain=renderToStaticMarkup(<DropdownSurface role="listbox" popover="auto"><span>Unwrapped list</span></DropdownSurface>);assert.match(plain,/data-dropdown-scroll="surface"/);assert.doesNotMatch(plain,/ds-dropdown-surface__body/);
 for(const theme of ['light','dark','desert'] as const){const roles=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme).roles;
  const rendered=renderToStaticMarkup(<ColourContext.Provider value={roles}><SurfacesScope policy={{...policy,border:{...policy.border,colour:'surface.raised'}}}><DropdownSurface>Reading content</DropdownSurface></SurfacesScope></ColourContext.Provider>);
  const border=rendered.match(/--ds-dropdown-border:(#[\da-f]{6})/i)![1]!;assert.ok(contrastRatio(border,roles['surface.raised'])>=3);
 }
 for(const props of [{style:{}},{colour:'#FFFFFF'},{toneSteps:26},{headerColour:'missing'},{headerToneSteps:.5},{scroll:'hidden'},{shadow:'unknown'},{scroll:'surface',header:<span>Hidden header</span>}])assert.throws(()=>renderToStaticMarkup(<DropdownSurface {...props as any}>Body</DropdownSurface>));
});
import {cursorStyles,cursorArtwork,defaultCursorAppearance,type CursorRole} from '../index.js';
import {defaultSurfacesPolicy,validateSurfaces,surfacesVariables,Surface,Divider,PageBackground,pageBackgroundDefaults,backgroundPatterns,ResizeBar,ScrollArea,defaultResizeBarPolicy,defaultScrollbars,SurfacesScope,LayoutPrimitivesScope,defaultLayoutPrimitivesPolicy,LayoutInputError,surfaceTones,surfaceToneRoles} from '../index.js';
test('all solid surface tones protect text links and focus after themes and offsets',()=>{
 const palette=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light').roles;
 for(const value of [null,{colour:'PRIVATE_CANARY'},{colour:undefined},{toneSteps:undefined},{toneSteps:1.5},{toneSteps:26},{toneSteps:NaN}])assert.throws(()=>resolveSurfaceColours(value as any,surfaceToneRoles.raised,palette),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
 for(const theme of ['light','dark','desert'] as const){
  const roles=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme).roles;
  for(const tone of surfaceTones)for(const colour of ['text.primary','surface.raised','accent.background'] as const)for(const toneSteps of [-25,-4,0,4,25]){
   const policy={tone,colour,toneSteps},before=JSON.stringify(policy),resolved=resolveSurfaceColours(policy,surfaceToneRoles[tone],roles);
   assert.ok(Object.isFrozen(resolved));assert.equal(JSON.stringify(policy),before);
   for(const key of ['ink','link','focus'] as const){const result=resolved[key];assert.ok(result.meetsContrast);assert.ok(result.ratio>=result.minimum);assert.equal(result.ratio,contrastRatio(result.effective.hex,resolved.paint.hex));}
   const variables=surfaceColourVariables(policy,surfaceToneRoles[tone],roles);
   for(const [key,name] of [['ink','ink'],['link','link'],['focus','focus']] as const){const value=variables[key],source=value.startsWith('var(')?roles[key==='ink'?surfaceToneRoles[tone][1]:key==='link'?'text.link':'focus.ring']:value;assert.equal(source,resolved[name].effective.hex);}
  }
 }
});
test('resize normal hover and focus protect the fixed track without changing requests',()=>{
 for(const theme of ['light','dark','desert'] as const){
  const roles=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme).roles;
  for(const track of ['surface.raised','text.primary','accent.background'] as const)for(const colourSteps of [-25,0,25]){
   const raw={...defaultResizeBarPolicy,colour:track,hoverColour:track,track,colourSteps,hoverColourSteps:colourSteps},before=JSON.stringify(raw),resolved=resolveResizeColours(raw,roles);
   assert.equal(JSON.stringify(raw),before);assert.equal(resolved.track!.hex,roles[track]);
   for(const key of ['line','hover','focus'] as const){assert.ok(resolved[key].ratio>=3);assert.equal(resolved[key].ratio,contrastRatio(resolved[key].effective.hex,resolved.track!.hex));}
  }
 }
});
test('nested solid surfaces supply actual paint for resize and scrolling focus',()=>{
 const roles=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light').roles;
 const policy=validateSurfaces({...defaultSurfacesPolicy,card:{...defaultSurfacesPolicy.card,colour:'text.primary'},resizeBar:{...defaultResizeBarPolicy,colour:'text.primary',hoverColour:'text.primary'}});
 const surface=resolveSurfaceColours(policy.card,surfaceToneRoles.raised,roles),resize=resolveResizeColours(policy.resizeBar!,roles,[surface.paint.hex]);
 const html=renderToStaticMarkup(<ColourContext.Provider value={roles}><SurfacesScope policy={policy}><Surface><ResizeBar value={45} label="Details" controls="details" onValueChange={()=>{}}/><ScrollArea label="Details">Words</ScrollArea></Surface></SurfacesScope></ColourContext.Provider>);
 assert.match(html,new RegExp('--ds-resize-colour:'+resize.line.effective.hex));assert.match(html,new RegExp('--ds-resize-hover-colour:'+resize.hover.effective.hex));assert.match(html,new RegExp('--ds-surface-focus:'+surface.focus.effective.hex));
 const decorated=renderToStaticMarkup(<ColourContext.Provider value={roles}><SurfacesScope policy={{...policy,pageBackground:pageBackgroundDefaults.gradient}}><PageBackground><ResizeBar value={45} label="Details" controls="details" onValueChange={()=>{}}/></PageBackground></SurfacesScope></ColourContext.Provider>);
 assert.match(decorated,/data-contrast-background="decorated-needs-review"/);assert.match(decorated,/data-contrast-background="unresolved-needs-review"/);
});
test('cursor inner contrast follows fill while decorative and outline recipes remain explicit',()=>{
 const roles=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','dark').roles;
 const a={...defaultCursorAppearance,fill:'surface.raised' as const,border:'surface.raised' as const},before=JSON.stringify(a),resolved=resolveCursorColours(a,roles);
 assert.equal(JSON.stringify(a),before);assert.ok(resolved.border!.ratio>=3);
 const svg=decodeURIComponent(cursorArtwork('pointer',a,roles)!.url);assert.ok(svg.includes(resolved.border!.effective.hex));assert.ok(svg.includes('#FFFFFF'));assert.ok(svg.includes('#000000'));
 assert.equal(resolveCursorColours({...a,style:'outline'},roles).border,null);assert.equal(resolveCursorColours({...a,borderWidth:0},roles).border,null);
 const policy={...defaultSurfacesPolicy,border:{...defaultSurfacesPolicy.border,colour:'surface.raised' as const},divider:{...defaultSurfacesPolicy.divider,colour:'surface.raised' as const}};
 const variables=surfacesVariables(policy,roles);assert.equal(variables['--ds-surface-border-colour'],'var(--ds-colour-surface-raised)');assert.equal(variables['--ds-divider-colour'],'var(--ds-colour-surface-raised)');
});
test('modal appearance is closed detached optional and uses existing layout and palette roles',()=>{
 assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'modal'),false);
 for(const width of modalWidths)for(const height of ['content','viewport'] as const)for(const mobile of ['inset','fullscreen'] as const)for(const tone of surfaceTones){const raw={...defaultSurfacesPolicy,modal:{...defaultModalPolicy,width,height,mobile,tone}},p=validateSurfaces(raw);assert.deepEqual(p.modal,raw.modal);assert.ok(Object.isFrozen(p.modal));assert.deepEqual(validateSurfaces(p),p);assert.match(surfacesVariables(p)['--ds-modal-width']!,new RegExp('container-'+width+'-max'));}
 const raw={...defaultSurfacesPolicy,modal:{...defaultModalPolicy,padding:3 as const,backdropColour:'accent.background' as const}},p=validateSurfaces(raw);raw.modal.padding=6 as any;assert.equal(p.modal!.padding,3);assert.equal(p.modal!.backdropColour,'accent.background');assert.match(surfacesVariables(p)['--ds-modal-padding']!,/--ds-space-3/);
 for(const modal of [undefined,null,{},[],{...defaultModalPolicy,width:'PRIVATE_CANARY'},{...defaultModalPolicy,height:'fixed'},{...defaultModalPolicy,mobile:'nonmodal'},{...defaultModalPolicy,padding:-1},{...defaultModalPolicy,padding:10},{...defaultModalPolicy,gap:1.5},{...defaultModalPolicy,gutter:0},{...defaultModalPolicy,gutter:10},{...defaultModalPolicy,backdropOpacity:-1},{...defaultModalPolicy,backdropOpacity:81},{...defaultModalPolicy,backdropOpacity:NaN},{...defaultModalPolicy,backdropOpacity:Infinity},{...defaultModalPolicy,backdropColour:undefined},{...defaultModalPolicy,backdropColour:'#ffffff'},{...defaultModalPolicy,dividers:'true'},{...defaultModalPolicy,tone:'white'},{...defaultModalPolicy,shadow:'custom'},{...defaultModalPolicy,dismissOnBackdrop:true}])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,modal}),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
 for(const backdropOpacity of [0,80])assert.equal(validateSurfaces({...defaultSurfacesPolicy,modal:{...defaultModalPolicy,backdropOpacity}}).modal!.backdropOpacity,backdropOpacity);
});
test('all surface colour offsets are closed optional integers and preserve role bindings',()=>{
  const cases:[string[],unknown][]=[
   [['border'],defaultSurfacesPolicy.border],[['divider'],defaultSurfacesPolicy.divider],[['divider','strong'],defaultSurfacesPolicy.divider.strong],
   [['card'],defaultSurfacesPolicy.card],[['panel'],{width:'third',side:'end',mode:'docked',padding:5,gap:4,tone:'raised'}],[['modal'],defaultModalPolicy],
   [['resizeBar'],defaultResizeBarPolicy],[['scrollbars','major'],defaultScrollbars.major],[['scrollbars','minor'],defaultScrollbars.minor],
   [['scrollbars','major','appearance'],{thickness:16,radius:8,inset:3,hover:'text.primary'}],[['cursorAppearance','pointer'],defaultCursorAppearance],
   [['pageBackground'],pageBackgroundDefaults.gradient],
  ];
  const keys=(path:string[])=>path[0]==='cursorAppearance'?['fillSteps','borderSteps']:path[0]==='card'||path[0]==='panel'||path[0]==='modal'?['toneSteps']:path[0]==='resizeBar'?['colourSteps','hoverColourSteps','trackSteps']:path[0]==='scrollbars'?(path.length===3?['hoverSteps']:['thumbSteps','trackSteps']):path[0]==='pageBackground'?['colourSteps','baseSteps']:['colourSteps'];
  for(const [path,base] of cases)for(const key of keys(path)){
   const make=(steps:unknown)=>{const raw:any=structuredClone(defaultSurfacesPolicy);let target=raw;for(const name of path.slice(0,-1)){if(!target[name])target[name]=name==='scrollbars'?structuredClone(defaultScrollbars):{};target=target[name];}target[path.at(-1)!]={...base as object,[key]:steps};return raw;};
   for(const steps of [-25,-1,0,1,25]){const raw=make(steps),p=validateSurfaces(raw);assert.deepEqual(p,raw);assert.deepEqual(validateSurfaces(p),p);}
   for(const steps of [undefined,null,-26,26,.1,NaN,Infinity,'1'])assert.throws(()=>validateSurfaces(make(steps)),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
  }
  for(const key of ['card','panel','modal'] as const){const base=cases.find(([path])=>path[0]===key)![1] as object;for(const colour of [undefined,'#123456','not-a-role'])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,[key]:{...base,colour}}),/surfaces.policy/);}
 });
 test('runtime surface paint uses the same tone operation, adapts ink and preserves explicit instance tones',async()=>{
  const {adjustColourTone,colourRoles,contrastRatio}=await import('../colour/index.js');const {ColourContext}=await import('../04.providers/colourContext.js');const {surfaceColourVariables}=await import('../contracts.js');
  for(const hex of ['#208468','#17283A','#E9D6AF'] as HexColour[]){
   const roles=Object.fromEntries(colourRoles.map(role=>[role,role==='text.primary'?'#111111':hex])) as Record<ColourRole,HexColour>,expected=adjustColourTone(hex,-2).hex;
   const policy={...defaultSurfacesPolicy,border:{...defaultSurfacesPolicy.border,colourSteps:-2},divider:{...defaultSurfacesPolicy.divider,colourSteps:-2},card:{...defaultSurfacesPolicy.card,colour:'accent.background' as const,toneSteps:-2},modal:{...defaultModalPolicy,colour:'accent.background' as const,toneSteps:-2},resizeBar:{...defaultResizeBarPolicy,colourSteps:-2,hoverColourSteps:-2,track:'surface.page' as const,trackSteps:-2},scrollbars:{...defaultScrollbars,major:{...defaultScrollbars.major,thumb:'accent.background' as const,thumbSteps:-2,trackSteps:-2,appearance:{thickness:16,inset:3,radius:8,hover:'accent.background' as const,hoverSteps:-2}}},pageBackground:{kind:'gradient' as const,colour:'accent.background' as const,colourSteps:-2,baseColour:'surface.section' as const,baseSteps:-2,strength:16,angle:135}};
   const vars=surfacesVariables(policy,roles);for(const name of ['--ds-surface-border-colour','--ds-divider-colour','--ds-modal-paint','--ds-resize-track','--ds-scrollbar-major-track','--ds-page-paint'])assert.equal(vars[name],expected,name);
   const resize=resolveResizeColours(policy.resizeBar,roles);assert.equal(vars['--ds-resize-colour'],resize.line.effective.hex);assert.equal(vars['--ds-resize-hover-colour'],resize.hover.effective.hex);assert.ok(resize.line.ratio>=3);assert.ok(resize.hover.ratio>=3);
   const scroll=resolveScrollbarColours(policy.scrollbars.major,roles);assert.equal(vars['--ds-scrollbar-major-thumb'],scroll.thumb.effective.hex);assert.equal(vars['--ds-scrollbar-major-hover'],scroll.hover.effective.hex);assert.ok(contrastRatio(scroll.thumb.effective.hex,expected)>=3);
   assert.equal(vars['--ds-scrollbar-major-colours'],scroll.thumb.effective.hex+' '+expected);assert.match(vars['--ds-page-background-image']!,new RegExp(expected));
   const paint=surfaceColourVariables(policy.card,surfaceToneRoles.raised,roles),ink=paint.ink.startsWith('var(')?roles['text.primary']:paint.ink;assert.ok(contrastRatio(expected,ink)>=4.5);
   const html=renderToStaticMarkup(<ColourContext.Provider value={roles}><SurfacesScope policy={policy}><Surface>Following card</Surface><Surface tone="section">Explicit instance</Surface></SurfacesScope></ColourContext.Provider>);assert.ok(html.includes('--ds-surface-paint:'+expected));assert.match(html,/--ds-surface-paint:var\(--ds-colour-surface-section\)/);
  }
 });
test('Dialog renders closed native semantics and safe isolated backdrop rules without caller styles',()=>{
 const html=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,modal:defaultModalPolicy}}><Dialog open={false} title="A task" description="One short purpose" onOpenChange={()=>{}} footer={<button>Done</button>}>Body</Dialog></SurfacesScope>);
 assert.match(html,/<dialog[^>]*aria-modal="true"/);assert.doesNotMatch(html,/<dialog[^>]*\sopen(?:=|\s|>)/);assert.match(html,/aria-labelledby=/);assert.match(html,/aria-describedby=/);assert.match(html,/ds-panel-header/);assert.match(html,/ds-dialog-footer/);assert.match(html,/container-divider/);assert.match(html,/::backdrop\{background:#0000007a;/);assert.doesNotMatch(html,/<dialog[^>]*\stabindex=|z-index|opacity:0\.48/);assert.match(html,/role="region" aria-label="A task" tabindex="0"/);
 const plain=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,modal:{...defaultModalPolicy,dividers:false}}}><Dialog open={false} title="A task" onOpenChange={()=>{}} footer={false}>Body</Dialog></SurfacesScope>);assert.doesNotMatch(plain,/ds-dialog-footer|aria-describedby|container-divider/);
 for(const props of [{title:''},{title:'x'.repeat(121)},{description:''},{description:'x'.repeat(501)},{description:null},{open:'true'},{onOpenChange:null},{style:{color:'red'}},{dismissOnBackdrop:true},{nonce:''},{nonce:'x'.repeat(257)},{id:''}])assert.throws(()=>renderToStaticMarkup(<Dialog open={false} title="Task" onOpenChange={()=>{}} {...props as any}>Body</Dialog>),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
});
test('both scrollbar treatments resolve after theme and offsets without rewriting saved requests',()=>{
 for(const kind of ['major','minor'] as const)for(const theme of ['light','dark','desert'] as const){
  const roles=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51',theme).roles;
  const raw={...defaultSurfacesPolicy,scrollbars:{...defaultScrollbars,[kind]:{...defaultScrollbars[kind],thumb:'surface.raised' as const,thumbSteps:-4,track:'surface.raised' as const,trackSteps:1,appearance:{thickness:16,radius:8,inset:3,hover:'surface.raised' as const,hoverSteps:-5}}}};
  const before=JSON.stringify(raw),policy=validateSurfaces(raw),recipe=policy.scrollbars![kind],resolved=resolveScrollbarColours(recipe,roles),vars=surfacesVariables(policy,roles);
  assert.equal(JSON.stringify(raw),before);assert.equal(recipe.thumbSteps,-4);assert.equal(recipe.appearance!.hoverSteps,-5);
  for(const part of ['thumb','hover'] as const){assert.ok(resolved[part].ratio>=3);assert.equal(vars[`--ds-scrollbar-${kind}-${part}`],resolved[part].effective.hex);}
  assert.equal(vars[`--ds-scrollbar-${kind}-track`],resolved.track.hex);
  assert.equal(vars[`--ds-scrollbar-${kind}-webkit-colours`],'auto');
  const plain=surfacesVariables({...policy,scrollbars:{...policy.scrollbars!,[kind]:{width:recipe.width,thumb:recipe.thumb,track:recipe.track,thumbSteps:-4,trackSteps:1}}},roles);
  assert.equal(plain[`--ds-scrollbar-${kind}-webkit-colours`],vars[`--ds-scrollbar-${kind}-colours`]);
 }
});
test('scrollbar contrast follows the actual consumer nearest colour scope',()=>{
 const outer=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','light').roles,inner=resolveComposerPreview('#EB7E00','#D4EAFF','#002E51','dark').roles;
 const policy=validateSurfaces({...defaultSurfacesPolicy,scrollbars:{...defaultScrollbars,minor:{...defaultScrollbars.minor,thumb:'surface.raised',track:'surface.raised'}}});
 const expected=resolveScrollbarColours(policy.scrollbars!.minor,inner);
 const html=renderToStaticMarkup(<ColourContext.Provider value={outer}><SurfacesScope policy={policy}><ColourContext.Provider value={inner}><ScrollArea label="Nested details" variant="minor">Content</ScrollArea></ColourContext.Provider></SurfacesScope></ColourContext.Provider>);
 const region=html.slice(html.indexOf('role="region"'));
 assert.ok(region.includes('--ds-scrollbar-minor-thumb:'+expected.thumb.effective.hex));assert.ok(region.includes('--ds-scrollbar-minor-track:'+expected.track.hex));
 assert.ok(expected.thumb.ratio>=3);
});
test('modal backdrop offsets reuse governed lightness steps and preserve legacy omission',()=>{
 const legacy=validateSurfaces({...defaultSurfacesPolicy,modal:defaultModalPolicy});assert.equal(Object.hasOwn(legacy.modal!,'backdropToneSteps'),false);
 for(let steps=-25;steps<=25;steps++){const raw={...defaultSurfacesPolicy,modal:{...defaultModalPolicy,backdropToneSteps:steps}},value=validateSurfaces(raw);assert.equal(value.modal!.backdropToneSteps,steps);assert.deepEqual(validateSurfaces(value),value);assert.ok(Object.isFrozen(value.modal));}
 for(const steps of [undefined,null,-26,26,.5,NaN,Infinity,'1'])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,modal:{...defaultModalPolicy,backdropToneSteps:steps}}),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
 const html=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,modal:{...defaultModalPolicy,backdropToneSteps:25}}}><Dialog open={false} title="Task" onOpenChange={()=>{}}>Body</Dialog></SurfacesScope>);assert.match(html,/::backdrop\{background:#FFFFFF7a;/);
});
test('page backgrounds are closed, bounded, detached and optional with role-driven CSS',()=>{
 assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'pageBackground'),false);assert.equal(surfacesVariables()['--ds-page-background-image'],'none');
 for(const pageBackground of Object.values(pageBackgroundDefaults)){const raw={...defaultSurfacesPolicy,pageBackground:{...pageBackground}},p=validateSurfaces(raw);assert.deepEqual(p.pageBackground,pageBackground);assert.ok(Object.isFrozen(p.pageBackground));assert.deepEqual(validateSurfaces(p),p);assert.deepEqual(surfacesVariables(p),surfacesVariables(p));}
 const raw={...defaultSurfacesPolicy,pageBackground:{kind:'gradient',colour:'accent.background',strength:16,angle:135}},p=validateSurfaces(raw);raw.pageBackground.strength=30;assert.equal(p.pageBackground!.kind==='gradient'&&p.pageBackground!.strength,16);assert.match(surfacesVariables(p)['--ds-page-background-image']!,/linear-gradient\(135deg,color-mix\(in oklab,var\(--ds-colour-accent-background\) 16%,var\(--ds-colour-surface-page\)\),var\(--ds-colour-surface-page\)\)/);
 for(const pattern of backgroundPatterns)for(const size of [16,32,128])for(const strength of [0,30]){const values=surfacesVariables({...defaultSurfacesPolicy,pageBackground:{kind:'pattern',pattern,colour:'text.primary',strength,size}});assert.equal(values['--ds-page-background-size'],size+'px '+size+'px');assert.doesNotMatch(values['--ds-page-background-image']!,/url\(|opacity/);}
 for(const angle of [0,360])validateSurfaces({...raw,pageBackground:{...raw.pageBackground,angle}});
 for(const pageBackground of [undefined,null,{},[],{kind:'image',url:'PRIVATE_CANARY'},{kind:'solid',colour:'text.primary'},{...raw.pageBackground,colour:'#ffffff'},{...raw.pageBackground,strength:NaN},{...raw.pageBackground,strength:Infinity},{...raw.pageBackground,strength:31},{...raw.pageBackground,strength:-1},{...raw.pageBackground,angle:361},{...raw.pageBackground,angle:1.5},{...raw.pageBackground,angle:undefined},{...pageBackgroundDefaults.pattern,pattern:'upload'},{...pageBackgroundDefaults.pattern,size:15},{...pageBackgroundDefaults.pattern,size:129},{...pageBackgroundDefaults.pattern,size:20.5},{...pageBackgroundDefaults.pattern,size:Infinity},{...pageBackgroundDefaults.pattern,css:'PRIVATE_CANARY'}])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,pageBackground}),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
});
test('page decoration is an explicit native container and never changes content opacity',()=>{
 const html=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,pageBackground:pageBackgroundDefaults.gradient}}><PageBackground aria-label="Example page"><Surface tone="raised">Readable content</Surface></PageBackground></SurfacesScope>);
 assert.match(html,/class="ds-page-background"/);assert.match(html,/data-background-kind="gradient"/);assert.match(html,/data-surface-tone="raised"/);assert.doesNotMatch(html,/opacity:|aria-hidden|<canvas|<img/);
 assert.match(renderToStaticMarkup(<PageBackground/>),/data-background-kind="solid"/);
 assert.throws(()=>renderToStaticMarkup(<PageBackground {...({style:{opacity:.1}} as any)}/>),/surfaces.policy/);
});
test('resize and native scrollbar policies are bounded, detached and optional',()=>{
 const raw={...defaultSurfacesPolicy,resizeBar:{...defaultResizeBarPolicy},scrollbars:{major:{...defaultScrollbars.major},minor:{...defaultScrollbars.minor}}},p=validateSurfaces(raw);raw.resizeBar.thickness=4;raw.scrollbars.major.width='thin';assert.equal(p.resizeBar!.thickness,2);assert.equal(p.scrollbars!.major.width,'auto');assert.ok(Object.isFrozen(p.scrollbars!.minor));assert.deepEqual(validateSurfaces(p),p);assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'resizeBar'),false);assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'scrollbars'),false);
 assert.equal(surfacesVariables(p)['--ds-resize-line-width'],'2px');assert.equal(surfacesVariables(p)['--ds-scrollbar-minor-width'],'thin');
 for(const value of [{...raw,resizeBar:null},{...raw,resizeBar:{...defaultResizeBarPolicy,thickness:0}},{...raw,resizeBar:{...defaultResizeBarPolicy,thickness:NaN}},{...raw,resizeBar:{...defaultResizeBarPolicy,colour:'#fff'}},{...raw,scrollbars:{major:defaultScrollbars.major}},{...raw,scrollbars:{...defaultScrollbars,minor:{...defaultScrollbars.minor,width:'none'}}},{...raw,scrollbars:{...defaultScrollbars,major:{...defaultScrollbars.major,thumb:'unknown'}}}])assert.throws(()=>validateSurfaces(value),/surfaces.policy/);
});
test('resize bar and scroll area expose native controlled semantics and reject unsafe props',()=>{
 const html=renderToStaticMarkup(<SurfacesScope><ResizeBar value={45} label="Details" controls="details" onValueChange={()=>{}}/><ScrollArea variant="minor" label="Details">Content</ScrollArea></SurfacesScope>);assert.match(html,/role="separator" tabindex="0" aria-label="Details" aria-controls="details" aria-orientation="vertical" aria-valuemin="15" aria-valuemax="85" aria-valuenow="45"/i);assert.match(html,/role="region" aria-label="Details" tabindex="0"/i);assert.match(html,/ds-scrollbar--minor/);
 for(const props of [{value:NaN},{value:101},{min:70},{max:40},{step:0},{label:''},{controls:''},{orientation:'diagonal'},{style:{width:20}},{onValueChange:null}])assert.throws(()=>renderToStaticMarkup(<ResizeBar value={45} label="Details" controls="details" onValueChange={()=>{}} {...props as any}/>),/surfaces.policy/);
 for(const props of [{label:''},{variant:'hidden'},{style:{overflow:'hidden'}},{role:'button'},{tabIndex:-1}])assert.throws(()=>renderToStaticMarkup(<ScrollArea label="Details" {...props as any}/>),/surfaces.policy/);
});
import {colourRoles} from '../01.tokens/colour-roles.js';
import {cursorChoices,defaultCursors,resizeAppearances} from '../index.js';
test('custom cursor recipes are closed detached optional and bounded',()=>{
 const appearance={...defaultCursorAppearance},raw={...defaultSurfacesPolicy,cursorAppearance:{pointer:appearance}},p=validateSurfaces(raw);appearance.size=64;assert.equal(p.cursorAppearance!.pointer!.size,32);assert.ok(Object.isFrozen(p.cursorAppearance!.pointer));assert.ok(Object.isFrozen(p.cursorAppearance));assert.deepEqual(validateSurfaces(p),p);assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'cursorAppearance'),false);
 for(const size of [24,32,64])for(const style of cursorStyles)validateSurfaces({...raw,cursorAppearance:{pointer:{...defaultCursorAppearance,size,style}}});
 for(const bad of [undefined,null,[],{unknown:defaultCursorAppearance},{pointer:undefined},{pointer:null},...[
  {size:23},{size:65},{size:24.5},{size:NaN},{size:Infinity},{fill:'#ffffff'},{fill:'PRIVATE_CANARY'},{border:'none'},{borderWidth:-1},{borderWidth:4.1},{borderWidth:NaN},{style:'animated'},{style:'outline',borderWidth:0},{url:'PRIVATE_CANARY'},{svg:'PRIVATE_CANARY'},
 ].map(value=>({pointer:{...defaultCursorAppearance,...value}}))])assert.throws(()=>validateSurfaces({...raw,cursorAppearance:bad}),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
});
test('cursor generator encodes static task art and uses native fallbacks without a safe palette',()=>{
 const roles=Object.fromEntries(colourRoles.map(role=>[role,(role==='text.primary'?'#123456':'#FAFBFC') as HexColour])) as Record<ColourRole,HexColour>;
 for(const key of Object.keys(cursorChoices) as CursorRole[])for(const style of cursorStyles){const a={...defaultCursorAppearance,style},art=cursorArtwork(key,a,roles)!;assert.ok(art.url.startsWith('data:image/svg+xml,'));const svg=decodeURIComponent(art.url.slice(art.url.indexOf(',')+1));assert.match(svg,/width="32" height="32"/);assert.match(svg,/#FFFFFF/);assert.match(svg,/#000000/);assert.doesNotMatch(svg,/<script|<foreignObject|<image|<text|onload|https?:\/\/(?!www.w3.org\/2000\/svg)|animate/);assert.ok(art.hotspot.every(n=>n>=0&&n<art.size));assert.deepEqual(cursorArtwork(key,a,roles),art);
  const p={...defaultSurfacesPolicy,cursorAppearance:{[key]:a}},values=surfacesVariables(p,roles);assert.ok(values['--ds-cursor-'+key]!.includes(art.url));assert.ok(values['--ds-cursor-'+key]!.endsWith(', '+defaultCursors[key]));assert.equal(surfacesVariables(p)['--ds-cursor-'+key],defaultCursors[key]);
 }
 const policy={...defaultSurfacesPolicy,cursorAppearance:{pointer:defaultCursorAppearance}};
 assert.equal(surfacesVariables(policy,{...roles,'text.primary':'PRIVATE_CANARY" onload="bad'} as any)['--ds-cursor-pointer'],'pointer');
 assert.equal(cursorArtwork('pointer',defaultCursorAppearance,{...roles,'text.primary':'red'} as any),null);
 assert.notEqual(surfacesVariables(policy,roles)['--ds-cursor-pointer'],surfacesVariables(policy,{...roles,'text.primary':'#FEDCBA'})['--ds-cursor-pointer']);
 assert.throws(()=>cursorArtwork('none' as any,defaultCursorAppearance,roles),/surfaces.policy/);
});
test('shared surfaces and resize bars regenerate custom art from their nearest theme scope',()=>{
 const template=JSON.parse(readFileSync(new URL('../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8'));
 const policy={...defaultSurfacesPolicy,cursorAppearance:{pointer:defaultCursorAppearance,'resize-inline':defaultCursorAppearance}};
 for(const theme of ['light','dark','desert'] as const){const roles=resolveRuntimeColours(template.colours,theme).roles;
  const html=renderToStaticMarkup(<SurfacesScope policy={policy}><ColourScope definition={template.colours} theme={theme}><Surface as="article"><ResizeBar value={45} label="Details" controls="details" onValueChange={()=>{}}/></Surface></ColourScope></SurfacesScope>);
  assert.ok(html.includes(cursorArtwork('pointer',defaultCursorAppearance,roles)!.url));assert.ok(html.includes(cursorArtwork('resize-inline',defaultCursorAppearance,roles)!.url));
 }
});
test('resize exterior gap uses bounded shared spacing without changing native target geometry',()=>{
 for(let gap=0;gap<=9;gap++){const p=validateSurfaces({...defaultSurfacesPolicy,resizeBar:{...defaultResizeBarPolicy,gap}});assert.equal(p.resizeBar!.gap,gap);assert.match(surfacesVariables(p)['--ds-resize-gap']!,new RegExp('^var\\(--ds-space-'+gap+','));}
 assert.equal(surfacesVariables()['--ds-resize-gap'],'var(--ds-space-0,0rem)');
 for(const gap of [undefined,-1,10,1.5,NaN,Infinity,'4'])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,resizeBar:{...defaultResizeBarPolicy,gap}}),/surfaces.policy/);
});
test('cursor mappings are complete, task-bounded, detached and optional',()=>{
 assert.equal(Object.hasOwn(validateSurfaces(defaultSurfacesPolicy),'cursors'),false);
 const raw={...defaultSurfacesPolicy,cursors:{...defaultCursors,pointer:'default' as const}},p=validateSurfaces(raw);raw.cursors.pointer='pointer' as any;assert.equal(p.cursors!.pointer,'default');assert.ok(Object.isFrozen(p.cursors));assert.deepEqual(validateSurfaces(p),p);
 for(const key of Object.keys(cursorChoices) as (keyof typeof cursorChoices)[])for(const value of cursorChoices[key]){const policy=validateSurfaces({...p,cursors:{...defaultCursors,[key]:value}});assert.equal(surfacesVariables(policy)['--ds-cursor-'+key],value);}
 const {text,...missing}=defaultCursors;void text;
 for(const cursors of [undefined,null,missing,{...defaultCursors,extra:'pointer'},{...defaultCursors,text:undefined},{...defaultCursors,pointer:'none'},{...defaultCursors,default:'url(PRIVATE_CANARY)'},{...defaultCursors,'resize-inline':'ns-resize'}])assert.throws(()=>validateSurfaces({...p,cursors}),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
});
test('resize and native scrollbar appearance retain legacy values and safe visible geometry',()=>{
 for(const appearance of resizeAppearances){const p=validateSurfaces({...defaultSurfacesPolicy,resizeBar:{...defaultResizeBarPolicy,appearance,length:72,radius:4,track:'surface.section'}});assert.equal(p.resizeBar!.appearance,appearance);assert.equal(surfacesVariables(p)['--ds-resize-length'],'72px');assert.equal(surfacesVariables(p)['--ds-resize-track'],'var(--ds-colour-surface-section)');}
 for(const thickness of [8,16,24])for(const inset of [0,1]){const p=validateSurfaces({...defaultSurfacesPolicy,scrollbars:{...defaultScrollbars,major:{...defaultScrollbars.major,appearance:{thickness,inset,radius:8,hover:'text.primary'}}}});assert.ok(Object.isFrozen(p.scrollbars!.major.appearance));const vars=surfacesVariables(p);assert.equal(vars['--ds-scrollbar-major-webkit-width'],'auto');assert.equal(vars['--ds-scrollbar-major-webkit-colours'],'auto');assert.equal(vars['--ds-scrollbar-major-thickness'],thickness+'px');assert.equal(vars['--ds-scrollbar-minor-webkit-width'],'thin');}
 for(const patch of [{appearance:undefined},{appearance:'hidden'},{length:23},{length:129},{length:30.5},{length:Infinity},{radius:-1},{radius:13},{radius:NaN},{track:undefined},{track:'#ffffff'}])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,resizeBar:{...defaultResizeBarPolicy,...patch}}),/surfaces.policy/);
 const a={thickness:16,inset:3,radius:8,hover:'text.primary'};
 for(const appearance of [undefined,null,{...a,thickness:7},{...a,thickness:25},{...a,thickness:Infinity},{...a,thickness:9.5},{...a,inset:6},{...a,inset:-1},{...a,inset:1.5},{...a,radius:13},{...a,radius:NaN},{...a,hover:'unknown'},{...a,extra:true}])assert.throws(()=>validateSurfaces({...defaultSurfacesPolicy,scrollbars:{...defaultScrollbars,major:{...defaultScrollbars.major,appearance}}}),/surfaces.policy/);
 const html=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,resizeBar:{...defaultResizeBarPolicy,appearance:'grip'}}}><ResizeBar value={45} label="Details" controls="details" onValueChange={()=>{}}/></SurfacesScope>);assert.match(html,/data-resize-appearance="grip"/);assert.match(html,/aria-valuenow="45"/);
});
test('surface policy is bounded, closed, detached and deterministic',()=>{
 const raw={...defaultSurfacesPolicy,border:{...defaultSurfacesPolicy.border}},p=validateSurfaces(raw);raw.border.width=3;
 assert.equal(p.border.width,1);assert.ok(Object.isFrozen(p.card));assert.ok(Object.isFrozen(p.border));
 assert.deepEqual(surfacesVariables(p),surfacesVariables(defaultSurfacesPolicy));
 for(const value of [null,{},[],Object.create({}),{...p,radius:NaN},{...p,radius:2.1},{...p,extra:'PRIVATE_CANARY'},{...p,card:{...p.card,padding:1.5}},{...p,card:{...p.card,gap:10}},{...p,card:{...p.card,tone:'unknown'}},{...p,card:{...p.card,shadow:'unknown'}},{...p,border:{...p.border,colour:'#ff0000'}},{...p,border:{...p.border,width:-1}},{...p,divider:{...p.divider,width:0}}])assert.throws(()=>validateSurfaces(value),e=>e instanceof LayoutInputError&&e.message==='surfaces.policy');
 assert.equal(validateSurfaces({...p,radius:0,border:{...p.border,width:0}}).radius,0);
 for(const tone of surfaceTones)for(const role of surfaceToneRoles[tone])assert.ok(colourRoles.includes(role));
});
test('divider variants and nested radius accept old settings without losing new values',()=>{
 const p=validateSurfaces({...defaultSurfacesPolicy,nestedRadius:true,divider:{...defaultSurfacesPolicy.divider,effect:'inset',strong:{width:3,style:'dashed',colour:'text.primary'}}});
 assert.ok(Object.isFrozen(p.divider.strong));assert.equal(p.nestedRadius,true);assert.equal(p.divider.effect,'inset');
 assert.equal(surfacesVariables(p)['--ds-divider-strong-width'],'3px');
 const {nestedRadius,...old}=defaultSurfacesPolicy;void nestedRadius;
 const legacy={...old,divider:{width:1,style:'solid',colour:'border.control'}};
 assert.deepEqual(validateSurfaces(legacy),legacy);
 for(const raw of [{...p,nestedRadius:1},{...p,nestedRadius:undefined},{...p,divider:{...p.divider,effect:'glow'}},{...p,divider:{...p.divider,effect:undefined}},{...p,divider:{...p.divider,strong:null}},{...p,divider:{...p.divider,strong:{width:0,style:'solid',colour:'text.primary'}}},{...p,divider:{...p.divider,strong:{width:2,style:'solid',colour:'text.primary',extra:true}}}])assert.throws(()=>validateSurfaces(raw),/surfaces.policy/);
 const shaded=validateSurfaces({...p,divider:{...p.divider,colourMode:'surface-shade',shade:'soft',strong:{...p.divider.strong,colourMode:'surface-shade',shade:'deep'}}});
 assert.match(surfacesVariables(shaded)['--ds-divider-colour']!,/var\(--ds-surface-paint.*75%,black\)/);assert.match(surfacesVariables(shaded)['--ds-divider-strong-colour']!,/color-mix\(in oklab/);
 for(const divider of [{...p.divider,colourMode:'custom'},{...p.divider,shade:'invalid'},{...p.divider,shade:undefined},{...p.divider,strong:{...p.divider.strong,colourMode:'custom'}}])assert.throws(()=>validateSurfaces({...p,divider}),/surfaces.policy/);
 const html=renderToStaticMarkup(<SurfacesScope policy={p}><Surface nested><Surface><Divider weight="strong" label="Next & later"/><Divider effect="raised"/></Surface></Surface></SurfacesScope>);
 const radius=/calc\(var\(--ds-surface-radius\) \+ var\(--ds-surface-padding\) \+ var\(--ds-surface-border-width\)\)/;
 assert.match(html,/data-nested-radius="true"/);assert.match(html,radius);
 const menu=renderToStaticMarkup(<SurfacesScope policy={p}><Surface variant="menu" nested><Surface variant="menu">Nested menu</Surface></Surface></SurfacesScope>);
 assert.match(menu,radius);assert.match(menu,/--ds-surface-padding:var\(--ds-spacing-control-gap/);
 assert.match(html,/role="separator" aria-orientation="horizontal" aria-label="Next &amp; later"/);assert.match(html,/data-divider-weight="strong"/);assert.match(html,/ds-shadow--inset/);assert.match(html,/ds-shadow--raised/);assert.match(html,/<hr/);
 for(const node of [<Divider {...({weight:'heavy'} as any)}/>,<Divider {...({effect:'glow'} as any)}/>,<Divider {...({label:123} as any)}/>,<Divider label={'a'.repeat(257)}/>,<Divider {...({children:'not a label'} as any)}/>,<Surface {...({nested:'true'} as any)}/>])assert.throws(()=>renderToStaticMarkup(node),/surfaces.policy/);
});
test('surface primitives retain native semantics, shared spacing and nested isolation',()=>{
 const policy={...defaultSurfacesPolicy,radius:1.5,card:{...defaultSurfacesPolicy.card,shadow:'floating' as const}};
 const html=renderToStaticMarkup(<LayoutPrimitivesScope policy={{...defaultLayoutPrimitivesPolicy,spaceUnit:.375}}><SurfacesScope policy={policy}><Surface as="article" aria-label="A card"><Divider/></Surface><SurfacesScope><Surface variant="menu" as="nav" aria-label="A menu"/></SurfacesScope><SurfacesScope policy={defaultSurfacesPolicy}><Surface/></SurfacesScope></SurfacesScope></LayoutPrimitivesScope>);
 assert.match(html,/<article[^>]+aria-label="A card"/);assert.match(html,/<nav[^>]+aria-label="A menu"/);assert.match(html,/<hr/);
 assert.match(html,/ds-shadow--floating/);assert.match(html,/--ds-surface-radius:1.5rem/);assert.match(html,/--ds-surface-radius:0.75rem/);
 assert.match(html,/--ds-space-5:2.25rem/);assert.match(html,/var\(--ds-space-5,1.5rem\)/);
 for(const node of [<Surface {...({style:{colour:'red'}} as any)}/>,<Divider {...({style:{colour:'red'}} as any)}/>,<Surface {...({as:'button'} as any)}/>,<Surface {...({tone:'private'} as any)}/>])assert.throws(()=>renderToStaticMarkup(node),/surfaces.policy/);
});
test('divider classes have independently bounded spacing and reject misplaced labels',()=>{
 const p=validateSurfaces({...defaultSurfacesPolicy,divider:{...defaultSurfacesPolicy.divider,depth:1.5,spacing:{surface:{before:7,after:6},container:{before:4,after:5},menu:{before:1,after:2}}}});
 assert.ok(Object.isFrozen(p.divider.spacing!.menu));assert.equal(surfacesVariables(p)['--ds-divider-depth'],'1.5');assert.equal(surfacesVariables(p)['--ds-divider-menu-space-before'],'var(--ds-space-1,0.25rem)');
 for(const divider of [{...p.divider,depth:NaN},{...p.divider,depth:-1},{...p.divider,depth:2.1},{...p.divider,spacing:null},{...p.divider,spacing:{surface:{before:1,after:1}}},{...p.divider,spacing:{...p.divider.spacing,menu:{before:1.5,after:0}}},{...p.divider,spacing:{...p.divider.spacing,container:{before:10,after:1}}},{...p.divider,spacing:{...p.divider.spacing,extra:{before:1,after:1}}}])assert.throws(()=>validateSurfaces({...p,divider}),/surfaces.policy/);
 const html=renderToStaticMarkup(<SurfacesScope policy={p}><Surface><Divider/><Divider variant="container"/><Divider variant="menu" effect="raised"/></Surface></SurfacesScope>);
 assert.match(html,/surface-divider/);assert.match(html,/container-divider/);assert.match(html,/menu-divider/);assert.match(html,/ds-shadow--contact/);assert.match(html,/--ds-divider-space-before:var\(--ds-divider-menu-space-before\)/);
 for(const node of [<Divider {...({variant:'unknown'} as any)}/>,<Divider {...({variant:'menu',label:'Not allowed'} as any)}/>,<Divider {...({variant:'container',label:'Not allowed'} as any)}/>])assert.throws(()=>renderToStaticMarkup(node),/surfaces.policy/);
});

test('header borders reuse shared edge settings and headerless modals provide footer dismissal',()=>{
 for(const border of ['none','top','bottom','both','all'] as const){
  const policy={...defaultSurfacesPolicy,panelHeader:{...defaultPanelHeaderPolicy,border},border:{...defaultSurfacesPolicy.border,width:3,style:'dashed' as const}};
  const html=renderToStaticMarkup(<SurfacesScope policy={policy}><PanelHeader title="Border example"/></SurfacesScope>);
  assert.match(html,/--ds-surface-border-width:3px/);assert.match(html,/--ds-surface-border-style:dashed/);
  assert.ok(html.includes('--ds-surface-border-bottom-width:'+(border==='bottom'||border==='both'||border==='all'?'var(--ds-surface-border-width)':'0px')));
 }
 const {border,...oldHeader}=defaultPanelHeaderPolicy;void border;
 assert.equal(Object.hasOwn(validateSurfaces({...defaultSurfacesPolicy,panelHeader:oldHeader}).panelHeader!,'border'),false);
 const html=renderToStaticMarkup(<SurfacesScope policy={{...defaultSurfacesPolicy,modal:{...defaultModalPolicy,showHeader:false}}}><Dialog title="Headerless task" open onOpenChange={()=>{}}>Task body</Dialog></SurfacesScope>);
 assert.doesNotMatch(html,/<header/);assert.match(html,/ds-panel-header-title--hidden/);assert.match(html,/<footer[^>]*class="ds-dialog-footer"[^>]*>.*aria-label="Close headerless task"/);
});
