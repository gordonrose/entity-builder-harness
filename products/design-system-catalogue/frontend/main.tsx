import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {DesignRegistryProvider} from "@kanbien/design-system";
import {readLocalPerformanceSource,sendLocalPerformanceBatch} from '@kanbien/platform-frontend-browser/observability';
import {designRegistry} from "../design/registry";
import "@kanbien/design-catalogue/runtime.css";
import "@kanbien/design-system-authoring-frontend/inspection.css";
const root=document.getElementById("root");if(!root)throw new Error("catalogue.root-missing");
const navigation=performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined;
const specimen=location.pathname==='/__fixtures/region-sizing'?'region':location.pathname==='/__fixtures/application-shell'?'shell':null;
if(specimen){
 const {SpecimenRoot,RegionSizingFrame,ShellFrame}=await import('@kanbien/design-system-authoring-frontend/specimens');
 createRoot(root).render(<StrictMode><SpecimenRoot registry={designRegistry} kind={specimen}>{specimen==='region'?<RegionSizingFrame/>:<ShellFrame/>}</SpecimenRoot></StrictMode>);
}else{
const [{CataloguePerformanceProvider,createCataloguePerformance},{App},{default:designOneTemplate}]=await Promise.all([
 import('@kanbien/design-system-authoring-frontend/performance'),import('@kanbien/design-system-authoring-frontend/browser'),import('../design/design-one.settings.json')]);
const recording=createCataloguePerformance({document,source:readLocalPerformanceSource(location.origin,
 document.querySelector('meta[name="kanbien-frontend-performance-source"]')?.getAttribute('content')??null),
 send:batch=>sendLocalPerformanceBatch(location.origin,batch),environmentId:'local-browser-unqualified',
 navigation:navigation?.type==='reload'||navigation?.type==='back_forward'?'repeat-visit':'first-visit'});
if(import.meta.hot)import.meta.hot.dispose(()=>recording.dispose());
createRoot(root).render(<StrictMode><CataloguePerformanceProvider performance={recording}><DesignRegistryProvider registry={designRegistry}><App designTemplates={{'design-one':designOneTemplate}}/></DesignRegistryProvider></CataloguePerformanceProvider></StrictMode>);
}
