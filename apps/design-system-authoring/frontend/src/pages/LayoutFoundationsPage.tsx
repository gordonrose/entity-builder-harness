import {AuthoringPageLayout} from '../authoring/AuthoringPageLayout';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {regionTemplates} from '@kanbien/design-catalogue/regions';
import {useEffect, useRef, useState} from "react";
import {PreviewControls, type PreviewSettings} from "../inspection/PreviewControls";
import {RegionSizingControls, type RegionPreviewSettings} from "../inspection/RegionSizingControls";
import {RegionSizingSpecimen, type RegionMeasurements} from "../specimens/RegionSizingSpecimen";
import {useDesignRegistry,useDesignSettings,validateShellLayout,Link,MenuSection,Box} from "@kanbien/design-system";
import {HeightLimitsLab} from '../inspection/HeightLimitsLab';
import {normaliseShellEdit} from "../inspection/shellEditing";
import {ShellControls,type ShellPreviewSettings} from "../inspection/ShellControls";
import {ShellSpecimen} from "../specimens/ShellSpecimen";
import {LayoutPrimitivesSettings,LayoutPrimitivesSpecimen,useLayoutPrimitivesLab,useLayoutLabColour} from '../inspection/LayoutPrimitivesLab';
import {ColourScope} from '@kanbien/design-system/colour/react';
import "./layout-workbench.css";
import "./region-sizing.css";
import "./shell-lab.css";

const specimenOptions=[{value:'primitives',label:'Box, Flex, Grid, Section, Container'},{value:'regions',label:'Columns and height'},{value:'height-limits',label:'Height-limit foundations'},{value:'shell',label:'Application shell'}];

export function LayoutFoundationsPage({legacyDesignControls=false}:{legacyDesignControls?:boolean}={}) {
  const primitives=useLayoutPrimitivesLab();
  const labColours=useLayoutLabColour();
  const [open, setOpen] = useState(true);
  const [region, setRegion] = useState<RegionPreviewSettings>({template:"hero-half-screen",simulate:false,width:1280,height:640,percent:null,sizeRem:null});
  const [metrics, setMetrics] = useState<RegionMeasurements|null>(null);
  const {design:defaultDesign}=usePreviewDesign(),system=useDesignSystem();
  const registry=useDesignRegistry()!;
  const imported=useDesignSettings(),presetVersion=imported?imported.settings.id+':'+imported.revision:'product-defaults';
  const [specimen,setSpecimen]=useState(()=>specimenOptions.find(option=>option.value===new URLSearchParams(location.search).get('layout'))?.value??'regions');
  const heightLab=specimen==='height-limits';
  const chooseSpecimen=(value:string)=>{if(!specimenOptions.some(option=>option.value===value))return;setSpecimen(value);const url=new URL(location.href);if(value==='regions')url.searchParams.delete('layout');else url.searchParams.set('layout',value);history.replaceState(null,'',url);};
  const [shell,setShell]=useState<ShellPreviewSettings>({template:"dashboard",policy:registry.designs.find(d=>d.id===defaultDesign)!.shells!.dashboard!});
  const [settings, setSettings] = useState<PreviewSettings>({design:defaultDesign,composition:"three",width:"full",placement:"center",available:1920,overlay:false,enlarged:false,longContent:false,compare:false,direction:"ltr"});
  useEffect(()=>setSettings(s=>({...s,design:defaultDesign})),[defaultDesign]);
  const changeShell=(value:ShellPreviewSettings)=>{setShell(value);system.update({shells:{...(system.settings?.shells??registry.designs.find(d=>d.id===defaultDesign)!.shells),[value.template]:value.policy}});};
  const changeRegion=(patch:Partial<RegionPreviewSettings>)=>{setRegion(s=>({...s,...patch}));if(patch.percent===undefined&&patch.sizeRem===undefined||patch.percent===null||patch.sizeRem===null)return;const base=system.settings?.regions[region.template]??regionTemplates.find(t=>t.id===region.template)!.policy;system.update({regions:{...(system.settings?.regions??registry.designs.find(d=>d.id===defaultDesign)!.regions),[region.template]:{...base,...('percent' in base&&patch.percent!==undefined?{percent:patch.percent}:{}),...('size' in base&&patch.sizeRem!==undefined?{size:patch.sizeRem+'rem'}:{})}}});};
  useEffect(()=>{
    setRegion(current=>{const policy=imported?.settings.regions[current.template];return {...current,percent:policy&&'percent' in policy?policy.percent:null,sizeRem:policy&&'size' in policy?Number.parseFloat(policy.size):null};});
    setShell(current=>({...current,policy:imported?.settings.shells[current.template]??registry.designs.find(d=>d.id===defaultDesign)!.shells![current.template]!}));
  },[presetVersion]);
  const controlsRef=useRef<HTMLDivElement>(null),settingsTrigger=useRef<HTMLButtonElement>(null);
  const menu=<MenuSection title="Layout foundations">{specimenOptions.map(option=><Link key={option.value} className="ds-menu-link" href={'/?layout='+option.value} aria-current={specimen===option.value?'page':undefined} onClick={event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();chooseSpecimen(option.value);setOpen(true);}}>{option.label}</Link>)}</MenuSection>;
  if(heightLab)return <HeightLimitsLab open={open} onOpenChange={setOpen} triggerRef={settingsTrigger} theme={primitives.theme} specimenSelector={null}
    renderLayout={(tools,preview)=><AuthoringPageLayout id="layout" title="Layout foundations" menu={menu} settingsTitle="Height limit inspection" settings={tools} settingsOpen={open} onSettingsOpenChange={setOpen} settingsTriggerRef={settingsTrigger}><Box blockSize="full">{preview}</Box></AuthoringPageLayout>}/>;
  return <AuthoringPageLayout id="layout" title="Layout foundations" menu={menu} settingsOpen={open} onSettingsOpenChange={setOpen} settingsTriggerRef={settingsTrigger}
    settings={<div ref={controlsRef} className="layout-settings-content">
      {specimen==="primitives"?<LayoutPrimitivesSettings lab={primitives}/>:specimen==="shell"?<ShellControls settings={shell} design={settings.design} direction={settings.direction} longContent={settings.longContent} viewport={region} change={changeShell} changeLayout={patch=>setSettings(s=>({...s,...patch}))} changeViewport={patch=>setRegion(s=>({...s,...patch}))}/>:<>
      <p className="layout-kicker">Columns and height</p>
      <PreviewControls settings={settings} showDesignSelection={legacyDesignControls} change={patch=>setSettings(s=>({...s,...patch}))}>
        <RegionSizingControls settings={region} change={changeRegion}/>
      </PreviewControls>
      <output className="region-lab-metrics" data-testid="region-metrics">{metrics?"Actual viewport "+metrics.viewportWidth+" × "+metrics.viewportHeight+"px · region "+metrics.height.toFixed(1)+"px · scroll extent "+metrics.scrollHeight+"px":"Measuring layout…"}</output>
      </>}
      <details className="layout-details"><summary>About this canvas</summary><p>The canvas fills the space beside the tools and below the header. Its iframe is the real viewport used by the height rules. Design-container gutters and template padding are intentional design values, not a margin around the lab.</p><p>Nested scopes are available inside the specimen. Controls are authoring experiments; product configuration still owns saved selections.</p></details>
    </div>}>
    <ColourScope definition={labColours} settings="local" theme={primitives.theme} className="foundation-viewport-scope">
    <Box role="main" blockSize={{initial:'auto',xs:'full'}} id="layout-content" aria-label="Layout specimen" tabIndex={0} className="layout-main" {...(specimen==='primitives'?{'data-ds-layout-primitives':JSON.stringify(primitives.saved.policy)}:{})}>
      {specimen==="primitives"?<LayoutPrimitivesSpecimen lab={primitives}/>:specimen==="shell"?<ShellSpecimen key={presetVersion} settings={shell} design={settings.design} direction={settings.direction} longContent={settings.longContent} viewport={region} onDismiss={slot=>{setShell(s=>{const sides={...s.policy.sides,[slot]:null};if(s.policy.schema!=="kanbien.shell-layout/v4"&&slot==="primary-panel"&&sides["secondary-panel"]?.overlayPlacement){const {overlayPlacement,...rest}=sides["secondary-panel"];sides["secondary-panel"]=rest;}return {...s,policy:validateShellLayout(normaliseShellEdit({...s.policy,sides}))};});const target=controlsRef.current?.querySelector<HTMLInputElement>(`[data-shell-toggle="${slot}"]`);if(target?.offsetParent)target.focus();else settingsTrigger.current?.focus();}}/>:<RegionSizingSpecimen key={presetVersion} settings={region} layout={settings} onMeasure={setMetrics}/>}
    </Box>
    </ColourScope>
  </AuthoringPageLayout>;
}

