import {useHeaderClearance} from '../inspection/useHeaderClearance';
import {previewSaveScope} from '../saved-design-events';
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode, type CSSProperties } from "react";
import {PageContainer,Grid,GridItem,Heading,Text,List,ListItem,Quote,Code,useDesignSettings,type HeadingLevel,type TypographyRole} from "@kanbien/design-system";
import {artDirection,typographyCalibrations,fontCurations,bundledFontFamilies,DesignProvider,type DesignId,type TypographyCalibrationId} from "@kanbien/design-catalogue";

import { FontLoadingStatus } from "../inspection/FontLoadingStatus";
import { PreviewNavigation } from "../inspection/PreviewNavigation";
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import fontLicensesUrl from "@kanbien/design-catalogue/font-licenses.txt?url";
import "./typography-workbench.css";
import {eligibilityRole,typographyExperimentStyles,type RoleFontExperiment,type EditableRole,type Experiments} from '../typography/font-choices';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {browserSession} from '../colour-session';
import {loadSessionTypography,saveSessionTypography,typographyDraft,resolveTypographyFonts} from '../typography-session';

const FontPersonalityInspector = lazy(() => import("./FontPersonalityInspector").then(module => ({default:module.FontPersonalityInspector})));

const FontCandidatesView = lazy(() => import("./FontCandidatesView").then(module => ({default:module.FontCandidatesView})));
const RoleFontMenu = lazy(() => import("../inspection/RoleFontMenu").then(module => ({default:module.RoleFontMenu})));

type Axis = typeof artDirection.axes[number];
type Anchor = typeof typographyCalibrations[number];
type Calibration = Anchor["pairings"][number];
interface ExperimentControls {
  calibration:Calibration;direction:string;experiments:Experiments;conditioned:boolean;
  onExperiment:(role:EditableRole,font:RoleFontExperiment|undefined)=>void;
}
function RoleSample({ label, role, calibration, direction, experiments, conditioned, onExperiment, treatment, children }: ExperimentControls & {
  label: string; role?:EditableRole; treatment: TypographyCalibrationId; children: ReactNode;
}) {
  const element = useRef<HTMLElement>(null);
  const hasMenu=role&&(!role.startsWith("heading-")||role==="heading-1");
  const experiment=role?experiments[role]:undefined;
  const [metrics, setMetrics] = useState("");
  useEffect(() => {
    const update = () => {
      const text = element.current?.querySelector(".ds-type");
      if (!text) return;
      const css = getComputedStyle(text);
      const family = css.fontFamily.split(",")[0]!.trim().replace(/^["']|["']$/g, "");
      const next = family + " · " + css.fontSize + " · " + css.fontWeight + (css.fontStyle === "normal" ? "" : " · " + css.fontStyle);
      setMetrics(previous => previous === next ? previous : next);
    };
    update();
    const observer = new ResizeObserver(update);
    if (element.current) observer.observe(element.current);
    return () => observer.disconnect();
  }, [treatment,experiment]);
  return <section className="type-workbench-row" aria-label={label + " specimen"} ref={element}>
    <div className="type-workbench-row-heading">
      <div className="type-workbench-label"><span>{label}{experiment?" · experimenting":""}</span><small data-testid={"metrics-" + label.toLowerCase().replaceAll(" ", "-")}>{metrics}</small></div>
      {hasMenu&&<Suspense fallback={<span className="type-workbench-font-nav" aria-busy="true">
        <button type="button" disabled aria-label={"Previous "+label+" font"}>‹</button>
        <button type="button" disabled aria-label={"Next "+label+" font"}>›</button>
      </span>}>
      <RoleFontMenu key={treatment} label={label} role={eligibilityRole(role)} direction={direction}
        starting={calibration.roles[eligibilityRole(role)]} current={experiment} conditioned={conditioned} onChange={font=>onExperiment(role,font)}/>
      </Suspense>}
    </div>
    {children}
  </section>;
}
function ListBranch({ kind, depth = 1, limit }: { kind: "ordered" | "unordered"; depth?: number; limit: number }) {
  return <List kind={kind}><ListItem>Level {depth} — a considered first step
    {depth < limit && <ListBranch kind={kind} depth={depth + 1} limit={limit} />}
  </ListItem><ListItem>Another point of view</ListItem></List>;
}
function TypographySheet({ calibration,direction,experiments,conditioned,onExperiment,design }: ExperimentControls & {design:DesignId}) {
  const row = { treatment: calibration.id,calibration,direction,experiments,conditioned,onExperiment };
  const styles=typographyExperimentStyles(experiments);
  return <DesignProvider design={design} calibration={calibration.id} data-testid="typography-sheet">
    <div className="type-workbench-experiment-scope" style={styles as CSSProperties}>
    <PageContainer width="wide"><Grid composition="single"><GridItem>
      <RoleSample {...row} role="banner" label="Banner"><Heading level={2} variant="banner">Make room for what matters.</Heading></RoleSample>
      <RoleSample {...row} role="eyebrow" label="Eyebrow"><Text variant="eyebrow">A fresh perspective / Issue 01</Text></RoleSample>
      <RoleSample {...row} role="paragraph" label="Paragraph"><Text>Bring your ideas together, understand the options and decide what comes next.
        A considered design gives every word a purpose: a distinctive voice when it needs to stand out,
        and a quieter companion when it needs to be read. The words stay the same as you explore each direction.</Text></RoleSample>
      <section className="type-workbench-lists" aria-label="Two-column list specimens">
        <Grid composition="two">
          <GridItem><h2 className="type-workbench-section-label">Ordered list</h2>
            <p className="type-workbench-note">Number → letter → roman numeral. Two repeating cycles.</p>
            <div data-testid="workbench-ordered-list"><ListBranch kind="ordered" limit={6} /></div>
          </GridItem>
          <GridItem><h2 className="type-workbench-section-label">Unordered list</h2>
            <p className="type-workbench-note">Filled circle → hollow circle → filled square → hollow square. Two repeating cycles.</p>
            <div data-testid="workbench-unordered-list"><ListBranch kind="unordered" limit={8} /></div>
          </GridItem>
        </Grid>
      </section>
      <RoleSample {...row} role="quote" label="Quote"><Quote>“Personality should invite you into the story. Readability should let you stay.”</Quote></RoleSample>
      <RoleSample {...row} label="Code"><Code block label="Typography configuration example">{'const design = {\n  tracks: 24,\n  typography: "a shared structure, a distinct voice"\n};'}</Code></RoleSample>
      <RoleSample {...row} role="caption" label="Caption"><Text variant="caption">Figure 01. One shared system, {typographyCalibrations.length} proposed directions.</Text></RoleSample>
      <RoleSample {...row} role="helper" label="Helper text"><Text variant="helper">Project name · INV-017 · 1,024.50 · I l 1 O 0</Text></RoleSample>
      <section aria-label="Heading hierarchy" className="type-workbench-headings">
        <RoleSample {...row} role="title" label="Title"><Heading level={1} variant="title">Good ideas deserve a place to grow.</Heading></RoleSample>
        <RoleSample {...row} role="subtitle" label="Subtitle"><Text variant="subtitle">Bring clarity to the everyday, and character to the moments that count.</Text></RoleSample>
        {([1, 2, 3, 4, 5, 6] as HeadingLevel[]).map(level => <RoleSample {...row} key={level} role={"heading-"+level as EditableRole} label={"Heading " + level}>
          <Heading level={level}>Heading {level} — A considered next step</Heading>
        </RoleSample>)}
      </section>
      <RoleSample {...row} role="paragraph" label="Inline styling"><Text data-testid="workbench-inline-styles">
        A paragraph can give <strong>bold emphasis</strong> to an important idea, add <em>italic emphasis</em>,
        show <s>strikethrough text</s> that is no longer current, or use <u>underlined text</u>.
        It can <mark>highlight a useful detail</mark>, show <del>removed wording</del> and <ins>inserted wording</ins>,
        or refer to <Code>inline code</Code>. Details can be <sup>superscript</sup> or <sub>subscript</sub> without changing the reading voice.
      </Text></RoleSample>
    </GridItem></Grid></PageContainer>
    </div>
  </DesignProvider>;
}
export function TypographyWorkbenchPage() {
  const context=usePreviewDesign();
  return <TypographyWorkbench key={context.design} context={context}/>;
}
function TypographyWorkbench({context}:{context:ReturnType<typeof usePreviewDesign>}) {
  const imported=useDesignSettings();
  const {registry,design,selectDesign,notice:designNotice,template}=context;
  const saveScope=previewSaveScope(imported);
  const loaded=useMemo(()=>loadSessionTypography(browserSession(),registry.productId,design,saveScope),[registry.productId,design,saveScope]);
  const [saved,setSaved]=useState(loaded.value),[notice,setNotice]=useState(loaded.notice);
  const [view, setView] = useState<"pairings" | "fonts" | "candidates">(() => {
    const requested = new URLSearchParams(window.location.search).get("view");
    return requested === "fonts" || requested === "candidates" ? requested : "pairings";
  });
  const requested = new URLSearchParams(window.location.search);
  const explicit=requested.has("direction")||requested.has("pairing");
  const initialAnchor = typographyCalibrations.find(anchor => anchor.id === (requested.get("direction")??saved?.direction)) ?? typographyCalibrations[0]!;
  const [selected, setSelected] = useState<Anchor["id"]>(initialAnchor.id);
  const [pairingIndex, setPairingIndex] = useState(() => Math.max(0,initialAnchor.pairings.findIndex(pairing=>pairing.id===(requested.get("pairing")??(!explicit?saved?.pairing:undefined)))));
  const [menuOpen, setMenuOpen] = useState(true);
  const [experiments,setExperiments]=useState<Experiments>(()=>saved&&!explicit?resolveTypographyFonts(saved):{});
  const [conditioned,setConditioned]=useState(!explicit&&!!saved?.conditioned);
  useEffect(()=>{
    setSaved(loaded.value);
    if(loaded.value&&!explicit){
      const restored=loaded.value,anchor=typographyCalibrations.find(d=>d.id===restored.direction)!;
      setSelected(anchor.id);setPairingIndex(anchor.pairings.findIndex(p=>p.id===restored.pairing));setExperiments(resolveTypographyFonts(restored));setConditioned(restored.conditioned);return;
    }
    if(!imported||imported.origin==='product'&&explicit)return;
    const id=imported.settings.authoring.calibration,anchor=typographyCalibrations.find(d=>d.pairings.some(p=>p.id===id));
    if(anchor){setSelected(anchor.id);setPairingIndex(anchor.pairings.findIndex(p=>p.id===id));}
    setExperiments({});setConditioned(false);setNotice(loaded.notice||(imported.origin==='product'?'Design template typography applied. Selecting another pairing or role font creates a local override.':'Imported resolved typography applied. Selecting another pairing or role font creates a local override.'));
  },[imported?.settings.id,imported?.revision,imported?.origin]);
  const calibration = typographyCalibrations.find(item => item.id === selected)!;
  const pairing = calibration.pairings[pairingIndex]!;
  function saveTypography(){
    try{
      const next=saveSessionTypography(browserSession(),typographyDraft(registry.productId,design,selected,pairing.id,conditioned,experiments),registry.productId,design,previewSaveScope(imported));
      setSaved(next);setNotice('Typography saved for this design in this tab session. Open Showcase to combine it with colours and layout.');
    }catch{setNotice('Typography could not be saved. Check session storage and eligible font choices; the previous saved version is unchanged.');}
  }
  function resetTypography(){
    if(!saved)return;
    const anchor=typographyCalibrations.find(d=>d.id===saved.direction)!;
    setSelected(anchor.id);setPairingIndex(anchor.pairings.findIndex(p=>p.id===saved.pairing));
    setExperiments(resolveTypographyFonts(saved));setConditioned(saved.conditioned);setNotice('Restored saved typography.');
  }
  function chooseDirection(id: Anchor["id"]) { setSelected(id); setPairingIndex(0);setExperiments({});setConditioned(false); }
  function changeExperiment(role:EditableRole,font:RoleFontExperiment|undefined) {
    setExperiments(previous=>{
      const next={...previous};
      const roles:EditableRole[]=role==="heading-1"?["heading-1","heading-2","heading-3","heading-4","heading-5","heading-6"]:[role];
      for(const target of roles){if(font)next[target]=font;else delete next[target];}return next;
    });
  }
  const reference = artDirection.references.find(item => item.id === selected)!;
  const requests = [...Object.values(pairing.roles),...Object.values(experiments)].map(face => ({
    family: face.family, label: face.family, weight: face.weight, style: face.style,
  }));
  function changeAxis(axis: Axis, value: number) {
    if (value === 1) { chooseDirection("neutral"); return; }
    const position = axis.positions[value === 0 ? 0 : 4]!.id;
    const next = artDirection.references.find(item => item.spectra[axis.id] === position)!;
    chooseDirection(next.id as Anchor["id"]);
  }
  const chromeRef=useRef<HTMLDivElement>(null),headerRef=useRef<HTMLElement>(null);
  useHeaderClearance(chromeRef,headerRef,"--type-header-height");
  return <div ref={chromeRef} className="type-workbench">
    <PreviewDocumentScrollbar/>
    <header ref={headerRef} className="type-workbench-header">
      <div className="type-workbench-title"><span className="type-workbench-monogram" aria-hidden="true">K</span>
        <div><h1>Typography</h1><span>{bundledFontFamilies.length} families / {typographyCalibrations.length} directions / {typographyCalibrations.reduce((total, entry) => total + entry.pairings.length, 0)} pairings</span></div>
      </div>
      <PreviewNavigation />
      <button type="button" className="type-workbench-toggle" aria-expanded={menuOpen} aria-controls="typography-sidebar"
        onClick={() => setMenuOpen(open => !open)}>{menuOpen ? "Hide settings" : "Show settings"}</button>
    </header>
    <div className={"type-workbench-layout" + (menuOpen ? "" : " type-workbench-layout--closed")}>
      <aside id="typography-sidebar" className="type-workbench-sidebar ds-scrollbar--minor" aria-label="Typography settings" hidden={!menuOpen}>
        <p className="type-workbench-kicker">Explore the voice</p>
        <label className="type-workbench-select-label" htmlFor="typography-view">Typography view</label>
        <select id="typography-view" value={view} onChange={event => setView(event.target.value === "fonts" || event.target.value === "candidates" ? event.target.value : "pairings")}>
          <option value="pairings">Coordinated pairings</option><option value="candidates">Font candidates</option><option value="fonts">Font assessments</option>
        </select>
        <p hidden={view !== "fonts"} className="type-workbench-note">Inspect one family and its {artDirection.axes.length * 2} independent match ratings. Ratings do not automatically choose pairings.</p>
        <div hidden={view !== "pairings"}>
        <label className="type-workbench-select-label" htmlFor="typography-design">Design system</label>
        <select id="typography-design" value={design} onChange={e=>selectDesign(e.target.value)}>{registry.designs.map(d=><option key={d.id} value={d.id}>{d.label}</option>)}</select>
        <button type="button" className="type-workbench-reset" onClick={saveTypography}>Save typography to this design</button>
        <button type="button" className="type-workbench-reset" disabled={!saved} onClick={resetTypography}>Reset to saved typography</button>
        <p className="type-workbench-note"><a href="/showcase">View with colours and layout</a></p>
        <p role="status" data-testid="typography-save-status" className="type-workbench-note">{notice||designNotice||'Save retains the pairing and role-font choices for this design in this tab session.'}</p>
        <label className="type-workbench-select-label" htmlFor="typography-direction">Reference direction</label>
        <select id="typography-direction" value={selected} onChange={event => chooseDirection(event.target.value as Anchor["id"])}>
          {typographyCalibrations.map(item => <option key={item.id} value={item.id}>
            {artDirection.references.find(ref => ref.id === item.id)!.label} — {item.label}
          </option>)}
        </select>
        <label className="type-workbench-select-label type-workbench-pairing-label" htmlFor="typography-pairing">Font pairing</label>
        <select id="typography-pairing" value={pairingIndex} onChange={event => {
          const index=Number(event.target.value);
          if (Number.isInteger(index) && index>=0 && index<calibration.pairings.length) {setPairingIndex(index);setExperiments({});setConditioned(false);}
        }}>
          {calibration.pairings.map((choice,index) => <option key={choice.id} value={index}>{index === 0 ? "Original reference — " : ""}{choice.label}</option>)}
        </select>
        <button type="button" className="type-workbench-reset" onClick={() => chooseDirection("neutral")}>Reset to neutral</button>
        <details className="type-workbench-details" data-testid="spectra-panel"><summary>Visual spectra</summary>
        <fieldset className="type-workbench-spectra"><legend>Spectrum positions</legend>
          <p className="type-workbench-note">One extreme at a time. The other {artDirection.axes.length - 1} spectra stay neutral.</p>
          {artDirection.axes.map(axis => {
            const position = reference.spectra[axis.id];
            const left = axis.positions[0]!.id;
            const right = axis.positions[4]!.id;
            const value = position === left ? 0 : position === right ? 2 : 1;
            return <div className="type-workbench-axis" key={axis.id}>
              <label htmlFor={"spectrum-" + axis.id}>{axis.label}</label>
              <input id={"spectrum-" + axis.id} type="range" min={0} max={2} step={1} value={value}
                aria-valuetext={value === 1 ? "Neutral" : position}
                onChange={event => changeAxis(axis, Number(event.target.value))} />
              <div className="type-workbench-axis-ends" aria-hidden="true"><span>{left}</span><span>{right}</span></div>
            </div>;
          })}
        </fieldset>
        </details>
        <details className="type-workbench-details"><summary>Direction &amp; rationale</summary>
          <label className="type-workbench-font-condition"><input type="checkbox" checked={conditioned} onChange={event=>{
            setConditioned(event.target.checked);if(!event.target.checked&&experiments.banner?.restricted)changeExperiment("banner",undefined);
          }}/> Include restricted short-large display fonts</label>
          <p className="type-workbench-note">Applies only to Banner alternatives; exact native-instance and direction-fit checks still apply.
            Arrows cycle through eligible fonts and the starting pairing. Heading 1 changes all six heading levels.
            Paragraph also changes both lists and Inline styling. Font size and leading stay at the starting settings.</p>
          <dl>{Object.entries(experiments).filter(([role])=>!role.startsWith("heading-")||role==="heading-1").map(([role,font])=>
            <div key={role}><dt>{role} / {font.family}{font.restricted?" — restricted display":""}</dt><dd>{font.reason}</dd></div>)}</dl>
          <p>{reference.intent}</p><p>{pairing.rationale}</p><p><strong>Watch for:</strong> {pairing.watchFor}</p>
          <dl>{Object.entries(pairing.roles).map(([role, face]) => <div key={role}><dt>{role} / {face.family}</dt><dd>{face.reason}{"usage" in face && " Short-large display only; not unrestricted role support."}</dd></div>)}</dl>
          <p>{reference.reviewQuestion}</p>
        </details>
        <details className="type-workbench-details"><summary>About these fonts</summary>
          {fontCurations.filter(font => Object.values(pairing.roles).some(role => role.font === font.id)).map(font => <section key={font.id}>
            <h2>{bundledFontFamilies.find(f => f.id === font.id)!.label}</h2><p>{font.description}</p>
            <p>{font.features.join(" / ")}</p><p><strong>Limits:</strong> {font.limitations}</p>
            <p>Suggested companions: {font.companions.map(id => bundledFontFamilies.find(f => f.id === id)!.label).join(", ")}.</p>
          </section>)}
          {!fontCurations.some(font => Object.values(pairing.roles).some(role => role.font === font.id)) && <p>This original pairing uses the preceding catalogue; its role-specific reasons are in Direction &amp; rationale.</p>}
        </details>
        <details className="type-workbench-details"><summary>Shared expression rules</summary>
          {artDirection.rolePolicies.map(policy => <section key={policy.id}><h2>{policy.label}</h2><p>{policy.purpose}</p></section>)}
          <p>English / Latin specimens. Reading and interface text remain functional even when display becomes expressive.</p>
        </details>
        <p className="type-workbench-note">{typographyCalibrations.length} proposed directions—not all mixed or leaning combinations. Saving retains a session baseline, not approval or product source changes.</p>
        </div>
      </aside>
      <main id="typography-content" className="type-workbench-main ds-scrollbar--major">
        {view === "candidates" ? <Suspense fallback={<p role="status">Loading font candidates…</p>}><FontCandidatesView /></Suspense> : view === "fonts" ? <Suspense fallback={<p role="status">Loading font assessments…</p>}><FontPersonalityInspector /></Suspense> : <>
        <div className="type-workbench-sheet-heading">
          <div><span className="type-workbench-kicker">Typography specimen</span><h2 data-testid="selected-direction">{reference.label}</h2><p>{pairing.label}</p></div>
          <span className="type-workbench-status">Proposed / not yet approved</span>
        </div>
        <FontLoadingStatus requests={requests} testId="workbench-font-status" />
        {Object.keys(experiments).length>0&&<div className="type-workbench-experiment-notice" data-testid="font-experiment-notice">
          <p>Role-font alternatives applied / not independently approved</p>
          <button type="button" onClick={()=>{setExperiments({});setConditioned(false);}}>Restore starting pairing</button>
        </div>}
        <TypographySheet design={design} calibration={pairing} direction={selected} experiments={experiments} conditioned={conditioned} onExperiment={changeExperiment}/>
        <footer className="type-workbench-footer">Same content. Shared 24-track structure. Different typographic character.
          {" "}<a href={fontLicensesUrl}>Font licences &amp; notices</a>
        </footer>
        </>}
      </main>
    </div>
  </div>;
}
