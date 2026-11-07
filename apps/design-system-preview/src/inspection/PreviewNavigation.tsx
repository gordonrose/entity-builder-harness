export function PreviewNavigation() {
  const path = window.location.pathname;
  const fixture = path.startsWith("/__fixtures/");
  const typography = path === "/typography" || path === "/art-direction" || path === "/__fixtures/typography";
  const artDirection = path === "/__fixtures/art-direction";
  return <nav className="preview-navigation" aria-label="Design specimens">
    <a href="/" aria-current={!typography && !artDirection ? "page" : undefined}>Layout foundations</a>
    <a href={fixture ? "/__fixtures/typography" : "/typography"} aria-current={typography ? "page" : undefined}>Typography</a>
    {fixture && <a href="/__fixtures/art-direction" aria-current={artDirection ? "page" : undefined}>Art direction</a>}
  </nav>;
}
