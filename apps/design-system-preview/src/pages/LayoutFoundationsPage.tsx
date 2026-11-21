import {useHeaderClearance} from '../inspection/useHeaderClearance';
import {useEffect, useRef, useState} from "react";
import {useCatalogueDefaultDesign} from "@kanbien/design-catalogue";
import {PreviewControls, type PreviewSettings} from "../inspection/PreviewControls";
import {PreviewNavigation} from "../inspection/PreviewNavigation";
import {RegionSizingControls, type RegionPreviewSettings} from "../inspection/RegionSizingControls";
import {RegionSizingSpecimen, type RegionMeasurements} from "../specimens/RegionSizingSpecimen";
import {useDesignRegistry,useDesignSettings,validateShellLayout} from "@kanbien/design-system";
import {normaliseShellEdit} from "../inspection/shellEditing";
import {ShellControls,type ShellPreviewSettings} from "../inspection/ShellControls";
import {ShellSpecimen} from "../specimens/ShellSpecimen";
import {LayoutPrimitivesSettings,LayoutPrimitivesSpecimen,useLayoutPrimitivesLab,useLayoutLabColour} from '../inspection/LayoutPrimitivesLab';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import "./layout-workbench.css";
import "./region-sizing.css";
import "./shell-lab.css";

export function LayoutFoundationsPage({legacyDesignControls=false}:{legacyDesignControls?:boolean}={}) {
  const primitives=useLayoutPrimitivesLab();
  const labColours=useLayoutLabColour();
  const [open, setOpen] = useState(true);
  const [region, setRegion] = useState<RegionPreviewSettings>({template:"hero-half-screen",simulate:false,width:1280,height:640,percent:null,sizeRem:null});
  const [metrics, setMetrics] = useState<RegionMeasurements|null>(null);
  const defaultDesign = useCatalogueDefaultDesign();
  const registry=useDesignRegistry()!;
  const imported=useDesignSettings(),presetVersion=imported?imported.settings.id+':'+imported.revision:'product-defaults';
  const [specimen,setSpecimen]=useState(new URLSearchParams(location.search).get("layout")==="shell"?"shell":new URLSearchParams(location.search).get("layout")==="primitives"?"primitives":"regions");
  const [shell,setShell]=useState<ShellPreviewSettings>({template:"dashboard",policy:registry.designs.find(d=>d.id===defaultDesign)!.shells!.dashboard!});
  const [settings, setSettings] = useState<PreviewSettings>({design:defaultDesign,composition:"three",width:"full",placement:"center",available:1920,overlay:false,enlarged:false,longContent:false,compare:false,direction:"ltr"});
  useEffect(()=>{
    setRegion(current=>{const policy=imported?.settings.regions[current.template];return {...current,percent:policy&&'percent' in policy?policy.percent:null,sizeRem:policy&&'size' in policy?Number.parseFloat(policy.size):null};});
    setShell(current=>({...current,policy:imported?.settings.shells[current.template]??registry.designs.find(d=>d.id===defaultDesign)!.shells![current.template]!}));
  },[presetVersion]);
  const shellRef = useRef<HTMLDivElement>(null), headerRef = useRef<HTMLElement>(null);
  useHeaderClearance(shellRef,headerRef,"--layout-header-height");
  return <ColourScope definition={labColours} settings="local" theme={primitives.theme} className="layout-colour-scope"><div ref={shellRef} data-layout-colour-mode={specimen==='primitives'?'design':'inspection'} className={"layout-workbench"+(open?"":" layout-workbench--closed")}>
    <PreviewDocumentScrollbar/>
    <a href="#layout-content" className="layout-skip">Skip to layout specimen</a>
    <header ref={headerRef} className="layout-header">
      <div>{specimen==='primitives'?<strong>Design catalogue: layout laboratory</strong>:<h1>Design catalogue: layout laboratory</h1>}</div>
      <PreviewNavigation/>
      <button type="button" aria-controls="layout-settings" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"Hide settings":"Show settings"}</button>
    </header>
    <aside id="layout-settings" className="layout-sidebar ds-scrollbar--minor" aria-label="Layout settings" hidden={!open}>
      <label className="layout-view-control">Layout specimen<select value={specimen} onChange={e=>{setSpecimen(e.target.value);const url=new URL(location.href);if(e.target.value!=="regions")url.searchParams.set("layout",e.target.value);else url.searchParams.delete("layout");history.replaceState(null,"",url);}}><option value="primitives">Box, Flex, Grid, Section, Container</option><option value="regions">Columns and height</option><option value="shell">Application shell</option></select></label>
      {specimen==="primitives"?<LayoutPrimitivesSettings lab={primitives}/>:specimen==="shell"?<ShellControls settings={shell} design={settings.design} direction={settings.direction} longContent={settings.longContent} viewport={region} change={setShell} changeLayout={patch=>setSettings(s=>({...s,...patch}))} changeViewport={patch=>setRegion(s=>({...s,...patch}))}/>:<>
      <p className="layout-kicker">Columns and height</p>
      <PreviewControls settings={settings} showDesignSelection={legacyDesignControls} change={patch=>setSettings(s=>({...s,...patch}))}>
        <RegionSizingControls settings={region} change={patch=>setRegion(s=>({...s,...patch}))}/>
      </PreviewControls>
      <output className="region-lab-metrics" data-testid="region-metrics">{metrics?"Actual viewport "+metrics.viewportWidth+" × "+metrics.viewportHeight+"px · region "+metrics.height.toFixed(1)+"px · scroll extent "+metrics.scrollHeight+"px":"Measuring layout…"}</output>
      </>}
      <details className="layout-details"><summary>About this canvas</summary><p>The canvas fills the space beside the tools and below the header. Its iframe is the real viewport used by the height rules. Design-container gutters and template padding are intentional design values, not a margin around the lab.</p><p>Nested scopes are available inside the specimen. Controls are authoring experiments; product configuration still owns saved selections.</p></details>
    </aside>
    <main id="layout-content" aria-label="Layout specimen" tabIndex={0} className="layout-main ds-scrollbar--major" {...(specimen==='primitives'?{'data-ds-layout-primitives':JSON.stringify(primitives.saved.policy)}:{})}>
      {specimen==="primitives"?<LayoutPrimitivesSpecimen lab={primitives}/>:specimen==="shell"?<ShellSpecimen key={presetVersion} settings={shell} design={settings.design} direction={settings.direction} longContent={settings.longContent} viewport={region} onDismiss={slot=>{setShell(s=>{const sides={...s.policy.sides,[slot]:null};if(s.policy.schema!=="kanbien.shell-layout/v4"&&slot==="primary-panel"&&sides["secondary-panel"]?.overlayPlacement){const {overlayPlacement,...rest}=sides["secondary-panel"];sides["secondary-panel"]=rest;}return {...s,policy:validateShellLayout(normaliseShellEdit({...s.policy,sides}))};});const target=shellRef.current?.querySelector<HTMLInputElement>(`[data-shell-toggle="${slot}"]`);if(target?.offsetParent)target.focus();else headerRef.current?.querySelector("button")?.focus();}}/>:<RegionSizingSpecimen key={presetVersion} settings={region} layout={settings} onMeasure={setMetrics}/>}
    </main>
  </div></ColourScope>;
}

