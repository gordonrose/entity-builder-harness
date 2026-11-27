import {useEffect,useLayoutEffect,useMemo,useRef,useState} from "react";
import {DesignProvider,LayoutRegion,PageContainer,Grid,GridItem,useDesignRegistry,defineDesignRegistry,validateRegionSizing,isComposition,containerWidths,containerPlacements} from "@kanbien/design-system";
import {DesignProvider as CatalogueDesignProvider,isDesignId} from "@kanbien/design-catalogue";
import {regionTemplates} from "@kanbien/design-catalogue/regions";
import {LayoutSpecimen} from "../specimens/LayoutSpecimen";
import type {RegionLayoutSettings} from "../inspection/RegionSizingControls";
import "./region-sizing.css";

function validLayout(raw:unknown):raw is RegionLayoutSettings {
 if(!raw||typeof raw!=="object"||Array.isArray(raw))return false;
 const p=raw as Record<string,unknown>,keys=["design","composition","width","placement","available","overlay","compare","direction","longContent","enlarged"];
 return Object.keys(p).length===keys.length&&Object.keys(p).every(k=>keys.includes(k))&&isDesignId(p.design)&&isComposition(p.composition)&&containerWidths.some(v=>v===p.width)&&containerPlacements.some(v=>v===p.placement)&&typeof p.available==="number"&&Number.isInteger(p.available)&&p.available>=240&&p.available<=1920&&(p.direction==="ltr"||p.direction==="rtl")&&[p.overlay,p.compare,p.longContent,p.enlarged].every(v=>typeof v==="boolean");
}
export function RegionSizingFrame(){
 const supplied=useDesignRegistry()!,[settings,setSettings]=useState({template:"hero-half-screen",layout:{design:supplied.defaultDesign,composition:"three",width:"full",placement:"center",available:1920,overlay:false,compare:false,direction:"ltr",longContent:false,enlarged:false} as RegionLayoutSettings,percent:null as number|null,sizeRem:null as number|null}),host=useRef<HTMLElement>(null);
 const template=regionTemplates.find(t=>t.id===settings.template)!;
 const registry=useMemo(()=>defineDesignRegistry({...supplied,schema:supplied.schema==="kanbien.runtime-design-registry/v3"?supplied.schema:"kanbien.runtime-design-registry/v2",designs:supplied.designs.map(d=>({...d,regions:{...d.regions,[template.id]:validateRegionSizing({...template.policy,...(settings.percent!==null?{percent:settings.percent}:{}),...(settings.sizeRem!==null?{size:settings.sizeRem+"rem"}:{})})}}))}),[supplied,template,settings.percent,settings.sizeRem]);
 useEffect(()=>{
  const receive=(event:MessageEvent)=>{
   if(event.origin!==location.origin||event.source!==window.parent||window.parent===window||!event.data||typeof event.data!=="object")return;
   const p=event.data,t=regionTemplates.find(t=>t.id===p.template);
   if(p.type!=="kanbien.region-settings/v2"||!t||!validLayout(p.layout)||!supplied.designs.some(d=>d.id===p.layout.design)||
    !(p.percent===null||("percent"in t.policy&&Number.isInteger(p.percent)&&p.percent>=10&&p.percent<=100))||!(p.sizeRem===null||("size"in t.policy&&Number.isInteger(p.sizeRem)&&p.sizeRem>=1&&p.sizeRem<=64)))return;
   setSettings({template:p.template,layout:p.layout,percent:p.percent,sizeRem:p.sizeRem});
  };window.addEventListener("message",receive);window.parent.postMessage({type:"kanbien.region-ready/v2"},location.origin);return()=>window.removeEventListener("message",receive);
 },[supplied]);
 useLayoutEffect(()=>{
  const region=host.current?.querySelector<HTMLElement>("[data-ds-region]");if(!region)return;
  const measure=()=>window.parent.postMessage({type:"kanbien.region-measurements/v1",template:settings.template,viewportWidth:innerWidth,viewportHeight:innerHeight,height:region.getBoundingClientRect().height,scrollHeight:region.scrollHeight},location.origin);
  measure();const observer=new ResizeObserver(measure);observer.observe(region);for(const child of region.children)observer.observe(child);window.addEventListener("resize",measure);return()=>{observer.disconnect();window.removeEventListener("resize",measure);};
 },[settings]);
 const layout=settings.layout,alternate=layout.design==="design-one"?"design-two":"design-one";
 const stressContent=Array.from({length:16},(_,i)=><p key={i}>Section {i+1}. Longer content must remain reachable when text grows or the available space becomes smaller. A fixed slot scrolls; a minimum-height region grows naturally.</p>);
 return <main ref={host} aria-label="Region sizing specimen"><DesignProvider registry={registry} design={layout.design} className={"region-frame"+(template.policy.mode==="fill-parent"?" region-frame--fill":"")+(layout.enlarged?" region-frame--enlarged":"")}>
  <header hidden={template.policy.mode!=="fill-parent"}>Intrinsic header · {template.label}</header>
  <LayoutRegion as="section" region={template.id} aria-label="Region template content" data-testid="region-template" dir={layout.direction}><div className="region-content">
   <h1 className="region-sr-only">Columns and height, together</h1><p className="region-sr-only" data-testid="retained-region-content">One 24-track layout inside the selected height template.</p>
   <div className={"region-grid"+(layout.compare?" specimen-comparison":"")}>
    <LayoutSpecimen {...layout} stressContent={stressContent}/>
    {layout.compare&&<LayoutSpecimen {...layout} stressContent={stressContent} design={alternate} testId="comparison-specimen"/>}
   </div>
  </div></LayoutRegion>
  <footer><span hidden={template.policy.mode!=="fill-parent"}>Intrinsic footer · no assumed header/footer heights</span>
   <details className="region-inspection"><summary>Inspection details</summary>
    <details className="region-nested"><summary>Nested scope specimen</summary><CatalogueDesignProvider design={layout.design}><PageContainer width="full"><Grid composition="two" data-testid="nested-host"><GridItem><CatalogueDesignProvider design={alternate} data-testid="nested-design"><PageContainer width="full"><Grid composition="two" data-testid="nested-grid"><GridItem className="specimen-cell">Nested 01</GridItem><GridItem className="specimen-cell">Nested 02</GridItem></Grid></PageContainer></CatalogueDesignProvider></GridItem><GridItem className="specimen-cell">Parent region</GridItem></Grid></PageContainer></CatalogueDesignProvider></details>
   </details>
  </footer>
 </DesignProvider></main>;
}
