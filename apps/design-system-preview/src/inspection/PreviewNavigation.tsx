import {DesignBundleControls} from '@kanbien/design-system/bundles/react';
import fontLicensesUrl from '@kanbien/design-catalogue/font-licenses.txt?url';
export function PreviewNavigation() {
  const path = window.location.pathname;
  const fixture = path.startsWith("/__fixtures/");
  const typography = path === "/typography" || path === "/art-direction" || path === "/__fixtures/typography";
  const artDirection = path === "/__fixtures/art-direction";
  const colour=path.startsWith('/colour');
  const showcase=path==="/showcase";
  const forms=path==='/forms'||path==='/controls'||path==='/fields';
  const shadows=path==='/shadows'||path==='/surfaces';
  return <nav className="preview-navigation" aria-label="Design specimens">
    <a href="/" aria-current={!typography && !artDirection && !showcase && !colour && !forms && !shadows ? "page" : undefined}>Layout foundations</a>
    <a href={fixture ? "/__fixtures/typography" : "/typography"} aria-current={typography ? "page" : undefined}>Typography</a>
    {!fixture&&<a href="/colour" aria-current={colour?'page':undefined}>Colour</a>}
    {!fixture&&<a href="/surfaces" aria-current={shadows?'page':undefined}>Spacing &amp; Surfaces</a>}
    {!fixture&&<a href="/forms" aria-current={forms?'page':undefined}>Forms</a>}
    {!fixture&&<a href="/showcase" aria-current={showcase?"page":undefined}>Showcase</a>}
    {fixture && <a href="/__fixtures/art-direction" aria-current={artDirection ? "page" : undefined}>Art direction</a>}
    {!fixture&&<DesignBundleControls licenceUrl={fontLicensesUrl}/>}
  </nav>;
}
