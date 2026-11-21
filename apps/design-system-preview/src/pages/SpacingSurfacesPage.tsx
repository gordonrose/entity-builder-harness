import {useMemo,useRef,useState,type CSSProperties,type ReactNode} from 'react';
import {DesignProvider,ActionsScope,Button,Box,Surface,Divider,SidePanelLayout,SurfacesScope,ShadowScope,LayoutPrimitivesScope,Heading,Text,Grid,GridItem,shadowPresets,shadowClass,defaultShadowPolicy,defaultSurfacesPolicy,defaultSidePanelPolicy,pageBackgroundDefaults,dividerEffects,dividerVariants,dividerShades,surfaceToneRoles,surfaceColourVariables,spaceMultipliers,useDesignSettings,type SurfaceTone,type SurfaceLine,type DividerLine,type DividerShade,type DividerWeight,type DividerEffect,type DividerVariant,type SpaceStep,type SpaceValue,defaultSurfaceMenuSpacing} from '@kanbien/design-system';
import {DropdownSurface} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {resolveRuntimeColours,type ColourTheme,type ColourRole} from '@kanbien/design-system/colour';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {usePreviewColours} from '../inspection/usePreviewColours';
import {usePreviewSurfaces} from '../inspection/usePreviewSurfaces';
import {usePreviewLayoutPrimitives} from '../inspection/usePreviewLayoutPrimitives';
import {usePreviewShadows} from '../inspection/usePreviewShadows';
import {usePreviewActions} from '../inspection/usePreviewActions';
import {ShadowSettings} from '../inspection/ShadowSettings';
import {PanelSettings} from '../inspection/PanelSettings';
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
import {PreviewNavigation} from '../inspection/PreviewNavigation';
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
 const [drafts,setDrafts]=useState(()=>({identity,surface:surfaces.policy,spacing:spacing.policy,shadow:shadows.policy}));
 const draft=drafts.identity===identity?drafts:{identity,surface:surfaces.policy,spacing:spacing.policy,shadow:shadows.policy};
 const edit=(patch:Partial<typeof draft>)=>setDrafts({...draft,...patch,identity});
 const [section,setSection]=useState<SectionId>(selectedSection),[open,setOpen]=useState(true),[direction,setDirection]=useState<'ltr'|'rtl'>('ltr');
 const [themeOverride,setTheme]=useState<ColourTheme|null>(null),theme=themeOverride??colours.selection.theme;
 const [guide,setGuide]=useState(false),[notice,setNotice]=useState('');
 const [dividerWeight,setDividerWeight]=useState<DividerWeight>('subtle'),[labelled,setLabelled]=useState(false),[dividerLabel,setDividerLabel]=useState('What comes next');
 const [dividerVariant,setDividerVariant]=useState<DividerVariant>('surface');
 const [panelOpen,setPanelOpen]=useState(false),panelTrigger=useRef<HTMLButtonElement>(null);
 const [modalDemo,setModalDemo]=useState<ModalDemoState>({open:false,nested:false,note:'A considered beginning',long:false,footer:true});
 const [viewport,setViewport]=useState<ViewportState>({enabled:false,width:1280,height:800});
 const [receiverPaint,setReceiverPaint]=useState<{tone:SurfaceTone;colour?:ColourRole;toneSteps?:number}>({tone:'section'});
 const [workspaceNote,setWorkspaceNote]=useState('My work stays in the page');
 const properties=useRef<HTMLHeadingElement>(null);
 const specimenRoot=useRef<HTMLElement>(null);
 const roles=useMemo(()=>resolveRuntimeColours(colours,theme).roles,[colours,theme]);
 const saveScope=previewSaveScope(imported);
 const savedTypography=useMemo(()=>loadSessionTypography(browserSession(),registry.productId,design,saveScope),[registry.productId,design,saveScope]);
 const typography=savedTypography.value,applySessionType=!!typography;
 const typeStyles=useMemo(()=>typographyExperimentStyles(applySessionType?resolveTypographyFonts(typography!):{}),[applySessionType,typography]);
 const choose=(id:SectionId)=>{setSection(id);setNotice('');const url=new URL(location.href);url.searchParams.set('section',id);history.replaceState(null,'',url);};
 const save=()=>{
  const value=section==='spacing'?spacing.save(draft.spacing):section==='shadow'?shadows.setPolicy(draft.shadow):surfaces.save(draft.surface);
  setNotice(value?'Saved '+(section==='spacing'?'spacing':section==='shadow'?'lighting':'surface settings')+' to this design for this tab session.':'Save failed. The previous save is unchanged; keep your draft.');
 };
 const reset=()=>{edit(section==='spacing'?{spacing:spacing.policy}:section==='shadow'?{shadow:shadows.policy}:{surface:surfaces.policy});setNotice('Draft reset to the saved design.');};
 const currentLine=(key:'border'|'divider'):DividerLine=>key==='divider'&&dividerWeight==='strong'?(draft.surface.divider.strong??defaultSurfacesPolicy.divider.strong!):draft.surface[key];
 const setLine=(key:'border'|'divider',patch:Partial<DividerLine>)=>edit({surface:{...draft.surface,[key]:key==='divider'&&dividerWeight==='strong'?{...draft.surface.divider,strong:{...currentLine(key),...patch}}:{...draft.surface[key],...patch}}});
 const dividerSpacing=draft.surface.divider.spacing??defaultSurfacesPolicy.divider.spacing!;
 const setDividerSpace=(side:'before'|'after',value:SpaceValue)=>edit({surface:{...draft.surface,divider:{...draft.surface.divider,spacing:{...dividerSpacing,[dividerVariant]:{...dividerSpacing[dividerVariant],[side]:value}}}}});
 const dividerPreview=(variant:DividerVariant)=>variant==='surface'?<Divider weight={dividerWeight} label={labelled?dividerLabel:undefined}/>:<Divider variant={variant} weight={dividerWeight}/>;
 const pair=surfaceToneRoles[receiverPaint.tone],receiverColours=surfaceColourVariables(receiverPaint,pair,roles);
 const inspect=(content:ReactNode)=>!viewport.enabled?content:<LayoutViewport width={viewport.width} height={viewport.height}>
  <DesignProvider registry={registry} design={design} settingsTypography={!applySessionType} className="surface-viewport-scope">
   <div style={typeStyles as CSSProperties} className="surface-viewport-scope"><ColourScope definition={colours} theme={theme} settings="local" className="surface-viewport-scope">
    <LayoutPrimitivesScope policy={draft.spacing} className="surface-viewport-scope"><SurfacesScope policy={draft.surface} className="surface-viewport-scope"><ShadowScope policy={draft.shadow} settings="local" className="surface-viewport-scope"><ActionsScope policy={actions.policy} settings="local" className="surface-viewport-scope">
     <main className="surfaces-viewport-page ds-scrollbar--major" dir={direction} aria-label="Surface preview page" tabIndex={0}><PreviewDocumentScrollbar/>{content}</main>
    </ActionsScope></ShadowScope></SurfacesScope></LayoutPrimitivesScope>
   </ColourScope></div>
  </DesignProvider>
 </LayoutViewport>;
 return <DesignProvider registry={registry} design={design} settingsTypography={!applySessionType} data-ds-calibration={applySessionType?typography!.pairing:imported?.settings.authoring.calibration??undefined}>
  <div style={typeStyles as CSSProperties} className="surface-type-scope"><ColourScope definition={colours} theme={theme} settings="local">
  <LayoutPrimitivesScope policy={draft.spacing}><SurfacesScope policy={draft.surface}><ShadowScope policy={draft.shadow} settings="local"><ActionsScope policy={actions.policy} settings="local">
  <div className={'surfaces-workbench'+(open?'':' surfaces-workbench--closed')} dir={direction}>
   <PreviewDocumentScrollbar/>
   <a href="#surfaces-content" className="surfaces-skip">Skip to surface specimen</a>
   <header className="surfaces-header"><strong>Design catalogue · Spacing &amp; Surfaces</strong><PreviewNavigation/><Button variant="secondary" size="small" aria-expanded={open} aria-controls="surfaces-settings" onClick={()=>setOpen(!open)}>{open?'Hide settings':'Show settings'}</Button></header>
   <aside id="surfaces-settings" className="surfaces-sidebar ds-scrollbar--minor" aria-label="Surface settings" hidden={!open}>
    <Surface as="nav" variant="menu" tone="raised" className="preview-menu ds-type ds-type--paragraph" aria-label="Surface foundations">{surfaceSectionGroups.map(group=><div key={group.label} className="preview-menu-group"><Heading level={4}>{group.label}</Heading>{sections.filter(([id])=>(group.ids as readonly string[]).includes(id)).map(([id,label])=><a key={id} className="ds-menu-link" href={'/surfaces?section='+id} aria-current={section===id?'page':undefined} onClick={e=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();choose(id);}}}>{label}</a>)}</div>)}</Surface>
    <details className="surfaces-design"><summary>Design and inspection</summary>
     <label>Design system<select value={design} onChange={e=>{selectDesign(e.target.value);setTheme(null);setNotice('');}}>{registry.designs.map(d=><option key={d.id} value={d.id}>{d.label}</option>)}</select></label>
     <label>Theme<select value={theme} onChange={e=>setTheme(e.target.value as ColourTheme)}><option value="light">Default</option><option value="dark">Dark</option><option value="desert">Desert</option></select></label>
     <label>Reading direction<select value={direction} onChange={e=>setDirection(e.target.value as 'ltr'|'rtl')}><option value="ltr">LTR</option><option value="rtl">RTL</option></select></label>
     <label className="surfaces-check"><input type="checkbox" checked={guide} onChange={e=>setGuide(e.target.checked)}/>Show layout boxes</label>
     <details><summary>Receiving surface</summary><SurfaceColourSettings part="Receiving surface" policy={receiverPaint} change={setReceiverPaint} roles={roles}/><p>Inspection only; this surrounding surface is not saved.</p></details>
     <details><summary>Viewport</summary><ViewportSettings viewport={viewport} change={setViewport}/><p>Modal blocking applies inside the preview document. The outer settings remain inspection controls.</p></details>
    </details>
    <section className="surfaces-properties" aria-labelledby="surface-properties-title"><h2 id="surface-properties-title" ref={properties} tabIndex={-1}>{sections.find(([id])=>id===section)![1]}</h2>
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
     {section==='cursors'&&<CursorSettings policy={draft.surface} change={surface=>edit({surface})} roles={roles}/>}
     {section==='panel'&&<><p>The properties editor is the actual shared side panel, not a separate specimen renderer.</p><p>Use Edit panel properties in the workspace to open it and inspect its saved appearance.</p></>}
     {section==='modal'&&<><p>Open the shared modal to inspect its real header, body, footer and native blocking behaviour. Modal appearance controls are also available inside it.</p><ModalSettings policy={draft.surface.modal??defaultModalPolicy} change={modal=>edit({surface:{...draft.surface,modal}})} roles={roles}/></>}
     {(section==='resize'||section==='scrollbar-major'||section==='scrollbar-minor')&&<SurfaceInteractionSettings kind={section==='resize'?'resize':section==='scrollbar-major'?'major':'minor'} policy={draft.surface} change={surface=>edit({surface})} roles={roles}/>}
     {section==='menu'&&<><p>A static menu surface, not a popup interaction. This same recipe styles the catalogue menu.</p>{(['padding','gap'] as const).map(key=><SpacingChoice key={key} label={key==='padding'?'Menu padding':'Menu content gap'} value={(draft.surface.menu??defaultSurfaceMenuSpacing)[key]} change={value=>edit({surface:{...draft.surface,menu:{...(draft.surface.menu??defaultSurfaceMenuSpacing),[key]:value}}})}/>)}</>}
     {section==='card'&&<><p>A shared container, not a separate page-specific card renderer.</p>
       {(['padding','gap'] as const).map(key=><SpacingChoice key={key} label={key==='padding'?'Card padding':'Card content gap'} value={draft.surface.card[key]} change={value=>edit({surface:{...draft.surface,card:{...draft.surface.card,[key]:value}}})}/>)}
      <SurfaceColourSettings part="Object surface" policy={draft.surface.card} change={card=>edit({surface:{...draft.surface,card}})} roles={roles}/>
      <label>Card elevation<select value={draft.surface.card.shadow} onChange={e=>edit({surface:{...draft.surface,card:{...draft.surface.card,shadow:e.target.value as typeof draft.surface.card.shadow}}})}>{shadowPresets.map(s=><option key={s}>{s}</option>)}</select></label>
      <p>Text automatically uses the matching foreground role for the chosen surface.</p></>}
     {section!=='panel'&&<div className="surface-edit-actions"><Button variant="secondary" size="small" onClick={save}>Save to design</Button><Button variant="secondary" size="small" onClick={reset}>Reset draft</Button></div>}
     {section!=='panel'&&<p role="status">{notice||surfaces.notice||spacing.notice||shadows.notice||savedTypography.notice}</p>}
     <p className="surface-save-note">Spacing, surfaces and lighting save independently. Drafts are local; export uses saved settings. Theme, direction and guides never save here.</p>
    </section>
   </aside>
   <main ref={specimenRoot} id="surfaces-content" className="surfaces-main ds-scrollbar--major" tabIndex={-1} data-exact-viewport={viewport.enabled} data-ds-surfaces={JSON.stringify(surfaces.policy)} data-ds-layout-primitives={JSON.stringify(spacing.policy)} data-ds-shadow-policy={JSON.stringify(shadows.policy)}>
    {inspect(<div className="surface-specimens">
    <header className="surfaces-intro"><Text variant="eyebrow">Foundations / Edges / Depth</Text><Heading level={1}>{section==='background'?'Page background':'Spacing & surfaces'}</Heading><Text>{section==='background'?'A little atmosphere, with a clear place for the content. Try a solid colour, a subtle gradient or a repeating pattern.':'A common material language. Change a foundation, then see the same shared card and menu respond.'}</Text></header>
    {section==='spacing'&&<SpacingRoleSpecimen policy={draft.surface}/>}
    {section==='background'&&<PageBackgroundSpecimen guide={guide} edit={()=>{setOpen(true);requestAnimationFrame(()=>properties.current?.focus());}} cycleTheme={()=>setTheme(theme==='light'?'dark':theme==='dark'?'desert':'light')}/>}
    {section==='resize'&&<ResizeSurfaceSpecimen/>}
    {section==='modal'&&<ModalSurfaceSpecimen policy={draft.surface} change={surface=>edit({surface})} roles={roles} save={save} reset={reset} notice={notice} guide={guide} state={modalDemo} changeState={setModalDemo}/>}
    {section==='cursors'&&<CursorSpecimen policy={draft.surface} roles={roles}/>}
    {(section==='scrollbar-major'||section==='scrollbar-minor')&&<ScrollAreaSpecimen variant={section==='scrollbar-major'?'major':'minor'}/>}
    {section==='panel'&&<SidePanelLayout open={panelOpen} onOpenChange={setPanelOpen} title="Side panel properties" id="side-panel-properties" triggerRef={panelTrigger} panel={<>
     <PanelSettings policy={draft.surface.panel??defaultSidePanelPolicy} change={panel=>edit({surface:{...draft.surface,panel}})} roles={roles}/>
     <div className="surface-edit-actions"><Button variant="secondary" size="small" onClick={save}>Save to design</Button><Button variant="secondary" size="small" onClick={reset}>Reset draft</Button></div>
     <p role="status">{notice}</p><Text variant="helper">Drafts update this panel live. Save affects this design's surface settings; open state and specimen content never save.</Text>
    </>}>
     <Box padding={5} className="panel-workspace"><Surface as="article" className="panel-workspace-content"><Heading level={2}>A place for the details</Heading>
      <Text>Content sits on the shared surface, surrounded by the normal page background. The attached panel meets the page at its edge.</Text>
      <Button ref={panelTrigger} variant="secondary" aria-expanded={panelOpen} aria-controls="side-panel-properties" onClick={()=>setPanelOpen(true)}>Edit panel properties</Button>
      <label>Workspace note<input aria-label="Workspace note" type="text" value={workspaceNote} onChange={e=>setWorkspaceNote(e.target.value)}/></label>
      <Text variant="helper">Squeeze reserves page space. Non-modal overlay leaves the page interactive. Modal overlay blocks its preview document.</Text>
     </Surface></Box>
    </SidePanelLayout>}
    {section==='divider'&&dividerVariant==='menu'&&<section className="surface-divider-menu-demo" aria-label="Menu divider specimen"><Heading level={2}>Menu separation</Heading><Surface as="nav" variant="menu" tone="raised" aria-label="Example menu"><a className="ds-menu-link" href="#content-card-title">Overview</a>{dividerPreview('menu')}<a className="ds-menu-link" href="#surfaces-content">Activity</a></Surface></section>}
    {section==='menu'&&<Box display="grid" gap="contentGap">
     <Heading level={2}>In-page menu surface</Heading>
     <Surface as="nav" variant="menu" tone="raised" aria-label="Menu surface example"><a className="ds-menu-link" href="#content-card-title">Overview</a><a className="ds-menu-link" href="#surfaces-content">Activity</a></Surface>
     <Heading level={2}>Dropdown surface</Heading>
     <Text variant="helper">Shared by Simple Select, Simple Select — Thumbnail and the colour picker. This static example shows the header, scrolling body and footer; the consuming control owns popup interaction. Border width/style/colour come from Spacing &amp; Surfaces, not form-field borders. The popup boundary colour is contrast-protected against its surface.</Text>
     <DropdownSurface role="region" aria-label="Dropdown surface example" header={<Box padding="controlGap"><Text variant="helper">Optional header · search or context</Text></Box>} footer={<Box padding="controlGap"><Text variant="helper">Optional footer</Text></Box>}>
      <nav aria-label="Dropdown surface example links"><a className="ds-menu-link" href="#content-card-title">Overview</a><a className="ds-menu-link" href="#surfaces-content">Activity</a></nav>
     </DropdownSurface>
    </Box>}
    {section==='radius'&&<section className="surface-nesting-demo" aria-label="Nested corner radii"><Heading level={2}>Corners that follow their content</Heading><Text variant="helper">{draft.surface.nestedRadius?'Outer corners follow inner radius + padding + border.':'Uniform corners. Enable the nested rule to derive the outer radius.'}</Text><Surface nested className="surface-nesting-outer" tone="section"><Surface className="surface-nesting-inner" tone="raised"><Text>Inner radius: {draft.surface.radius}rem</Text><Text variant="helper">The outer padding and border form the gap between these corners.</Text></Surface></Surface></section>}
    {section!=='background'&&<section className="surface-card-example" aria-label="Content card example"><div className="surface-demo-toolbar"><Text variant="helper">Content card · <code>ds-surface--card</code></Text><Button variant="secondary" size="small" onClick={()=>{setOpen(true);choose('card');requestAnimationFrame(()=>properties.current?.focus());}}>Edit content card</Button></div>
    <section aria-label="Surface preview" className="surface-receiver" style={{backgroundColor:receiverColours.paint,color:receiverColours.ink,'--ds-shadow-receiver':receiverColours.paint} as CSSProperties} data-show-boxes={guide}>
     <Surface as="article" className="surface-card-demo" aria-labelledby="content-card-title"><Text variant="eyebrow">A place for what comes next</Text><Heading level={2} id="content-card-title">Good ideas need a little room.</Heading><Text>Bring the useful details together. A clear edge, a comfortable rhythm and the right amount of depth give content a place without competing with it.</Text>{dividerPreview(dividerVariant)}<Grid gap={4}><GridItem span={{initial:24,md:12}}><Text variant="helper">One shared structure</Text><Text>Spacing follows the selected scale. Colours and readable typography come from your design.</Text></GridItem><GridItem span={{initial:24,md:12}}><Text variant="helper">Room to adapt</Text><Text>The same content reflows on mobile and follows the reading direction without changing its order.</Text></GridItem></Grid><Text variant="caption">This card grows with its content; it has no fixed height.</Text></Surface>
    </section>
    {section==='shadow'&&<section className="surface-elevations" aria-label="Shadow classes">{shadowPresets.map(preset=><Button key={preset} variant="secondary" aria-pressed={draft.surface.card.shadow===preset} onClick={()=>edit({surface:{...draft.surface,card:{...draft.surface.card,shadow:preset}}})}><span className={'surface-elevation-chip '+shadowClass(preset)}>{preset}</span></Button>)}</section>}</section>}
    </div>)}
    <SurfaceReference input={{section,surfaces:draft.surface,spacing:draft.spacing,shadow:draft.shadow,dividerVariant,dividerWeight,labelled}} root={specimenRoot} revision={JSON.stringify({viewport,theme,direction,panelOpen,modalDemo,receiverPaint,design})} roles={roles}/>
   </main>
  </div></ActionsScope></ShadowScope></SurfacesScope></LayoutPrimitivesScope></ColourScope></div>
 </DesignProvider>;
}
