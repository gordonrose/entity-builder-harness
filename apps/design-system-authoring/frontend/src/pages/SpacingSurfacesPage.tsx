import {defaultTooltipSurfacePolicy,defaultTooltipArrowSide,tooltipArrowSides,type TooltipArrowSide,scrollbarLabels,PanelHeader,defaultPanelHeaderPolicy} from '@kanbien/design-system';
import {PanelHeaderSettings} from '../inspection/PanelHeaderSettings';
import {TooltipSurfaceSettings} from '../inspection/TooltipSurfaceSettings';
import {TooltipSurfaceSpecimen} from '../specimens/TooltipSurfaceSpecimen';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {usePreviewTheme} from '../authoring/PreviewTheme';
import {useMemo,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {validateShellLayout} from '@kanbien/design-system';
import {MenuSection,Link} from '@kanbien/design-system';
import {FieldsScope,FieldGrid,FieldBox,Checkbox,SimpleSelect,defaultCardHeightSettings,defaultScrollbars,validateSurfaces,type SurfacesPolicy} from '@kanbien/design-system';
import {HeightLimitsSettings} from '../inspection/HeightLimitsSettings';
import {NavigationSurfaceSettings} from '../inspection/NavigationSurfaceSettings';
import {NavigationSurfaceLab} from '../inspection/NavigationSurfaceLab';
import {defaultNavigationSurfaces,defaultMotionPolicy,navigationSurfaceProfiles,type NavigationSurfaceProfile} from '@kanbien/design-system';
import {scrollablePageShell,defaultScrollShellLayout,scrollBoundaryValues,scrollBoundaryLabels,legacyScrollBoundary,type ScrollBoundary} from '@kanbien/design-system';
import {MenuSurfaceSettings} from '../inspection/MenuSurfaceSettings';
import {MenuSurfaceSpecimen} from '../specimens/MenuSurfaceSpecimen';
import {DesignProvider,ActionsScope,Button,Box,Surface,Divider,SidePanelLayout,SurfacesScope,ShadowScope,LayoutPrimitivesScope,Heading,Text,Grid,GridItem,shadowPresets,shadowClass,defaultShadowPolicy,defaultSurfacesPolicy,defaultSidePanelPolicy,pageBackgroundDefaults,dividerEffects,dividerVariants,dividerShades,surfaceToneRoles,surfaceColourVariables,spaceMultipliers,useDesignSettings,type SurfaceTone,type SurfaceLine,type DividerLine,type DividerShade,type DividerWeight,type DividerEffect,type DividerVariant,type SpaceStep,type SpaceValue,defaultSurfaceMenuSpacing} from '@kanbien/design-system';
import {DropdownSurface} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {resolveRuntimeColours,type ColourRole} from '@kanbien/design-system/colour';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {useThemedPreviewColours as usePreviewColours} from '../authoring/PreviewTheme';
import {usePreviewSurfaces} from '../inspection/usePreviewSurfaces';
import {usePreviewLayoutPrimitives} from '../inspection/usePreviewLayoutPrimitives';
import {usePreviewShadows} from '../inspection/usePreviewShadows';
import {usePreviewActions} from '../inspection/usePreviewActions';
import {ShadowSettings} from '../inspection/ShadowSettings';
import {PanelSettings} from '../inspection/PanelSettings';
import {SideMenuPanelSettings} from '../inspection/SideMenuPanelSettings';
import {SideMenuPanelSpecimen} from '../specimens/SideMenuPanelSpecimen';
import {defaultSideMenuPanelPolicy} from '@kanbien/design-system';
import {ModalSettings} from '../inspection/ModalSettings';
import {ModalSurfaceSpecimen,type ModalDemoState} from '../specimens/ModalSurfaceSpecimen';
import {defaultModalPolicy} from '@kanbien/design-system';
import {PageBackgroundSettings,PageBackgroundSpecimen} from '../inspection/PageBackgroundLab';
import {CursorSettings,CursorSpecimen} from '../inspection/CursorSettings';
import {SurfaceInteractionSettings} from '../inspection/SurfaceInteractionSettings';
import {SurfaceReference} from '../inspection/SurfaceReference';
import {surfaceSections,surfaceSectionGroups} from '../inspection/surface-reference';
import {ResizeSurfaceSpecimen,ScrollAreaSpecimen} from '../specimens/SurfaceInteractionSpecimens';
import {LayoutViewport} from '../inspection/LayoutViewport';
import {ViewportSettings,type ViewportState} from '../inspection/ViewportSettings';
import {RoleTonePicker,SurfaceColourSettings} from '../inspection/SurfaceColourSettings';
import {AuthoringPageLayout} from '../authoring/AuthoringPageLayout';
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import {browserSession} from '../colour-session';
import {loadSessionTypography,resolveTypographyFonts} from '../typography-session';
import {previewSaveScope} from '../saved-design-events';
import {typographyExperimentStyles} from '../typography/font-choices';
import {SpacingSettings,SpacingChoice,SpacingRoleSpecimen} from '../inspection/SpacingSettings';
import './surfaces.css';

const sections=surfaceSections;
type SectionId=typeof sections[number][0];
const selectedSection=()=>sections.find(([id])=>id===new URLSearchParams(location.search).get('section'))?.[0]??'card';
export function SpacingSurfacesPage(){
 const {registry,design,selectDesign}=usePreviewDesign(),imported=useDesignSettings(),colours=usePreviewColours();
 const surfaces=usePreviewSurfaces(),spacing=usePreviewLayoutPrimitives(),shadows=usePreviewShadows(registry.productId,design),actions=usePreviewActions(registry.productId,design);
 const identity=surfaces.identity;
 const system=useDesignSystem();
 const draft={identity,surface:surfaces.policy,surfaceRevision:surfaces.revision,spacing:spacing.policy,shadow:shadows.policy};
 const edit=(patch:Partial<typeof draft>)=>system.update({...patch.surface?{surfaces:patch.surface}:{},...patch.spacing?{layoutPrimitives:patch.spacing}:{},...patch.shadow?{shadows:patch.shadow}:{}});
 const changeCard=(card:SurfacesPolicy['card'])=>edit({surface:validateSurfaces({...draft.surface,card})});
 const [section,setSection]=useState<SectionId>(selectedSection),[open,setOpen]=useState(true),[direction,setDirection]=useState<'ltr'|'rtl'>('ltr');
 const [navigationOpen,setNavigationOpen]=useState(true),navigationTrigger=useRef<HTMLButtonElement>(null);
 const panelDraft=draft.surface.panel??defaultSidePanelPolicy;
 const sideMenuDraft=draft.surface.sideMenuPanel??defaultSideMenuPanelPolicy;
 const [navigationProfile,setNavigationProfile]=useState<NavigationSurfaceProfile>('primary');
 const [navigationIntro,setNavigationIntro]=useState(true);
 const navigationDraft=draft.surface.navigation??defaultNavigationSurfaces;
 const navigationShell=system.settings?.shells[scrollablePageShell]??defaultScrollShellLayout;
 const changeNavigationBoundary=(scrollBoundary:ScrollBoundary)=>system.update({shells:{...(system.settings?.shells??registry.designs.find(entry=>entry.id===design)?.shells??{}),[scrollablePageShell]:validateShellLayout({...navigationShell,scrollBoundary})}});
 const {theme,selectTheme:setTheme}=usePreviewTheme();
 const [guide,setGuide]=useState(false),[notice,setNotice]=useState('');
 const [dividerWeight,setDividerWeight]=useState<DividerWeight>('subtle'),[labelled,setLabelled]=useState(false),[dividerLabel,setDividerLabel]=useState('What comes next');
 const [dividerVariant,setDividerVariant]=useState<DividerVariant>('surface');
 const [headerExampleOpen,setHeaderExampleOpen]=useState(true);
 const [tooltipLong,setTooltipLong]=useState(false),[tooltipArrow,setTooltipArrow]=useState<TooltipArrowSide>(defaultTooltipArrowSide);
 const [panelOpen,setPanelOpen]=useState(false),panelTrigger=useRef<HTMLButtonElement>(null);
 const [modalDemo,setModalDemo]=useState<ModalDemoState>({open:false,nested:false,note:'A considered beginning',long:false,footer:true});
 const [viewport,setViewport]=useState<ViewportState>({enabled:false,width:1280,height:800});
 const [receiverPaint,setReceiverPaint]=useState<{tone:SurfaceTone;colour?:ColourRole;toneSteps?:number}>({tone:'section'});
 const [workspaceNote,setWorkspaceNote]=useState('My work stays in the page');
 const properties=useRef<HTMLElement>(null),settingsTrigger=useRef<HTMLButtonElement>(null);
 const closeSettings=()=>{setOpen(false);settingsTrigger.current?.focus();};
 const specimenRoot=useRef<HTMLElement>(null);
 const previewSurface=draft.surface;
 const roles=useMemo(()=>resolveRuntimeColours(colours,theme).roles,[colours,theme]);
 const saveScope=previewSaveScope(imported);
 const savedTypography=useMemo(()=>loadSessionTypography(browserSession(),registry.productId,design,saveScope),[registry.productId,design,saveScope]);
 const typography=savedTypography.value,applySessionType=!!typography;
 const typeStyles=useMemo(()=>typographyExperimentStyles(applySessionType?resolveTypographyFonts(typography!):{}),[applySessionType,typography]);
 const choose=(id:SectionId)=>{setSection(id);setOpen(true);setNotice('');const url=new URL(location.href);url.searchParams.set('section',id);history.replaceState(null,'',url);};
 const currentLine=(key:'border'|'divider'):DividerLine=>key==='divider'&&dividerWeight==='strong'?(draft.surface.divider.strong??defaultSurfacesPolicy.divider.strong!):draft.surface[key];
 const setLine=(key:'border'|'divider',patch:Partial<DividerLine>)=>edit({surface:{...draft.surface,[key]:key==='divider'&&dividerWeight==='strong'?{...draft.surface.divider,strong:{...currentLine(key),...patch}}:{...draft.surface[key],...patch}}});
 const dividerSpacing=draft.surface.divider.spacing??defaultSurfacesPolicy.divider.spacing!;
 const setDividerSpace=(side:'before'|'after',value:SpaceValue)=>edit({surface:{...draft.surface,divider:{...draft.surface.divider,spacing:{...dividerSpacing,[dividerVariant]:{...dividerSpacing[dividerVariant],[side]:value}}}}});
 const dividerPreview=(variant:DividerVariant)=>variant==='surface'?<Divider weight={dividerWeight} label={labelled?dividerLabel:undefined}/>:<Divider variant={variant} weight={dividerWeight}/>;
 const pair=surfaceToneRoles[receiverPaint.tone],receiverColours=surfaceColourVariables(receiverPaint,pair,roles);
 const framed=viewport.enabled||section==='modal'||section==='panel';
 const intro=<header className="surfaces-intro"><Text variant="eyebrow">Foundations / Edges / Depth</Text><Heading level={1}>{section==='background'?'Page background':'Spacing & surfaces'}</Heading><Text>{section==='background'?'A little atmosphere, with a clear place for the content. Try a solid colour, a subtle gradient or a repeating pattern.':'A common material language. Change a foundation, then see the same shared card and menu respond.'}</Text></header>;
 const inspect=(content:ReactNode,fullPage=false)=>!framed&&!fullPage?content:<LayoutViewport width={viewport.width} height={viewport.height}>
  <DesignProvider registry={registry} design={design} settingsTypography={!applySessionType} className="surface-viewport-scope">
   <div style={typeStyles as CSSProperties} className="surface-viewport-scope"><ColourScope definition={colours} theme={theme} settings="local" className="surface-viewport-scope">
    <LayoutPrimitivesScope policy={draft.spacing} className="surface-viewport-scope"><SurfacesScope policy={previewSurface} className="surface-viewport-scope"><ShadowScope policy={draft.shadow} settings="local" className="surface-viewport-scope"><ActionsScope policy={actions.policy} settings="local" className="surface-viewport-scope">
     <main className={'surfaces-viewport-page ds-scrollbar--major'+(fullPage?' surfaces-viewport-page--flush':'')} dir={direction} aria-label="Surface preview page" tabIndex={0}><PreviewDocumentScrollbar/>{content}</main>
    </ActionsScope></ShadowScope></SurfacesScope></LayoutPrimitivesScope>
   </ColourScope></div>
  </DesignProvider>
 </LayoutViewport>;
 return <AuthoringPageLayout id="surfaces" title="Spacing & Surfaces" direction={direction} menu={surfaceSectionGroups.map(group=><MenuSection key={group.label} title={group.label}>{sections.filter(([id])=>(group.ids as readonly string[]).includes(id)).map(([id,label])=><Link key={id} className="ds-menu-link" href={'/surfaces?section='+id} aria-current={section===id?'page':undefined} onClick={e=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();choose(id);if(e.currentTarget.closest('dialog[open]'))setNavigationOpen(false);}}}>{label}</Link>)}</MenuSection>)} menuOpen={navigationOpen} onMenuOpenChange={setNavigationOpen} menuTriggerRef={navigationTrigger}
 settingsTitle={sections.find(([id])=>id===section)![1]+' settings'} settingsOpen={open} onSettingsOpenChange={setOpen} settingsTriggerRef={settingsTrigger} settings={<DesignProvider registry={registry} design={design} settingsTypography={!applySessionType}><div style={typeStyles as CSSProperties} className="surface-type-scope"><ColourScope definition={colours} theme={theme} settings="local"><LayoutPrimitivesScope policy={draft.spacing}><SurfacesScope policy={previewSurface}><ShadowScope policy={draft.shadow} settings="local"><ActionsScope policy={actions.policy} settings="local"><div id="surfaces-editor-content" className="surfaces-editor" onKeyDown={event=>{if(event.key==='Escape'&&!event.defaultPrevented){event.preventDefault();closeSettings();}}}>
     <details className="surfaces-design"><summary>Design and inspection</summary>
     <label>Reading direction<select value={direction} onChange={e=>setDirection(e.target.value as 'ltr'|'rtl')}><option value="ltr">LTR</option><option value="rtl">RTL</option></select></label>
     <label className="surfaces-check"><input type="checkbox" checked={guide} onChange={e=>setGuide(e.target.checked)}/>Show layout boxes</label>
     <details><summary>Receiving surface</summary><SurfaceColourSettings part="Receiving surface" policy={receiverPaint} change={setReceiverPaint} roles={roles}/><p>Inspection only; this surrounding surface is not saved.</p></details>
     <details><summary>Viewport</summary><ViewportSettings viewport={viewport} change={setViewport}/><p>Modal blocking applies inside the preview document. The outer settings remain inspection controls.</p></details>
    </details>
    <section ref={properties} className="surfaces-properties" aria-label={sections.find(([id])=>id===section)![1]+' properties'} tabIndex={-1}>
     {section==='spacing'&&<SpacingSettings policy={draft.spacing} change={spacing=>edit({spacing})}/>}
     {(section==='border'||section==='divider')&&<>
      <p role="note">Ordinary surface edges are decorative, not the only required boundary or focus cue; their colours remain authored. Dropdown surfaces use this same border request but protect their popup boundary against the body paint at 3:1. Reading text, links and focus are protected independently against each actual solid surface.</p>
      {section==='divider'&&<><label>Divider class<select value={dividerVariant} onChange={e=>setDividerVariant(e.target.value as DividerVariant)}>{dividerVariants.map(variant=><option key={variant} value={variant}>{variant}-divider</option>)}</select></label><p>{dividerVariant==='surface'?'Inset with the content, with an optional label.':dividerVariant==='container'?'Edge to edge inside a shared container, for header/body boundaries.':'Compact separation between menu or dropdown items; does not add popup behaviour.'}</p>
       {(['before','after'] as const).map(side=><SpacingChoice key={side} label={side==='before'?'Space before divider':'Space after divider'} value={dividerSpacing[dividerVariant][side]} change={value=>setDividerSpace(side,value)}/>)}<p>Each class saves its own spacing. Inside shared surfaces these are the actual distances, not extra space added to the card gap.</p></>}
      {section==='divider'&&<label>Divider weight<select value={dividerWeight} onChange={e=>setDividerWeight(e.target.value as DividerWeight)}><option value="subtle">Subtle</option><option value="strong">Strong</option></select></label>}
      <label>{section==='border'?'Border width':'Divider width'}<output>{currentLine(section).width}px</output><input aria-label={section==='border'?'Border width':'Divider width'} type="range" min={section==='border'?0:1} max="4" step=".5" value={currentLine(section).width} onChange={e=>setLine(section,{width:Number(e.target.value)})}/></label>
      <label>Line style<select value={currentLine(section).style} onChange={e=>setLine(section,{style:e.target.value as SurfaceLine['style']})}>{['solid','dashed','dotted'].map(s=><option key={s}>{s}</option>)}</select></label>
      {section==='divider'&&<label>Divider colour source<select value={currentLine('divider').colourMode??'role'} onChange={e=>setLine('divider',{colourMode:e.target.value as 'role'|'surface-shade'})}><option value="role">Palette role</option><option value="surface-shade">Darker surface variant</option></select></label>}
      {section==='divider'&&currentLine('divider').colourMode==='surface-shade'?<><label>Surface shade<select value={currentLine('divider').shade??'soft'} onChange={e=>setLine('divider',{shade:e.target.value as DividerShade})}>{Object.keys(dividerShades).map(shade=><option key={shade} value={shade}>{shade==='soft'?'Soft shade':shade==='deep'?'Deep shade':'Ink shade'}</option>)}</select></label><div className="surface-tone-preview"><span aria-hidden="true" style={{background:`color-mix(in oklab,${roles[surfaceToneRoles[draft.surface.card.tone][0]]} ${100*(1-dividerShades[currentLine('divider').shade??'soft'])}%,black)`}}/><span>Derived from {surfaceToneRoles[draft.surface.card.tone][0]}</span></div><p>A hue-preserving shade of the actual shared surface, not a fixed named palette stop. It follows the surface and theme. Dark-on-dark lines can be intentionally subtle; use a palette role when stronger separation is needed.</p></>:<details><summary>Palette colour</summary><RoleTonePicker part={section} roles={roles} selected={currentLine(section).colour} steps={currentLine(section).colourSteps??0} onChange={(colour,colourSteps)=>setLine(section,{colour,colourSteps})}/></details>}
      {section==='divider'&&<><label>Divider depth<select value={draft.surface.divider.effect??'flat'} onChange={e=>edit({surface:{...draft.surface,divider:{...draft.surface.divider,effect:e.target.value as DividerEffect}}})}>{dividerEffects.map(effect=><option key={effect} value={effect}>{effect==='flat'?'Flat':effect==='inset'?'Inset / bevel':'Raised / shadow'}</option>)}</select></label>
       {(draft.surface.divider.effect??'flat')!=='flat'&&<label>Divider depth strength<output>{draft.surface.divider.depth??1}×</output><input aria-label="Divider depth strength" type="range" min="0" max="2" step=".1" value={draft.surface.divider.depth??1} onChange={e=>edit({surface:{...draft.surface,divider:{...draft.surface.divider,depth:Number(e.target.value)}}})}/></label>}
       {dividerVariant==='surface'&&<><label className="surfaces-check"><input type="checkbox" checked={labelled} onChange={e=>setLabelled(e.target.checked)}/>Include label</label>
       {labelled&&<label>Divider label<input type="text" maxLength={256} value={dividerLabel} onChange={e=>setDividerLabel(e.target.value)}/></label>}</>}
       <p>Weight styles and depth save to the design. Label text and the demonstrated weight are specimen choices, not global content. Depth uses the shared lighting settings.</p></>}
     </>}
     {section==='radius'&&<><p>Shared container corners. Buttons and form fields keep their independent component settings.</p><label>Surface corner radius<output>{draft.surface.radius}rem</output><input aria-label="Surface corner radius" type="range" min="0" max="2" step=".125" value={draft.surface.radius} onChange={e=>edit({surface:{...draft.surface,radius:Number(e.target.value)}})}/></label>
      <label className="surfaces-check"><input type="checkbox" checked={draft.surface.nestedRadius??false} onChange={e=>edit({surface:{...draft.surface,nestedRadius:e.target.checked}})}/>Use nested radius rule</label>
      <p>For a Surface marked as the outer member of a nested pair: outer radius = inner radius + outer padding + outer border thickness. The radius slider sets the inner radius. Adjust Content card padding or Border width to see the gap change.</p></>}
     {section==='shadow'&&<><ShadowSettings policy={draft.shadow} change={shadow=>edit({shadow})} roles={roles}/><Button variant="secondary" size="small" onClick={()=>edit({shadow:defaultShadowPolicy})}>Use default lighting</Button><p><a href="https://www.joshwcomeau.com/css/designing-shadows/" target="_blank" rel="noopener noreferrer">Shadow design reference</a></p></>}
     {section==='background'&&<PageBackgroundSettings policy={draft.surface.pageBackground??pageBackgroundDefaults.solid} change={pageBackground=>edit({surface:{...draft.surface,pageBackground}})} roles={roles}/>}
     {section==='cursors'&&<CursorSettings policy={previewSurface} change={surface=>edit({surface})} roles={roles}/>}
     {section==='panel-header'&&<PanelHeaderSettings roles={roles} policy={draft.surface.panelHeader??defaultPanelHeaderPolicy} disabled={!system.ready||system.busy} change={panelHeader=>edit({surface:validateSurfaces({...draft.surface,panelHeader})})}/>}
     {section==='tooltip'&&<>
      <FieldsScope><FieldGrid>
       <FieldBox kind="checkbox"><Checkbox label="Show long tooltip content (preview only)" checked={tooltipLong} onChange={event=>setTooltipLong(event.target.checked)}/></FieldBox>
       <FieldBox kind="select"><SimpleSelect label="Arrow side (preview only)" value={tooltipArrow} options={tooltipArrowSides.map(value=>({value,label:value}))} onValueChange={value=>{const side=tooltipArrowSides.find(s=>s===value);if(side)setTooltipArrow(side);}}/></FieldBox>
      </FieldGrid></FieldsScope>
      <TooltipSurfaceSettings behaviour={system.settings?.tooltip} changeBehaviour={tooltip=>system.update({tooltip})} roles={roles} policy={draft.surface.tooltip??defaultTooltipSurfacePolicy} disabled={!system.ready||system.busy} change={tooltip=>edit({surface:validateSurfaces({...draft.surface,tooltip})})}/>
     </>}
     {section==='panel'&&<fieldset className="panel-authoring-fields" disabled={!system.ready||system.busy}><PanelSettings policy={panelDraft} change={panel=>edit({surface:{...draft.surface,panel}})} roles={roles}/></fieldset>}
     {section==='side-menu-panel'&&<SideMenuPanelSettings policy={sideMenuDraft} roles={roles} disabled={!system.ready||system.busy} change={sideMenuPanel=>edit({surface:{...draft.surface,sideMenuPanel}})}/>}
     {section==='navigation-surface'&&<>
      <Heading level={3}>Page layout</Heading><FieldsScope><FieldGrid><FieldBox kind="select"><SimpleSelect label="Page scrollbar boundary" value={navigationShell.scrollBoundary??legacyScrollBoundary} options={scrollBoundaryValues.map(value=>({value,label:scrollBoundaryLabels[value]}))} disabled={!system.ready||system.busy} onValueChange={value=>changeNavigationBoundary(value as ScrollBoundary)}/></FieldBox></FieldGrid></FieldsScope>
      <Text variant="helper">This saves the scrollable-page layout, not navigation appearance. Floating navigation leaves the scrollbar beside it; attached full-width navigation moves its boundary. The same layout is available under Layout foundations → Application shell.</Text>
      <FieldsScope><FieldGrid><FieldBox kind="checkbox"><Checkbox label="Show introductory content above navigation (preview only)" checked={navigationIntro} onChange={event=>setNavigationIntro(event.target.checked)}/></FieldBox></FieldGrid></FieldsScope>
      <FieldsScope><FieldGrid><FieldBox kind="select"><SimpleSelect label="Navigation surface settings" value={navigationProfile} options={navigationSurfaceProfiles.map(value=>({value,label:value==='primary'?'Primary navigation surface':'Bottom navigation surface'}))} onValueChange={value=>setNavigationProfile(value as NavigationSurfaceProfile)}/></FieldBox></FieldGrid></FieldsScope>
      <NavigationSurfaceSettings key={navigationProfile} value={navigationDraft[navigationProfile]} roles={roles} disabled={!system.ready||system.busy} change={value=>edit({surface:validateSurfaces({...draft.surface,navigation:{...navigationDraft,[navigationProfile]:value}})})} motion={system.settings?.motion??defaultMotionPolicy} changeMotion={motion=>system.update({motion})}/>
     </>}
     {section==='modal'&&<><p>The modal opens inside the preview document so these properties stay reachable.</p><ModalSettings policy={draft.surface.modal??defaultModalPolicy} change={modal=>edit({surface:{...draft.surface,modal}})} roles={roles}/><FieldsScope><FieldGrid>
      <FieldBox kind="checkbox"><Checkbox label="Show long modal content" checked={modalDemo.long} onChange={event=>setModalDemo({...modalDemo,long:event.target.checked})}/></FieldBox>
      <FieldBox kind="checkbox"><Checkbox label="Include modal footer" checked={modalDemo.footer} onChange={event=>setModalDemo({...modalDemo,footer:event.target.checked})}/></FieldBox>
     </FieldGrid></FieldsScope></>}
     {(section==='resize'||section==='scrollbar-major'||section==='scrollbar-minor'||section==='scrollbar-tooltip')&&<fieldset className="panel-authoring-fields" disabled={!system.ready||system.busy}><SurfaceInteractionSettings kind={section==='resize'?'resize':section==='scrollbar-major'?'major':section==='scrollbar-tooltip'?'tooltip':'minor'} policy={previewSurface} change={surface=>edit({surface})} roles={roles}/></fieldset>}
     {section==='menu'&&<MenuSurfaceSettings policy={draft.surface.menu??defaultSurfaceMenuSpacing} disabled={!system.ready||system.busy} change={menu=>edit({surface:{...draft.surface,menu}})}/>}
     {section==='card'&&<><p>A shared container, not a separate page-specific card renderer.</p>
      <Heading level={3}>Height</Heading>
      <FieldsScope><FieldGrid><FieldBox kind="checkbox"><Checkbox label="Use height limits" checked={!!draft.surface.card.heightLimits} disabled={!system.ready||system.busy} onChange={event=>{
       const {heightLimits,scrollbar,...card}=draft.surface.card;
       changeCard(event.target.checked?{...card,...defaultCardHeightSettings}:card);
      }}/></FieldBox></FieldGrid></FieldsScope>
      {draft.surface.card.heightLimits?<>
       <HeightLimitsSettings value={draft.surface.card.heightLimits} disabled={!system.ready||system.busy} change={heightLimits=>changeCard({...draft.surface.card,heightLimits})}/>
       <FieldsScope><FieldGrid><FieldBox kind="select"><SimpleSelect label="Card scrollbar" value={draft.surface.card.scrollbar??defaultCardHeightSettings.scrollbar} options={Object.keys(defaultScrollbars).map(value=>({value,label:scrollbarLabels[value as keyof typeof defaultScrollbars]}))} disabled={!system.ready||system.busy} onValueChange={value=>changeCard({...draft.surface.card,scrollbar:value as keyof typeof defaultScrollbars})}/></FieldBox></FieldGrid></FieldsScope>
       <Text variant="helper">These settings apply to shared Content card surfaces in apps consuming this design system. Save, then Publish to make the changes available to those apps.</Text>
      </>:<Text variant="helper">Height limits are not set. Cards keep their natural content height. Enable to start with the shared content minimum and available-viewport maximum.</Text>}
       {(['padding','gap'] as const).map(key=><SpacingChoice key={key} label={key==='padding'?'Card padding':'Card content gap'} value={draft.surface.card[key]} change={value=>edit({surface:{...draft.surface,card:{...draft.surface.card,[key]:value}}})}/>)}
      <SurfaceColourSettings part="Object surface" policy={draft.surface.card} change={card=>edit({surface:{...draft.surface,card}})} roles={roles}/>
      <label>Card elevation<select value={draft.surface.card.shadow} onChange={e=>edit({surface:{...draft.surface,card:{...draft.surface.card,shadow:e.target.value as typeof draft.surface.card.shadow}}})}>{shadowPresets.map(s=><option key={s}>{s}</option>)}</select></label>
      <p>Text automatically uses the matching foreground role for the chosen surface.</p></>}
     {section!=='panel'&&<p role="status">{notice||surfaces.notice||spacing.notice||shadows.notice||savedTypography.notice}</p>}
     <p className="surface-save-note">Use Save in the secondary navigation to save all changed design-system settings. Theme inspection, direction and guides are not saved.</p>
    </section>
    </div></ActionsScope></ShadowScope></SurfacesScope></LayoutPrimitivesScope></ColourScope></div></DesignProvider>}><DesignProvider registry={registry} design={design} settingsTypography={!applySessionType}><div style={typeStyles as CSSProperties} className="surface-type-scope"><ColourScope definition={colours} theme={theme} settings="local"><LayoutPrimitivesScope policy={draft.spacing}><SurfacesScope policy={previewSurface}><ShadowScope policy={draft.shadow} settings="local"><ActionsScope policy={actions.policy} settings="local"><main ref={specimenRoot} id="surfaces-content" className="surfaces-main ds-scrollbar--major" tabIndex={-1} data-exact-viewport={viewport.enabled} data-ds-surfaces={JSON.stringify(surfaces.policy)} data-ds-surface-revision={surfaces.revision} data-ds-layout-primitives={JSON.stringify(spacing.policy)} data-ds-shadow-policy={JSON.stringify(shadows.policy)}>
    {section==='navigation-surface'?<NavigationSurfaceLab profile={navigationProfile} theme={theme} viewport={viewport} intro={navigationIntro} shell={navigationShell}/>:section==='side-menu-panel'?<div className="surface-specimens">
     <header className="surfaces-intro"><Text variant="eyebrow">Surfaces / Navigation</Text><Heading level={1}>Side menu panel</Heading>
      <Text>The existing menu surface, placed beside a page. Change its container settings in the properties panel, then Save and Publish the selected design system above.</Text>
     </header>
     <Box display="flex" gap="controlGap">
      <Button variant="secondary" size="small" onClick={()=>setViewport({enabled:true,width:1280,height:800})}>Desktop preview</Button>
      <Button variant="secondary" size="small" onClick={()=>setViewport({enabled:true,width:480,height:800})}>Mobile preview</Button>
     </Box>
     <Text variant="helper">This preview always has its own viewport, so full-height menus and mobile overlays stay inside it. Open state, selected links and preview dimensions are not design settings.</Text>
     <div className="side-menu-preview-allocation">{inspect(<SideMenuPanelSpecimen/>,true)}</div>
    </div>:<>{framed&&<Box marginBlockEnd="sectionGap">{intro}</Box>}{inspect(<div className="surface-specimens">
    {!framed&&intro}
    {section==='panel-header'&&<section aria-label="Panel header preview">
     <Heading level={2}>One header, shared by three containers</Heading>
     <Text>Change the settings beside this preview. The catalogue’s own side panel and side menu also inherit the same header immediately.</Text>
     {headerExampleOpen?<><PanelHeader title="Example panel title" onClose={()=>setHeaderExampleOpen(false)}/><Box padding="surfaceInset"><Text>This is body content, not part of the header surface. Body spacing, colour and scrolling remain owned by the containing panel or modal.</Text></Box></>:<Button variant="secondary" onClick={()=>setHeaderExampleOpen(true)}>Show header example</Button>}
    </section>}
    {section==='spacing'&&<SpacingRoleSpecimen policy={previewSurface}/>}
    {section==='tooltip'&&<TooltipSurfaceSpecimen long={tooltipLong} arrowSide={tooltipArrow}/>}
    {section==='background'&&<PageBackgroundSpecimen guide={guide} edit={()=>{setOpen(true);requestAnimationFrame(()=>properties.current?.focus());}} cycleTheme={()=>setTheme(theme==='light'?'dark':theme==='dark'?'desert':'light')}/>}
    {section==='resize'&&<ResizeSurfaceSpecimen/>}
    {section==='modal'&&<ModalSurfaceSpecimen guide={guide} state={modalDemo} changeState={setModalDemo}/>}
    {section==='cursors'&&<CursorSpecimen policy={previewSurface} roles={roles}/>}
    {(section==='scrollbar-major'||section==='scrollbar-minor'||section==='scrollbar-tooltip')&&<ScrollAreaSpecimen variant={section==='scrollbar-major'?'major':section==='scrollbar-tooltip'?'tooltip':'minor'}/>}
    {section==='panel'&&<Box className="panel-preview-allocation" data-panel-height={panelDraft.height??'parent'} data-panel-mobile={panelDraft.mobile?.mode}><SidePanelLayout open={panelOpen} onOpenChange={setPanelOpen} title="Side panel preview" id="side-panel-properties" triggerRef={panelTrigger} panel={<>
     <Text>This is the shared panel using the selected design system. Change its appearance from the separate properties panel.</Text>
    </>}>
     <Box padding={5} className="panel-workspace"><Surface as="article" className="panel-workspace-content"><Heading level={2}>A place for the details</Heading>
      <Text>Content sits on the shared surface, surrounded by the normal page background. The attached panel meets the page at its edge.</Text>
      <Button ref={panelTrigger} variant="secondary" aria-expanded={panelOpen} aria-controls="side-panel-properties" onClick={()=>setPanelOpen(true)}>Open side panel</Button>
      <label>Workspace note<input aria-label="Workspace note" type="text" value={workspaceNote} onChange={e=>setWorkspaceNote(e.target.value)}/></label>
      <Text variant="helper">Squeeze reserves page space. Non-modal overlay leaves the page interactive. Modal overlay blocks its preview document.</Text>
     </Surface></Box>
    </SidePanelLayout></Box>}
    {section==='divider'&&dividerVariant==='menu'&&<section className="surface-divider-menu-demo" aria-label="Menu divider specimen"><Heading level={2}>Menu separation</Heading><Surface as="nav" variant="menu" tone="raised" aria-label="Example menu"><a className="ds-menu-link" href="#content-card-title">Overview</a>{dividerPreview('menu')}<a className="ds-menu-link" href="#surfaces-content">Activity</a></Surface></section>}
    {section==='menu'&&<Box display="grid" gap="contentGap">
     <MenuSurfaceSpecimen/>
     <Heading level={2}>Dropdown surface</Heading>
     <Text variant="helper">Shared by Simple Select, Simple Select — Thumbnail and the colour picker. This static example shows the header, scrolling body and footer; the consuming control owns popup interaction. Border width/style/colour come from Spacing &amp; Surfaces, not form-field borders. The popup boundary colour is contrast-protected against its surface.</Text>
     <DropdownSurface role="region" aria-label="Dropdown surface example" header={<Box padding="controlGap"><Text variant="helper">Optional header · search or context</Text></Box>} footer={<Box padding="controlGap"><Text variant="helper">Optional footer</Text></Box>}>
      <nav aria-label="Dropdown surface example links"><a className="ds-menu-link" href="#content-card-title">Overview</a><a className="ds-menu-link" href="#surfaces-content">Activity</a></nav>
     </DropdownSurface>
    </Box>}
    {section==='radius'&&<section className="surface-nesting-demo" aria-label="Nested corner radii"><Heading level={2}>Corners that follow their content</Heading><Text variant="helper">{draft.surface.nestedRadius?'Outer corners follow inner radius + padding + border.':'Uniform corners. Enable the nested rule to derive the outer radius.'}</Text><Surface nested className="surface-nesting-outer" tone="section"><Surface className="surface-nesting-inner" tone="raised"><Text>Inner radius: {draft.surface.radius}rem</Text><Text variant="helper">The outer padding and border form the gap between these corners.</Text></Surface></Surface></section>}
    {section!=='background'&&section!=='panel-header'&&<section className="surface-card-example" aria-label="Content card example"><div className="surface-demo-toolbar"><Text variant="helper">Content card · <code>ds-surface--card</code></Text><Button variant="secondary" size="small" onClick={()=>{setOpen(true);choose('card');requestAnimationFrame(()=>properties.current?.focus());}}>Edit content card</Button></div>
    <section aria-label="Surface preview" className="surface-receiver" style={{backgroundColor:receiverColours.paint,color:receiverColours.ink,'--ds-shadow-receiver':receiverColours.paint} as CSSProperties} data-show-boxes={guide}>
     <Surface as="article" className="surface-card-demo" aria-labelledby="content-card-title"><Text variant="eyebrow">A place for what comes next</Text><Heading level={2} id="content-card-title">Good ideas need a little room.</Heading><Text>Bring the useful details together. A clear edge, a comfortable rhythm and the right amount of depth give content a place without competing with it.</Text>{dividerPreview(dividerVariant)}<Grid gap={4}><GridItem span={{initial:24,md:12}}><Text variant="helper">One shared structure</Text><Text>Spacing follows the selected scale. Colours and readable typography come from your design.</Text></GridItem><GridItem span={{initial:24,md:12}}><Text variant="helper">Room to adapt</Text><Text>The same content reflows on mobile and follows the reading direction without changing its order.</Text></GridItem></Grid><Text variant="caption">{draft.surface.card.heightLimits?'This card follows the selected design system’s height limits.':'This card grows with its content; it has no fixed height.'}</Text></Surface>
    </section>
    {section==='shadow'&&<section className="surface-elevations" aria-label="Shadow classes">{shadowPresets.map(preset=><Button key={preset} variant="secondary" aria-pressed={draft.surface.card.shadow===preset} onClick={()=>edit({surface:{...draft.surface,card:{...draft.surface.card,shadow:preset}}})}><span className={'surface-elevation-chip '+shadowClass(preset)}>{preset}</span></Button>)}</section>}</section>}
    </div>)}</>}
    <SurfaceReference input={{section,surfaces:previewSurface,spacing:draft.spacing,shadow:draft.shadow,dividerVariant,dividerWeight,labelled,navigationProfile,navigationBoundary:navigationShell.scrollBoundary??legacyScrollBoundary}} root={specimenRoot} revision={JSON.stringify({viewport,theme,direction,panelOpen,modalDemo,receiverPaint,design,navigationProfile})} roles={roles}/>
   </main></ActionsScope></ShadowScope></SurfacesScope></LayoutPrimitivesScope></ColourScope></div></DesignProvider></AuthoringPageLayout>;
}
