import { lazy, Suspense, useMemo } from "react";
import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
import {DesignSystemWorkspace} from './authoring/DesignSystemWorkspace';
import {PreviewThemeProvider} from './authoring/PreviewTheme';
import {PreviewDesignProvider,usePreviewDesign} from './colour/usePreviewDesign';
import {PreviewExportSource} from './inspection/PreviewExportSource';
import {PreviewFieldsProvider} from './inspection/usePreviewFields';
import {PreviewLayoutPrimitivesProvider} from './inspection/usePreviewLayoutPrimitives';
import {PreviewSurfacesProvider} from './inspection/usePreviewSurfaces';
import './inspection/preview-foundations.css';
const LayoutFoundationsPage=lazy(()=>import('./pages/LayoutFoundationsPage').then(m=>({default:m.LayoutFoundationsPage})));
const RegionSizingFrame=lazy(()=>import('./pages/RegionSizingFrame').then(m=>({default:m.RegionSizingFrame})));
const ShellFrame=lazy(()=>import('./pages/ShellFrame').then(m=>({default:m.ShellFrame})));
import { PreviewNavigation } from "./inspection/PreviewNavigation";
const TypographyWorkbenchPage = lazy(()=>import("./pages/TypographyWorkbenchPage").then(module=>({default:module.TypographyWorkbenchPage})));
const ShowcasePage=lazy(()=>import("./pages/ShowcasePage").then(module=>({default:module.ShowcasePage})));
const ControlsPage=lazy(()=>import('./pages/ControlsPage').then(module=>({default:module.ControlsPage})));
const SpacingSurfacesPage=lazy(()=>import('./pages/SpacingSurfacesPage').then(module=>({default:module.SpacingSurfacesPage})));
const NavigationPage=lazy(()=>import('./pages/NavigationPage').then(module=>({default:module.NavigationPage})));
const TypographyFixture = lazy(()=>import("./pages/TypographyPage").then(module=>({default:module.TypographyPage})));
const ArtDirectionFixture = lazy(()=>import("./pages/ArtDirectionPage").then(module=>({default:module.ArtDirectionPage})));
const ComposerRoute=lazy(()=>import('./colour/ComposerRoute').then(m=>({default:m.ComposerRoute})));
const NamedColoursPage=lazy(()=>import('./colour/NamedColoursPage').then(m=>({default:m.NamedColoursPage})));
export function App({designTemplates}:{designTemplates?:Readonly<Record<string,unknown>>}={}){
 const templates=useMemo(()=>Object.fromEntries(Object.entries(designTemplates??{}).map(([id,raw])=>[id,validateDesignSettings(raw)])),[designTemplates]);
 return <PreviewDesignProvider templates={templates}><PreviewWorkspace/></PreviewDesignProvider>;
}
function PreviewWorkspace(){
 const {registry,design}=usePreviewDesign();
 return <DesignSystemWorkspace><PreviewThemeProvider><PreviewLayoutPrimitivesProvider><PreviewSurfacesProvider><PreviewFieldsProvider><PreviewRoutes/><PreviewExportSource/></PreviewFieldsProvider></PreviewSurfacesProvider></PreviewLayoutPrimitivesProvider></PreviewThemeProvider></DesignSystemWorkspace>;
}
function PreviewRoutes() {
  const path = window.location.pathname;
  if(path==='/shadows')window.history.replaceState(null,'','/surfaces?section=shadow');
  if(path==='/surfaces'||path==='/shadows')return <Suspense fallback={<p role="status">Loading surfaces…</p>}><SpacingSurfacesPage/></Suspense>;
  if(path==='/navigation')return <Suspense fallback={<p role="status">Loading navigation…</p>}><NavigationPage/></Suspense>;
  if(path==='/forms'||path==='/controls'||path==='/fields'||path==='/__fixtures/controls')return <Suspense fallback={<p role="status">Loading forms…</p>}><ControlsPage/></Suspense>;
  if(path==='/colour/named-colours')return <Suspense fallback={<p role="status">Loading named colours…</p>}><NamedColoursPage/></Suspense>;
  if(path==='/colour'||path==='/colour/composer')return <Suspense fallback={<p role="status">Loading colour composer…</p>}><ComposerRoute/></Suspense>;
  if(path.startsWith('/colour/'))return <main><h1>This colour experiment is retired</h1><a href="/colour">Open colour composer</a></main>;
  if(path==="/showcase")return <Suspense fallback={<p role="status">Loading showcase…</p>}><ShowcasePage/></Suspense>;
  if(path==="/__fixtures/layout-legacy")return <Suspense fallback={<p role="status">Loading layout…</p>}><LayoutFoundationsPage legacyDesignControls/></Suspense>;
  if(path==="/__fixtures/region-sizing")return <Suspense fallback={<p role="status">Loading layout…</p>}><RegionSizingFrame/></Suspense>;
  if(path==="/__fixtures/application-shell")return <Suspense fallback={<p role="status">Loading layout…</p>}><ShellFrame/></Suspense>;
  const typography = path === "/typography" || path === "/art-direction";
  if (path === "/art-direction") window.history.replaceState(null, "", "/typography");
  const legacyType = path === "/__fixtures/typography";
  const legacyArt = path === "/__fixtures/art-direction";
  return <>{legacyArt && <PreviewNavigation />}
    <Suspense fallback={<p role="status">Loading design specimen…</p>}>
      {typography ? <TypographyWorkbenchPage /> : legacyType ? <TypographyFixture /> : legacyArt ? <ArtDirectionFixture /> : <LayoutFoundationsPage />}
    </Suspense></>;
}

