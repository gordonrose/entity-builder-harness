import {useLayoutEffect,useMemo,useRef} from "react";
import {DesignProvider,LayoutRegion,PageContainer,Grid,GridItem,useDesignRegistry,defineDesignRegistry,validateRegionSizing,isComposition,containerWidths,containerPlacements} from "@kanbien/design-system";
import {DesignProvider as CatalogueDesignProvider} from "@kanbien/design-catalogue/rendering";
import {isDesignId} from "@kanbien/design-catalogue/selection";
import {regionTemplates} from "@kanbien/design-catalogue/regions";
import {LayoutSpecimen} from "../specimens/LayoutSpecimen";
import type {RegionLayoutSettings} from "../inspection/RegionSizingControls";
import "./region-sizing.css";
import {useSpecimenContext,useSpecimenApplied} from "../specimens/specimen-context";

function validLayout(raw:unknown):raw is RegionLayoutSettings {
 if(!raw||typeof raw!=="object"||Array.isArray(raw))return false;
 const p=raw as Record<string,unknown>,keys=["design","composition","width","placement","available","overlay","compare","direction","longContent","enlarged"];
 return Object.keys(p).length===keys.length&&Object.keys(p).every(k=>keys.includes(k))&&isDesignId(p.design)&&isComposition(p.composition)&&containerWidths.some(v=>v===p.width)&&containerPlacements.some(v=>v===p.placement)&&typeof p.available==="number"&&Number.isInteger(p.available)&&p.available>=240&&p.available<=1920&&(p.direction==="ltr"||p.direction==="rtl")&&[p.overlay,p.compare,p.longContent,p.enlarged].every(v=>typeof v==="boolean");
}
export function RegionSizingFrame(){
 const context=useSpecimenContext();
 const parameters=context.parameters as Record<string,unknown>|null;
 let settings:{template:string;layout:RegionLayoutSettings;percent:number|null;sizeRem:number|null}|null=null;
 if(parameters&&typeof parameters==='object'&&!Array.isArray(parameters)){
  const p=parameters,t=regionTemplates.find(t=>t.id===p.template);
  if(t&&validLayout(p.layout)&&p.layout.design===context.design&&
   (p.percent===null||('percent' in t.policy&&Number.isInteger(p.percent)&&(p.percent as number)>=10&&(p.percent as number)<=100))&&
   (p.sizeRem===null||('size' in t.policy&&Number.isInteger(p.sizeRem)&&(p.sizeRem as number)>=1&&(p.sizeRem as number)<=64)))
   settings={template:t.id,layout:p.layout,percent:p.percent as number|null,sizeRem:p.sizeRem as number|null};
 }
 useSpecimenApplied(settings!==null);
 return settings?<RegionContent settings={settings}/>:<p role="alert">Preview layout settings are invalid.</p>;
}
function RegionContent({settings}:{settings:{template:string;layout:RegionLayoutSettings;percent:number|null;sizeRem:number|null}}){
 const supplied=useDesignRegistry()!,host=useRef<HTMLElement>(null);
 const template=regionTemplates.find(t=>t.id===settings.template)!;
 const registry=useMemo(()=>defineDesignRegistry({...supplied,schema:supplied.schema==="kanbien.runtime-design-registry/v3"?supplied.schema:"kanbien.runtime-design-registry/v2",designs:supplied.designs.map(d=>({...d,regions:{...d.regions,[template.id]:validateRegionSizing({...template.policy,...(settings.percent!==null?{percent:settings.percent}:{}),...(settings.sizeRem!==null?{size:settings.sizeRem+"rem"}:{})})}}))}),[supplied,template,settings.percent,settings.sizeRem]);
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
