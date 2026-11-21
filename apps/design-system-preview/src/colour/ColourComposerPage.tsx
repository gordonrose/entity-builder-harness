import {useHeaderClearance} from '../inspection/useHeaderClearance';
import {useEffect,useMemo,useRef,useState} from 'react';
import {generateColourCandidates,resolveComposerPreview,secondaryRelationship,accentRelationship,composerRoleSources,composerRoleVariants,type HueFamily,type ComposerRole,type ComposerVariant,type ComposerTreatments,type ColourRelationship} from '@kanbien/colour-catalogue';
import {hexColour,colourRoles,resolveRuntimeColours,composerRoleTones,composerToneBase,type ColourRole,type HexColour,type ColourTheme,type ComposerToneTreatment} from '@kanbien/design-system/colour';
import {AppliedColourTones} from './AppliedColourTones';
import {composerGroups,type ComposerAnchor} from './composer-groups';
import {ColourViewNavigation} from './ColourViewNavigation';
import {browserSession,saveSessionColours,type SessionColours} from '../colour-session';
import type {ReactNode,CSSProperties} from 'react';
import {useDesignSettings,type DesignSettings} from '@kanbien/design-system';
import {sessionColourDefinition} from '../colour-session';
import {PreviewNavigation} from '../inspection/PreviewNavigation';
import {previewSaveScope} from '../saved-design-events';
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import {ColourRelationshipPanel} from './ColourRelationshipPanel';
import {ColourPairInspector} from './ColourPairInspector';
import {ColourSpecimen} from './ColourSpecimen';
import './colour-workbench.css';
import './colour-composer.css';

type Stage='secondary'|'accent';
const appliedRoles=colourRoles;
export function ColourComposerPage({initial,saved:initialSaved,designControls,initialNotice,productName,preferSaved=false}:{initial:SessionColours;saved:SessionColours|null;designControls:ReactNode;initialNotice:string;productName:string;preferSaved?:boolean}){
 const imported=useDesignSettings();
 const [saved,setSaved]=useState(initialSaved);
 const [open,setOpen]=useState(true),[panel,setPanel]=useState<ComposerAnchor|ColourRole|null>(null);
 const [theme,setTheme]=useState<ColourTheme>(initial.theme);
 const [treatments,setTreatments]=useState<Readonly<Record<ColourTheme,ComposerTreatments>>>(initial.treatments);
 const activeRole=panel&&(colourRoles as readonly string[]).includes(panel)?panel as ColourRole:null;
 const recipeRole=activeRole&&Object.hasOwn(composerRoleSources,activeRole)?activeRole as ComposerRole:null;
 const [primary,setPrimary]=useState(initial.primary),[draft,setDraft]=useState<string>(initial.primary),[secondary,setSecondary]=useState(initial.secondary),[accent,setAccent]=useState(initial.accent);
 const [neutral,setNeutral]=useState<HexColour|undefined>(initial.neutral),[neutralDraft,setNeutralDraft]=useState<string>(initial.neutral??'#808080');
 const [error,setError]=useState(''),[notice,setNotice]=useState(initialNotice);
 const [options,setOptions]=useState<Record<Stage,ColourRelationship>>({secondary:{...secondaryRelationship},accent:{...accentRelationship}});
 const [families,setFamilies]=useState<Record<Stage,HueFamily|null>>({secondary:null,accent:null});
 const importedBaseline=useRef('');
 useEffect(()=>{
  setSaved(initialSaved);
  if(preferSaved&&initialSaved){
   importedBaseline.current='';setPrimary(initialSaved.primary);setDraft(initialSaved.primary);setSecondary(initialSaved.secondary);setAccent(initialSaved.accent);setNeutral(initialSaved.neutral);setNeutralDraft(initialSaved.neutral??'#808080');setTreatments(initialSaved.treatments);setTheme(initialSaved.theme);setPanel(null);return;
  }
  const definition=imported?.settings.colours;if(!definition){importedBaseline.current='';return;}
  const theme=definition.selection.theme,roles=resolveRuntimeColours(definition,theme).roles;
  const source:NonNullable<DesignSettings['authoring']['colours']>=imported.settings.authoring.colours??{primary:roles['action.primary.background'],secondary:roles['action.secondary.background'],accent:roles['accent.background'],treatments:{light:{},dark:{},desert:{}}};
  importedBaseline.current=JSON.stringify(source);setPrimary(source.primary);setDraft(source.primary);setSecondary(source.secondary);setAccent(source.accent);setNeutral(source.neutral);setNeutralDraft(source.neutral??'#808080');setTreatments(source.treatments);setTheme(theme);setPanel(null);
 },[imported?.settings.id,imported?.revision,imported?.origin]);
 const authoring={primary,secondary,accent,...(neutral?{neutral}:{}),treatments};
 const draftSettings:SessionColours={schema:initial.schema,productId:initial.productId,designId:initial.designId,...authoring,theme};
 const importedUnedited=!!imported?.settings.colours&&JSON.stringify(authoring)===importedBaseline.current;
 const generation=useMemo(()=>{
  if(panel!=='secondary'&&panel!=='accent')return {result:null,error:''};
  try{return {result:generateColourCandidates(primary,panel==='accent'?secondary:null,options[panel],families[panel]),error:''};}
  catch{return {result:null,error:'Check the relationship values and their allowed ranges.'};}
 },[panel,primary,secondary,options,families]);
 const primaryButton=useRef<HTMLButtonElement>(null),secondaryButton=useRef<HTMLButtonElement>(null),accentButton=useRef<HTMLButtonElement>(null),neutralButton=useRef<HTMLButtonElement>(null),primaryInput=useRef<HTMLInputElement>(null);
 const appliedButtons=useRef<Partial<Record<ColourRole,HTMLButtonElement|null>>>({}),roleHeading=useRef<HTMLHeadingElement>(null);
 const panelTrigger=useRef<HTMLButtonElement|null>(null);
 useEffect(()=>{if(panel==='primary'||panel==='neutral')primaryInput.current?.focus();},[panel]);
 useEffect(()=>{if(activeRole)roleHeading.current?.focus();},[activeRole]);
 const result=useMemo(()=>importedUnedited?{...resolveRuntimeColours(imported!.settings.colours!,theme),selection:{primary,secondary,theme}}:resolveComposerPreview(primary,secondary,accent,theme,treatments[theme],neutral),[importedUnedited,imported,primary,secondary,accent,neutral,theme,treatments]);
 const variants=useMemo(()=>recipeRole?composerRoleVariants(primary,secondary,accent,theme,recipeRole,treatments[theme],neutral):[],[primary,secondary,accent,neutral,theme,recipeRole,treatments]);
 const toneScales=useMemo(()=>Object.fromEntries(appliedRoles.map(role=>[role,composerRoleTones(primary,secondary,accent,theme,role,treatments[theme],neutral)])) as Record<ColourRole,ReturnType<typeof composerRoleTones>>,[primary,secondary,accent,neutral,theme,treatments]);
 const closePanel=()=>{const previous=panel;setPanel(null);if(panelTrigger.current?.isConnected)panelTrigger.current.focus();else if(activeRole)appliedButtons.current[activeRole]?.focus();else (previous==='primary'?primaryButton:previous==='secondary'?secondaryButton:previous==='neutral'?neutralButton:accentButton).current?.focus();};
 const chooseVariant=(variant:ComposerVariant|null)=>{if(!activeRole)return;const next={...treatments[theme]};if(variant)next[activeRole]=variant;else delete next[activeRole];try{resolveComposerPreview(primary,secondary,accent,theme,next,neutral);setTreatments(previous=>({...previous,[theme]:next}));setNotice(`${activeRole}: ${variant?'source-relative variant applied':'theme default restored'}.`);}catch{setNotice('That treatment conflicts with another role’s tone adjustment. Colours are unchanged.');}};
 const chooseTone=(role:ColourRole,steps:number)=>{
  const base=composerToneBase(treatments[theme][role]),next={...treatments[theme]};
  if(steps===0){if(base==='default')delete next[role];else next[role]=base;}
  else next[role]={kind:'tone',base,steps} satisfies ComposerToneTreatment;
  try{resolveComposerPreview(primary,secondary,accent,theme,next,neutral);setTreatments(previous=>({...previous,[theme]:next}));setNotice(`${role}: ${steps===0?'original tone restored':`${Math.abs(steps)} step${Math.abs(steps)===1?'':'s'} ${steps>0?'lighter':'darker'}`}. Live preview updated; Save colours to retain it.`);}
  catch{setNotice('That tone cannot be applied with the current contrast and theme limits. Your colours are unchanged.');}
 };
 const validateAnchors=(p:string,s:string,a:string,n:HexColour|undefined=neutral)=>{for(const selectedTheme of ['light','dark','desert'] as const)resolveComposerPreview(p,s,a,selectedTheme,treatments[selectedTheme],n);};
 const applyNeutral=()=>{try{const value=neutralDraft.trim(),next=hexColour(value.startsWith('#')?value:'#'+value);try{validateAnchors(primary,secondary,accent,next);}catch{setError('This Neutral conflicts with a tone adjustment. Restore the affected original tone first.');return;}setNeutral(next);setNeutralDraft(next);setError('');setNotice('Neutral applied to page/raised surfaces, reading text and control edges. Save colours to retain it.');}catch{setError('Enter a six-digit HEX colour, for example #808080.');}};
 const clearNeutral=()=>{try{for(const selectedTheme of ['light','dark','desert'] as const)resolveComposerPreview(primary,secondary,accent,selectedTheme,treatments[selectedTheme]);setNeutral(undefined);setNeutralDraft('#808080');setError('');setNotice('Theme Neutral defaults restored.');}catch{setError('Restore the affected tone adjustments before returning to theme Neutral defaults.');}};
 const applyPrimary=()=>{try{
  const next=hexColour(draft.trim().startsWith('#')?draft.trim():'#'+draft.trim());
  try{validateAnchors(next,secondary,accent);}catch{setError('This colour conflicts with a saved tone adjustment. Restore the affected role’s original tone before changing the source.');return;}
  setPrimary(next);setDraft(next);setError('');
  setNotice('Primary applied. Candidates update automatically; existing companions remain until you select replacements.');
 }catch{setError('Enter a six-digit HEX colour, for example #EB7E00.');}};
 const changeOptions=(value:ColourRelationship)=>{if(panel!=='secondary'&&panel!=='accent')return;setOptions(previous=>({...previous,[panel]:value}));};
 const choose=(hex:string)=>{const value=hexColour(hex);try{validateAnchors(primary,panel==='secondary'?value:secondary,panel==='accent'?value:accent);}catch{setNotice('That source conflicts with a tone adjustment. Restore the affected role’s original tone first. Colours are unchanged.');return;}if(panel==='secondary'){setSecondary(value);setNotice('Secondary selected. Accent retained; its candidates now use this pair.');}else{setAccent(value);setNotice('Accent selected. Live specimen updated.');}};
 const openPanel=(stage:ComposerAnchor|ColourRole,trigger?:HTMLButtonElement)=>{panelTrigger.current=trigger??null;setOpen(true);setPanel(stage);setError('');};
 const save=()=>{try{const value=saveSessionColours(browserSession(),draftSettings,initial.productId,initial.designId,previewSaveScope(imported));setSaved(value);setNotice('Colours saved to this design for this tab session. Open Showcase to see them with typography and layout.');}catch(error){setNotice(error instanceof Error?error.message:'Colours could not be saved.');}};
 const reset=()=>{if(!saved)return;setPrimary(saved.primary);setDraft(saved.primary);setSecondary(saved.secondary);setAccent(saved.accent);setNeutral(saved.neutral);setNeutralDraft(saved.neutral??'#808080');setTheme(saved.theme);setTreatments(saved.treatments);setError('');setNotice('Saved session colours restored.');};
 const anchorValues={primary,secondary,accent,neutral:neutral??'#808080'},anchorRefs={primary:primaryButton,secondary:secondaryButton,accent:accentButton,neutral:neutralButton};
 const sourceName=recipeRole?(neutral&&(recipeRole==='surface.page'||recipeRole==='surface.raised')?'neutral':composerRoleSources[recipeRole]):null;
 const chromeRef=useRef<HTMLDivElement>(null),headerRef=useRef<HTMLElement>(null);
 useHeaderClearance(chromeRef,headerRef,'--colour-header-height');
 return <div ref={chromeRef} style={result.variables as CSSProperties} className={`colour-workbench colour-composer${open?'':' colour-workbench--closed'}${panel?' colour-composer--editing':''}`}>
  <PreviewDocumentScrollbar/>
  <a href="#colour-content" className="colour-skip">Skip to colour specimen</a>
  <header ref={headerRef} className="colour-header"><div><strong>{productName}</strong><span>Colour composer</span></div><PreviewNavigation/><button type="button" aria-expanded={open} aria-controls="composer-settings" onClick={()=>{if(open)setPanel(null);setOpen(!open);}}>{open?'Hide':'Show'} settings</button></header>
  <aside className="colour-sidebar ds-scrollbar--minor" id="composer-settings" aria-label="Composer settings" hidden={!open}>
   <ColourViewNavigation/>
   {designControls}
   <button type="button" onClick={save}>Save colours to this design</button>
   <button type="button" disabled={!saved} onClick={reset}>Reset to saved colours</button>
   <div className="composer-selections">
    {(['primary','secondary','accent','neutral'] as const).map(stage=>{const name=stage[0]!.toUpperCase()+stage.slice(1),hex=anchorValues[stage];return <button type="button" key={stage} ref={anchorRefs[stage]} className="composer-selection" aria-label={stage==='neutral'?undefined:`${name} ${hex} — edit ${stage==='primary'?'colour':'relationship'}`} aria-expanded={panel===stage} aria-controls="composer-relationship-panel" onClick={()=>openPanel(stage)}><span style={{backgroundColor:hex}} aria-hidden="true"/><span><strong>{name}</strong><code>{hex}</code>{stage==='neutral'&&!neutral&&<small>Theme default · not overridden</small>}</span></button>;})}
   </div>
   <label className="composer-theme">Theme<select value={theme} onChange={e=>setTheme(e.target.value as ColourTheme)}><option value="light">Default</option><option value="dark">Dark</option><option value="desert">Desert</option></select></label>
   <p className="colour-note">Click a colour to edit it. Themes preserve your palette selection. {theme==='dark'?'Dark uses near-black, palette-tinted reading surfaces and hero.':theme==='desert'?'Desert uses warm sand reading surfaces.':'Default uses pale tints and neutral whites.'} Applied colours below can use source-relative variants, stored separately for each theme.</p>
   <p className="colour-note">Save sets the selected design’s baseline for this tab session, across preview pages and refreshes. Unsaved edits stay here. Repository defaults are never changed.</p>
  </aside>
  {activeRole?<aside id="composer-relationship-panel" className="composer-panel ds-scrollbar--minor" aria-labelledby="composer-role-title" onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();closePanel();}}}>
   <div className="composer-panel-heading"><h2 id="composer-role-title" ref={roleHeading} tabIndex={-1}>{activeRole}</h2><button type="button" onClick={closePanel} aria-label="Close relationship panel">Close</button></div>
   <p>Source: <strong>{sourceName??'Resolved theme assignment'}</strong> <code>{sourceName?anchorValues[sourceName]:toneScales[activeRole].original}</code></p>
   <p className="colour-note">Variants follow this source when it changes. Theme limits keep reading surfaces readable{theme==='dark'?' and near-black':theme==='desert'?' and warm/light':''}. Only this role and its paired text change. Reset restores the theme’s original treatment, which may be neutral rather than source-tinted.</p>
   <p>Current: <code>{result.roles[activeRole]}</code> · {composerToneBase(treatments[theme][activeRole])==='default'?'Theme default':composerToneBase(treatments[theme][activeRole])}</p>
   <AppliedColourTones role={activeRole} current={result.roles[activeRole]} scale={toneScales[activeRole]} onTone={steps=>chooseTone(activeRole,steps)}/>
   <button type="button" onClick={()=>chooseVariant(null)} disabled={!treatments[theme][activeRole]}>Reset to theme default</button>
   {recipeRole&&<div className="composer-candidates composer-role-candidates" aria-label="Applied colour variants">
    {variants.map(variant=><button type="button" key={variant.id} aria-pressed={composerToneBase(treatments[theme][activeRole])===variant.id} onClick={()=>chooseVariant(variant.id)}><span className="composer-candidate-colour" style={{backgroundColor:variant.hex}} aria-hidden="true"/><strong>{variant.label}</strong><code>{variant.hex}</code></button>)}
   </div>}
   <p className="colour-note">{recipeRole?`${variants.length} source variants. `:''}Tone choices are checked against the current theme and text/control contrast rules. Adjustments are for this preview session only.</p>
  </aside>:(panel==='primary'||panel==='neutral')?<aside id="composer-relationship-panel" className="composer-panel ds-scrollbar--minor" aria-labelledby="composer-primary-title" onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();closePanel();}}}>
   <div className="composer-panel-heading"><h2 id="composer-primary-title">{panel==='neutral'?'Neutral':'Primary'} colour</h2><button type="button" onClick={closePanel} aria-label="Close relationship panel">Close</button></div>
   {panel==='neutral'&&<p className="colour-note">Neutral supplies a restrained tint to page/raised surfaces, reading text and control edges. Default stays light, Dark stays near-black, and Desert retains warm reading surfaces. Leaving Neutral unset preserves the existing theme.</p>}
   <form className="composer-primary" onSubmit={e=>{e.preventDefault();panel==='neutral'?applyNeutral():applyPrimary();}} noValidate>
    <label htmlFor="composer-primary">{panel==='neutral'?'Neutral':'Primary'} HEX</label><input ref={primaryInput} id="composer-primary" type="text" value={panel==='neutral'?neutralDraft:draft} spellCheck={false} autoComplete="off" aria-invalid={!!error} aria-describedby={error?'composer-primary-error':undefined} onChange={e=>{panel==='neutral'?setNeutralDraft(e.target.value):setDraft(e.target.value);setError('');}}/>
    <button type="submit">Apply {panel==='neutral'?'neutral':'primary'}</button>{error&&<p id="composer-primary-error" role="alert">{error}</p>}
    {panel==='neutral'&&<button type="button" onClick={clearNeutral} disabled={!neutral}>Use theme Neutral default</button>}
   </form>
  </aside>:(panel==='secondary'||panel==='accent')&&<ColourRelationshipPanel key={panel} stage={panel} primary={primary} secondary={secondary} selected={panel==='secondary'?secondary:accent} options={options[panel]} family={families[panel]} onFamily={family=>setFamilies(previous=>({...previous,[panel]:family}))} result={generation.result} error={generation.error} onChange={changeOptions} onSelect={choose} onClose={closePanel}/>}
  <main id="colour-content" className="colour-main" tabIndex={-1} data-ds-composer-source={JSON.stringify(importedUnedited?imported!.settings.authoring.colours:authoring)} data-ds-colour-definition={JSON.stringify(importedUnedited?{...imported!.settings.colours!,selection:{...imported!.settings.colours!.selection,theme}}:sessionColourDefinition(draftSettings))}>
   <div className="colour-page-heading"><div><p className="colour-kicker">Colour / compose</p><h1>Build a colour relationship</h1></div></div>
   <p role="status" className="composer-notice">{notice||'Set a primary, explore secondary relationships, then choose an accent against both colours.'}</p>
   <ColourSpecimen result={result} accentEmphasis/>
   <section id="colour-families" className="colour-families" aria-labelledby="composer-surfaces"><h2 id="composer-surfaces">Applied colours</h2><p>Source families first, then the backgrounds, surfaces, statuses and text that use them. Choose a tone to preview an adjustment for this theme, then Save colours to retain it.</p><p className="colour-note">One step changes OKLCH lightness by 0.04. ● marks Original; ✓ marks the applied tone. × tones are unavailable because of contrast or theme limits. Lightness is capped at black and white; some tones need reduced chroma to fit sRGB.</p>
   <nav className="composer-group-links" aria-label="Applied colour groups">{composerGroups.map(group=><a key={group.id} href={`#composer-group-${group.id}`}>{group.title}</a>)}</nav>
   {composerGroups.map(group=><section key={group.id} id={`composer-group-${group.id}`} className="composer-colour-group" aria-labelledby={`composer-group-title-${group.id}`}>
    <h3 id={`composer-group-title-${group.id}`}>{group.title}</h3>
    {group.anchor&&<button type="button" className="composer-source-card" aria-expanded={panel===group.anchor} aria-controls="composer-relationship-panel" onClick={event=>openPanel(group.anchor!,event.currentTarget)}><span className="composer-source-chip" style={{backgroundColor:anchorValues[group.anchor]}} aria-hidden="true"/><span><strong>{group.title} source</strong><code>{anchorValues[group.anchor]}</code>{group.anchor==='neutral'&&!neutral&&<small>Theme default · not overridden</small>}</span><span className="composer-source-edit">Edit source</span></button>}
    <div className="composer-applied">{group.roles.map(role=><article className="composer-applied-role" key={role} aria-label={`${role} applied colour`}>
     <button className="composer-applied-assigned" type="button" ref={node=>{appliedButtons.current[role]=node;}} aria-label={`${role} ${result.roles[role]} — edit variants`} aria-expanded={activeRole===role} aria-controls="composer-relationship-panel" onClick={()=>openPanel(role)}><span style={{backgroundColor:result.roles[role]}} aria-hidden="true"/><span><strong>{role}</strong><code>{result.roles[role]}</code></span></button>
     <AppliedColourTones role={role} current={result.roles[role]} scale={toneScales[role]} onTone={steps=>chooseTone(role,steps)}/>
    </article>)}</div>
   </section>)}</section>
   <details className="colour-disclosure"><summary>Text and control contrast checks</summary><ColourPairInspector result={result}/></details>
  </main>
 </div>;
}
