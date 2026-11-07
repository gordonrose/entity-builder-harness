import { lazy, Suspense } from "react";
import { LayoutFoundationsPage } from "./pages/LayoutFoundationsPage";
import { PreviewNavigation } from "./inspection/PreviewNavigation";
const TypographyWorkbenchPage = lazy(()=>import("./pages/TypographyWorkbenchPage").then(module=>({default:module.TypographyWorkbenchPage})));
const TypographyFixture = lazy(()=>import("./pages/TypographyPage").then(module=>({default:module.TypographyPage})));
const ArtDirectionFixture = lazy(()=>import("./pages/ArtDirectionPage").then(module=>({default:module.ArtDirectionPage})));
export function App() {
  const path = window.location.pathname;
  const typography = path === "/typography" || path === "/art-direction";
  if (path === "/art-direction") window.history.replaceState(null, "", "/typography");
  const legacyType = path === "/__fixtures/typography";
  const legacyArt = path === "/__fixtures/art-direction";
  return <>{!typography && !legacyType && <PreviewNavigation />}
    <Suspense fallback={<p role="status">Loading design specimen…</p>}>
      {typography ? <TypographyWorkbenchPage /> : legacyType ? <TypographyFixture /> : legacyArt ? <ArtDirectionFixture /> : <LayoutFoundationsPage />}
    </Suspense></>;
}

