import {useEffect,useMemo,useRef,useState} from "react";
import {DesignBundleWorkspace,DesignBundleControls} from '@kanbien/design-system/bundles/react';
import '@kanbien/design-system/bundles/styles.css';
import {defineDesignRegistry,DesignProvider,Grid,GridItem,useDesignSettings,type DesignRegistry} from "@kanbien/design-system";
import {defineRuntimeColour,defineRuntimeColourway,hexColour,resolveRuntimeColours,resolveComposerPreview,ColourInputError,isThemedPolicy,type RuntimeColourDefinition,type HexColour,type ColourTheme} from "@kanbien/design-system/colour";
import {ColourScope} from "@kanbien/design-system/colour/react";
import {BrochureArticle} from "./BrochureArticle";
import {BrochureHero} from "./BrochureHero";
import {BrochureExportSource} from './BrochureExportSource';

export interface DesignSystemBrochureProps {readonly registry:DesignRegistry;readonly productName:string;readonly fontLicensesUrl:string;readonly colourDefinitions?:readonly RuntimeColourDefinition[]}
const noColours:readonly RuntimeColourDefinition[]=[];
export function DesignSystemBrochure(props:DesignSystemBrochureProps){
 const [choice,setChoice]=useState(props.registry.defaultDesign);
 const selected=props.registry.designs.some(d=>d.id===choice)?choice:props.registry.defaultDesign;
 return <DesignBundleWorkspace source={{productId:props.registry.productId,designId:selected}}><BrochureContent {...props} selected={selected} selectDesign={setChoice}/></DesignBundleWorkspace>;
}
function BrochureContent({registry:input,productName,fontLicensesUrl,colourDefinitions=noColours,selected,selectDesign}:DesignSystemBrochureProps&{selected:string;selectDesign:(id:string)=>void}) {
 const imported=useDesignSettings();
 const registry=useMemo(()=>defineDesignRegistry(input),[input]);
 const colours=useMemo(()=>{
  if(!Array.isArray(colourDefinitions)||colourDefinitions.length>registry.designs.length)throw new ColourInputError();
  const definitions=new Map<string,RuntimeColourDefinition>();
  for(const value of colourDefinitions){const definition=defineRuntimeColour(value);
   if(definition.productId!==registry.productId||!registry.designs.some(d=>d.id===definition.designId)||definitions.has(definition.designId))throw new ColourInputError();
   definitions.set(definition.designId,definition);
  }return definitions;
 },[colourDefinitions,registry]);
 const [primaries,setPrimaries]=useState<ReadonlyMap<string,HexColour>>(()=>new Map());
 const [themes,setThemes]=useState<ReadonlyMap<string,ColourTheme>>(()=>new Map());
 const [open,setOpen]=useState(true);
 const shellRef=useRef<HTMLDivElement>(null),headerRef=useRef<HTMLElement>(null);
 useEffect(()=>{
  const shell=shellRef.current,header=headerRef.current;
  if(!shell||!header)return;
  const measure=()=>shell.style.setProperty("--brochure-header-offset",`${Math.ceil(header.getBoundingClientRect().height)+16}px`);
  measure();const observer=new ResizeObserver(measure);observer.observe(header);
  return()=>observer.disconnect();
 },[]);
 const colour=imported?.settings.colours??colours.get(selected);
 const supportedThemes:readonly ColourTheme[]=colour?.schema==='kanbien.runtime-colourway/v1'?["light","dark","desert"]:colour&&isThemedPolicy(colour.policy)?(colour.policy.schema==="kanbien.colour-policy/v6"?["light","dark","desert"]:["light","dark"]):["light"];
 const supportsThemes=supportedThemes.length>1,theme=supportsThemes?(themes.get(selected)??colour!.selection.theme):"light";
 const authoring=imported?.settings.authoring.colours;
 const primary=primaries.get(selected)??(colour?.schema==='kanbien.runtime-colourway/v1'?authoring?.primary??colour.colourway.themes[theme]['action.primary.background']:colour?.selection.primary);
 const canEditPrimary=!!colour&&(colour.schema!=='kanbien.runtime-colourway/v1'||!!authoring);
 const definition=useMemo(()=>{
  if(!colour||colour.schema!=='kanbien.runtime-colourway/v1'||!authoring||!primaries.has(selected))return colour;
  return defineRuntimeColourway({...colour,selection:{theme},colourway:{...colour.colourway,themes:Object.fromEntries((['light','dark','desert']as const).map(t=>[t,resolveComposerPreview(primary!,authoring.secondary,authoring.accent,t,authoring.treatments[t]).roles]))}});
 },[colour,authoring,primaries,selected,theme,primary]);
 const colourResult=useMemo(()=>definition?resolveRuntimeColours(definition,theme,definition.schema==='kanbien.runtime-colourway/v1'?undefined:primaries.get(selected)):null,[definition,primaries,selected,theme]);
 useEffect(()=>{setPrimaries(new Map());setThemes(new Map());},[imported?.settings.id,imported?.revision]);
 const content=<main className="brochure-content ds-colour" id="brochure-content" tabIndex={-1}>
  <Grid>
   <GridItem><BrochureHero sized={!!registry.designs.find(d=>d.id===selected)?.regions?.hero}/></GridItem>
   <GridItem><BrochureArticle productName={productName}/></GridItem>
   <GridItem><footer className="brochure-legal"><a href={fontLicensesUrl}>Font licences and notices</a></footer></GridItem>
  </Grid>
 </main>;
 return <div ref={shellRef} className={"brochure-shell"+(open?"":" brochure-shell--closed")}>
  <a className="brochure-skip-link" href="#brochure-content">Skip to article</a>
  <header ref={headerRef} className="brochure-header"><div><strong>{productName}</strong><span>Design-system brochure</span></div>
   <DesignBundleControls licenceUrl={fontLicensesUrl}/>
   <button type="button" aria-expanded={open} aria-controls="brochure-settings" onClick={()=>setOpen(!open)}>{open?"Hide settings":"Show settings"}</button>
  </header>
  <aside id="brochure-settings" className="brochure-settings" aria-label="Brochure settings" hidden={!open}>
   <h2>Design settings</h2>
   <label htmlFor="brochure-design">Design system</label>
   <select id="brochure-design" value={selected} onChange={event=>selectDesign(event.target.value)}>
    {registry.designs.map(design=><option key={design.id} value={design.id}>{design.label}</option>)}
   </select>
   <p className="brochure-note">Product-owned designs. Shared components.</p>
   <label htmlFor="brochure-colour">Primary colour</label>
   <div className="brochure-primary-control"><input id="brochure-colour" type="color" value={primary??"#000000"} disabled={!canEditPrimary}
    aria-describedby="brochure-colour-value brochure-colour-note" onChange={event=>{const value=hexColour(event.target.value);setPrimaries(current=>new Map(current).set(selected,value));}}/>
    <span id="brochure-colour-value">{primary??"Not configured"}</span>
    <button type="button" disabled={!primaries.has(selected)} onClick={()=>setPrimaries(current=>{const next=new Map(current);next.delete(selected);return next;})}>Reset primary colour</button>
   </div>
   {colourResult&&<output id="brochure-resolved-colour" className="brochure-colour-resolution" aria-live="polite">
    <span>Resolved primary <strong>{colourResult.resolved.primary}</strong></span>
    <span>{colourResult.mapping?.family.label??(colour?.schema==='kanbien.runtime-colourway/v1'?`Imported palette: ${imported?.settings.name??colour.colourway.id}`:"Legacy colour policy")}</span>
    <span className="brochure-note">{colour?.schema==='kanbien.runtime-colourway/v1'?"Uses the imported palette. Primary edits preserve its saved secondary, accent and surface relationships.":"The picker keeps your requested colour. This design applies its accepted palette."}</span>
   </output>}
   <p className="brochure-note" id="brochure-colour-note">{colour?`Changes stay in this page; reset restores ${imported?.settings.colours?'the imported preset':'the product default'}.`:"This design has no runtime colour configuration."}</p>
   <label htmlFor="brochure-theme">Theme</label>
   <select id="brochure-theme" disabled={!supportsThemes} value={theme} aria-describedby="brochure-theme-note" onChange={event=>{const value=supportedThemes.find(t=>t===event.target.value);if(value)setThemes(current=>new Map(current).set(selected,value));}}>
    {supportedThemes.map(t=><option key={t} value={t}>{t==="light"?"Default":t==="dark"?"Dark":"Desert"}</option>)}
   </select>
   <p className="brochure-note" id="brochure-theme-note">{supportsThemes?"Supported themes. Your primary request, typography and article stay unchanged.":"This design currently supplies its default appearance only."}{colour?.schema==='kanbien.runtime-colourway/v1'&&!authoring?' This imported palette has resolved colours only; edit its anchors in the composer to create new relationships.':''}</p>
   <fieldset disabled><legend>Not supported yet</legend>
    <label htmlFor="brochure-direction">Text direction</label><select id="brochure-direction"><option>LTR / RTL — not supported yet</option></select>
    <label htmlFor="brochure-viewport">Viewport preview</label><select id="brochure-viewport"><option>Desktop / mobile — not supported yet</option></select>
   </fieldset>
   <p className="brochure-note">This settings panel uses temporary app-local controls. The page beside it uses the shared design system.</p>
  </aside>
  <DesignProvider registry={registry} design={selected} className="brochure-stage ds-colour" data-testid="brochure-design-scope">
   {definition?<ColourScope definition={definition} {...(definition.schema!=='kanbien.runtime-colourway/v1'&&primaries.has(selected)?{primary:primaries.get(selected)!}:{})} theme={theme} data-ds-composer-source={authoring?JSON.stringify({...authoring,primary:primary??authoring.primary}):undefined} className="brochure-canvas" data-testid="brochure-colour-scope">{content}</ColourScope>:content}
  </DesignProvider>
  <BrochureExportSource registry={registry} design={selected} colours={colour??null}/>
 </div>;
}
