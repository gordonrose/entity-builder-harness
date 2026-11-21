import {useHeaderClearance} from '../inspection/useHeaderClearance';
import {previewSaveScope} from '../saved-design-events';
import {useMemo,useRef,useState,useEffect,type CSSProperties} from "react";
import {DesignProvider,typographyCalibrations,artDirection} from "@kanbien/design-catalogue";
import {layoutProfiles,resolveLayoutTreatment} from "@kanbien/design-catalogue/layouts";
import {colourCatalogue,resolveColourSelection,availableColourThemes,colourways} from "@kanbien/design-catalogue/colour";
import {ActionsScope,ShadowScope,Button,Link,defineRuntimePageLayout,PageLayoutScope,PageSection,PageCard,Grid,GridItem,Heading,Text,Quote,useDesignSettings} from "@kanbien/design-system";
import {ColourScope} from "@kanbien/design-system/colour/react";
import {defineRuntimeColour,defineRuntimeColourway,resolveRuntimeColours,resolveColourway,colourwayThemes,colourwayEngineVersion,isThemedPolicy,hexColour,type HexColour,type ColourTheme} from "@kanbien/design-system/colour";
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {browserSession,loadSessionColours,sessionColourDefinition,validateSessionColours} from '../colour-session';
import {loadSessionTypography,resolveTypographyFonts} from '../typography-session';
import {typographyExperimentStyles} from '../typography/font-choices';
import {PreviewNavigation} from "../inspection/PreviewNavigation";
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import {usePreviewActions} from '../inspection/usePreviewActions';
import {usePreviewShadows} from '../inspection/usePreviewShadows';
import {ColourControls} from "../inspection/ColourControls";
import fontLicensesUrl from "@kanbien/design-catalogue/font-licenses.txt?url";
import "./colour-workbench.css";
import "./showcase.css";
import {FieldsScope} from '@kanbien/design-system';
import {usePreviewFields} from '../inspection/usePreviewFields';
import {ProjectForm} from '../specimens/ProjectForm';
import './fields.css';
export function ShowcasePage(){
 const {registry,design,selectDesign,notice:designNotice,template}=usePreviewDesign();
 const imported=useDesignSettings(),productTemplate=!!template&&imported?.origin==='product';
 const saveScope=previewSaveScope(imported);
 const actions=usePreviewActions(registry.productId,design),shadows=usePreviewShadows(registry.productId,design);
 const fields=usePreviewFields();
 const header=useRef<HTMLElement>(null),root=useRef<HTMLDivElement>(null);
 const notes=useRef<HTMLTextAreaElement>(null),[noteMessage,setNoteMessage]=useState('');
 const [open,setOpen]=useState(true),[directionId,setDirection]=useState("neutral"),[variant,setVariant]=useState("campaign"),[pairingChoice,setPairing]=useState("neutral"),[recipeId,setRecipe]=useState("neutral--slate-copper"),[primary,setPrimary]=useState<HexColour>("#2563EB"),[secondary,setSecondary]=useState<HexColour|null>(null),[themeChoice,setTheme]=useState<ColourTheme>("light");
 const saved=useMemo(()=>{
  const session=loadSessionColours(browserSession(),registry.productId,design,saveScope),source=productTemplate?template.authoring.colours:null;
  return {...session,value:session.value??(source?validateSessionColours({schema:'kanbien.preview-colours/v1',productId:registry.productId,designId:design,...source,theme:template!.colours?.selection.theme??'light'},registry.productId,design):null),template:!session.value&&!!source};
 },[registry.productId,design,productTemplate,template,saveScope]);
 useEffect(()=>{setPairing(imported?.settings.authoring.calibration??'neutral');},[design,imported?.settings.id]);
 const [catalogueOverride,setCatalogueOverride]=useState(false),[localPrimary,setLocalPrimary]=useState<HexColour|null>(null),[localTheme,setLocalTheme]=useState<ColourTheme|null>(null);
 const sessionActive=!!saved.value&&!catalogueOverride;
 const resetSaved=()=>{setCatalogueOverride(false);setLocalPrimary(null);setLocalTheme(null);};
 const sessionDefinition=useMemo(()=>sessionActive&&saved.value?sessionColourDefinition(saved.value,localPrimary??saved.value.primary):null,[sessionActive,saved.value,localPrimary]);
 const savedTypography=useMemo(()=>loadSessionTypography(browserSession(),registry.productId,design,saveScope),[registry.productId,design,saveScope]);
 const [typographyCatalogue,setTypographyCatalogue]=useState(false),[localPairing,setLocalPairing]=useState<string|null>(null);
 const typographyActive=!!savedTypography.value&&!typographyCatalogue;
 const resetTypography=()=>{setTypographyCatalogue(false);setLocalPairing(null);};
 const direction=layoutProfiles.find(d=>d.id===directionId)!,anchor=typographyActive?typographyCalibrations.find(d=>d.id===savedTypography.value!.direction)!:typographyCalibrations.find(d=>d.pairings.some(p=>p.id===pairingChoice))??typographyCalibrations.find(d=>d.id===directionId)!;
 const pairing=anchor.pairings.find(p=>p.id===(typographyActive?(localPairing??savedTypography.value!.pairing):pairingChoice))??anchor.pairings[0]!;
 const typographyStyles=useMemo(()=>typographyExperimentStyles(typographyActive&&savedTypography.value&&!localPairing?resolveTypographyFonts(savedTypography.value):{}),[typographyActive,savedTypography.value,localPairing]);
 const authored=colourways.find(c=>c.colourway.id===recipeId);
 const colourDirection=colourCatalogue.directions.find(d=>d.direction===directionId)!,themes=sessionActive||authored?colourwayThemes:availableColourThemes(directionId,recipeId),requestedTheme=sessionActive?(localTheme??saved.value!.theme):themeChoice,theme=themes.includes(requestedTheme)?requestedTheme:"light";
 const layout=useMemo(()=>resolveLayoutTreatment({direction:directionId,variant,overrides:{}}),[directionId,variant]);
 const generated=useMemo(()=>authored?null:resolveColourSelection(directionId,recipeId,{primary,secondary,theme}),[authored,directionId,recipeId,primary,secondary,theme]);
 const colours=useMemo(()=>sessionDefinition?resolveColourway(theme,sessionDefinition.colourway):authored?resolveColourway(theme,authored.colourway):generated!,[sessionDefinition,authored,theme,generated]);
 const layoutDefinition=useMemo(()=>defineRuntimePageLayout({schema:"kanbien.runtime-page-layout/v1",productId:registry.productId,designId:design,direction:directionId,variant,policy:layout.policy}),[registry.productId,design,directionId,variant,layout]);
 const colourDefinition=useMemo(()=>{if(sessionDefinition)return defineRuntimeColourway({...sessionDefinition,selection:{theme}});if(authored)return defineRuntimeColourway({schema:"kanbien.runtime-colourway/v1",productId:registry.productId,designId:design,recipe:recipeId,recipeVersion:1,engineVersion:colourwayEngineVersion,selection:{theme},colourway:authored.colourway});const result=generated!;return defineRuntimeColour({schema:isThemedPolicy(result.policy)?result.policy.schema==="kanbien.colour-policy/v6"?"kanbien.runtime-colour/v5":"kanbien.runtime-colour/v4":"kanbien.runtime-colour/v3",productId:registry.productId,designId:design,recipe:recipeId,recipeVersion:4,engineVersion:result.engineVersion,selection:result.selection,policy:result.policy});},[sessionDefinition,authored,theme,generated,registry.productId,design,recipeId]);
 const changeDirection=(id:string)=>{const next=typographyCalibrations.find(d=>d.id===id);if(!next||!layoutProfiles.some(d=>d.id===id))return;setDirection(id);setPairing(next.pairings[0]!.id);setRecipe(id==="neutral"?"neutral--slate-copper":id+"--"+(recipeId.endsWith("--slate-copper")?"near-white":recipeId.split("--")[1]));};
 useHeaderClearance(root,header,"--showcase-header-height");
 return <div ref={root} style={resolveRuntimeColours(colourDefinition,theme).variables as CSSProperties} className={"showcase-workbench"+(open?"":" showcase-workbench--closed")}>
  <PreviewDocumentScrollbar/>
  <a className="showcase-skip" href="#showcase-content">Skip to showcase</a>
  <header ref={header} className="showcase-header"><strong>Design catalogue · Showcase</strong><PreviewNavigation/><button type="button" aria-expanded={open} aria-controls="showcase-settings" onClick={()=>setOpen(!open)}>{open?"Hide settings":"Show settings"}</button></header>
  <aside className="showcase-sidebar ds-scrollbar--minor" id="showcase-settings" aria-label="Showcase settings" hidden={!open}>
   <label>Design system<select value={design} onChange={e=>{selectDesign(e.target.value);resetSaved();resetTypography();}}>{registry.designs.map(d=><option key={d.id} value={d.id}>{d.label}</option>)}</select></label>
   <p><a href="/typography">Edit typography</a> · <a href="/colour">Edit colours</a> · <a href="/colour/named-colours">Named colours</a></p>
   {(saved.notice||designNotice)&&<p role="status">{saved.notice||designNotice}</p>}
   {(actions.notice||shadows.notice)&&<p role="status">{actions.notice||shadows.notice}</p>}
   {saved.value&&<><label>Colour source<select value={sessionActive?'saved':'catalogue'} onChange={e=>setCatalogueOverride(e.target.value==='catalogue')}><option value="saved">{saved.template?'Design template palette':'Saved composer palette'}</option><option value="catalogue">Direction-led catalogue palette</option></select></label><button type="button" onClick={resetSaved}>Reset to saved colours</button></>}
   {savedTypography.notice&&<p role="status">{savedTypography.notice}</p>}
   {savedTypography.value&&<><label>Typography source<select value={typographyActive?'saved':'catalogue'} onChange={e=>setTypographyCatalogue(e.target.value==='catalogue')}><option value="saved">Saved typography</option><option value="catalogue">Direction-led catalogue pairing</option></select></label><button type="button" onClick={resetTypography}>Reset to saved typography</button></>}
   <label>Layout variant<select value={variant} onChange={e=>setVariant(e.target.value)}>{direction.variants.map(v=><option key={v.id} value={v.id}>{v.label}</option>)}</select></label>
   <label>Font pairing<select value={pairing.id} onChange={e=>{if(typographyActive)setLocalPairing(e.target.value);else setPairing(e.target.value);}}>{anchor.pairings.map(p=><option key={p.id} value={p.id}>{p.label}</option>)}</select></label>
   {typographyActive&&<p className="colour-note">Typography: {anchor.label}. {localPairing?'Local pairing override; role-font alternatives are cleared.':'Saved pairing and role-font choices applied.'} Colour/layout direction changes leave this choice intact; Reset restores the saved typography.</p>}
   {sessionActive?<>
    <label>Reference direction<select value={directionId} onChange={e=>changeDirection(e.target.value)}>{layoutProfiles.map(d=><option key={d.id} value={d.id}>{artDirection.references.find(r=>r.id===d.id)?.label??d.id}</option>)}</select></label>
    <label>Primary colour<input type="color" value={localPrimary??saved.value!.primary} onChange={e=>setLocalPrimary(hexColour(e.target.value))}/></label><code>{localPrimary??saved.value!.primary}</code>
    <label>Theme<select value={theme} onChange={e=>{const value=colourwayThemes.find(t=>t===e.target.value);if(value)setLocalTheme(value);}}>{colourwayThemes.map(t=><option key={t} value={t}>{t==='light'?'Default':t==='dark'?'Dark':'Desert'}</option>)}</select></label>
    <p className="colour-note">Your saved palette stays applied while typography and layout change. Primary/theme edits here are page-local; Reset restores the saved version. These colours are not automatically matched to the direction.</p>
   </>:<ColourControls direction={colourDirection} recipe={recipeId} primary={primary} secondary={secondary} onDirection={changeDirection} onRecipe={setRecipe} onPrimary={setPrimary} onSecondary={setSecondary} theme={theme} themes={themes} onTheme={setTheme} includeLegacy={false} completeChoices={colourways.filter(c=>c.colourway.direction===directionId).map(c=>({id:c.colourway.id,label:c.label}))} fixed={!!authored}/>}
   <details className="colour-disclosure"><summary>Direction and rationale</summary><p>{direction.intent}</p><p>{layout.rationale}</p><p>{pairing.rationale}</p>{!sessionActive&&authored&&<><p>{authored.intent}</p><p>{authored.usage}</p></>}<p>Proposed creative treatments, not measured audience perception. This page keeps the same content as the design changes.</p></details>
   <details className="colour-disclosure"><summary>Applied configuration</summary><dl>{Object.entries(layout.policy).filter(([key])=>key!=="schema").map(([key,value])=><div key={key}><dt>{key}</dt><dd>{typeof value==="object"?value.percent+"svh minimum, growing with content":value}</dd></div>)}</dl>{sessionActive?<p>Saved composer palette for {design}; {theme} theme. Local overrides do not change the saved baseline.</p>:authored?<p>Complete colourway {authored.label}: literal {theme} roles retained.</p>:<p>Primary request {primary} → {colours.resolved.primary}. Palette {colours.mapping?.family.id}.</p>}<p>Sidebar edits are not saved to product sources.</p><a href={fontLicensesUrl}>Bundled font licences</a></details>
  </aside>
  <main id="showcase-content" tabIndex={-1} className="showcase-main ds-scrollbar--major" aria-label="Combined design showcase" data-ds-field-policy={JSON.stringify(fields.policy)}>
   <DesignProvider design={design} calibration={pairing.id}>
    <div data-testid="showcase-typography-scope" style={typographyStyles as CSSProperties}>
    <ColourScope definition={colourDefinition} settings={productTemplate?'local':undefined}>
     <ShadowScope policy={shadows.policy} settings="local"><ActionsScope policy={actions.policy} settings="local">
     <FieldsScope policy={fields.policy} settings="local"><PageLayoutScope definition={layoutDefinition} composition="story">
      <PageSection variant="hero" className="ds-colour-banner" aria-labelledby="showcase-title">
       <Text variant="eyebrow">Field notes / Working together</Text>
       <Heading level={1} variant="banner" id="showcase-title">Make room for possibility.</Heading>
       <Text variant="subtitle">Bring your ideas together. Find a clear next step. Build something worth sharing.</Text>
      </PageSection>
      <PageSection variant="intro" width="reading" aria-labelledby="showcase-story">
       <Text variant="eyebrow"><span className="ds-page-tag ds-colour-accent-subtle">A considered beginning</span></Text><Heading level={2} id="showcase-story">A clearer starting point.</Heading>
       <Text>Some ideas arrive fully formed. Most need a place to grow. Bring the questions, the half-finished sketches and the things you have not quite found words for.</Text>
       <Text>A shared direction gives those pieces a rhythm. It makes the important things easier to find, without asking every part of the page to compete for attention.</Text>
       <Quote>Make space for the work that matters—and for the people doing it.</Quote>
       <nav className="ds-page-actions" aria-label="Explore the story"><Link variant="primary" href="#showcase-notes">Explore an idea</Link><Link variant="secondary" href="#showcase-principles">See how it works</Link></nav>
      </PageSection>
      <PageSection className="ds-colour-section" aria-labelledby="showcase-principles">
       <Heading level={2} id="showcase-principles">A shared structure. Room for character.</Heading>
       <Grid composition="three">{[
        ["01 / Gather","Start with what you know","Keep useful ideas together, whether they are a sentence, a sketch or a question worth asking."],
        ["02 / Shape","Find a clearer direction","Notice the connections. Give the promising pieces enough room to become something more."],
        ["03 / Share","Make the next step possible","Bring others into the conversation. A small, considered step is often enough to get moving."]
       ].map(([eyebrow,title,body])=><GridItem key={eyebrow}><PageCard className="ds-colour-raised"><Text variant="eyebrow">{eyebrow}</Text><Heading level={3}>{title}</Heading><Text>{body}</Text><Text variant="helper"><a href="#showcase-notes">Explore the next step</a></Text></PageCard></GridItem>)}</Grid>
      </PageSection>
      <PageSection aria-labelledby="showcase-next">
       <Grid composition="main-sidebar"><GridItem><Heading level={2} id="showcase-next">A little room for the unexpected.</Heading><Text>Consistency does not have to mean sameness. A familiar structure can carry a quiet voice, a bold statement or a sense of another time.</Text><Text>Keep the reading comfortable. Let the opening set the mood. Give the details a clear place in the story.</Text><Text className="ds-colour-muted">The words stay the same here. Typography, colour relationships and spatial rhythm tell the story differently.</Text></GridItem>
       <GridItem><PageCard className="ds-colour-raised" id="showcase-notes"><Heading level={3}>What would you make room for?</Heading><Text variant="helper"><label htmlFor="showcase-note">Your notes</label></Text><textarea ref={notes} className="ds-colour-input" id="showcase-note" rows={4} defaultValue="An idea worth exploring."/><div className="ds-page-actions"><Button variant="secondary" onClick={()=>{if(notes.current){notes.current.value='';notes.current.focus();setNoteMessage('Notes cleared.');}}}>Clear notes</Button></div><Text variant="caption" role="status">{noteMessage||'Your note stays here while you explore. Nothing is submitted or saved.'}</Text></PageCard></GridItem></Grid>
      </PageSection>
      <PageSection width="reading" className="ds-colour-raised"><ProjectForm/>{fields.notice&&<p role="status">{fields.notice}</p>}</PageSection>
      <PageSection variant="closing" width="reading"><footer><Text variant="caption">One shared system. Many possible expressions.</Text><Text variant="helper">English / Latin-script reference content. Layouts and pairings are proposed creative directions, not accessibility certification.</Text></footer></PageSection>
     </PageLayoutScope></FieldsScope>
     </ActionsScope></ShadowScope>
    </ColourScope>
    </div>
   </DesignProvider>
  </main>
 </div>;
}
