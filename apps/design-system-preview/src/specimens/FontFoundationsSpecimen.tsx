import { useEffect, useState } from "react";
import {DesignProvider,fontProfiles} from "@kanbien/design-catalogue";

import type { PreviewSettings } from "../inspection/PreviewControls";

interface ComputedRole { role: string; family: string; weight: string; style: string; tracking: string; kerning: string }
const weights = [1, 100, 200, 300, 400, 500, 625.5, 700, 800, 900, 1000];
const styles = ["normal", "italic", "oblique"] as const;
const kernings = ["auto", "normal", "none"] as const;
const tracking = ["-0.05em", "0em", "0.1em", "0.2em"];

export function FontFoundationsSpecimen({ settings }: { settings: PreviewSettings }) {
  const [roles, setRoles] = useState<ComputedRole[]>([]);
  const [showFontProfiles, setShowFontProfiles] = useState(false);
  const [showComparisons, setShowComparisons] = useState(false);
  const [fontSearch,setFontSearch]=useState("");
  const [showAllFonts,setShowAllFonts]=useState(false);
  const matches=fontProfiles.filter(profile=>(profile.id+" "+profile.cssFamily).toLowerCase().includes(fontSearch.trim().toLowerCase()));
  const displayed=showAllFonts||fontSearch.trim()?matches:matches.slice(0,12);
  useEffect(() => {
    const found = new Map<string, ComputedRole>();
    document.querySelectorAll<HTMLElement>('[data-testid="typography-specimen"] [data-preview-role]').forEach(sample => {
      const role = sample.dataset.previewRole!;
      const element = sample.querySelector<HTMLElement>('[data-typography-role="' + role + '"]');
      if (!element || found.has(role)) return;
      const css = getComputedStyle(element);
      found.set(role, { role, family: css.fontFamily, weight: css.fontWeight, style: css.fontStyle, tracking: css.letterSpacing, kerning: css.fontKerning });
    });
    setRoles([...found.values()]);
  }, [settings]);
  return <section className="font-foundations" aria-label="Font foundations inspector" dir={settings.direction}>
    <div className="stage-heading"><h2>Font foundations v3</h2><span>Configuration, CSS requests and computed role settings</span></div>
    <p className="stage-note">Profiles are generated from validated data. System faces depend on the device; approved web faces are bundled and served by this app.
      Specimen roles use the selected design or brand typography override. The comparison samples below are inspector-only CSS demonstrations.</p>
    <details className="font-inspection-group" onToggle={event => setShowFontProfiles(event.currentTarget.open)}>
      <summary>Font profiles and fallback stacks</summary>
      <label className="font-catalogue-search">Search font families<input type="search" aria-label="Search font families" value={fontSearch} onChange={event=>setFontSearch(event.target.value)} /></label>
      <p>{matches.length} matching fallback stacks, including 80 bundled families. Samples load only when displayed.</p>
      {!fontSearch.trim() && <button type="button" onClick={()=>setShowAllFonts(value=>!value)}>{showAllFonts?"Show first twelve stacks":"Show all fallback stacks"}</button>}
      <div className="font-profile-grid" data-testid="font-profile-catalogue">
        {showFontProfiles && displayed.map(profile => <article className="font-profile-card" key={profile.id} data-font-profile={profile.id}>
          <h3>{profile.id}</h3><code>{profile.cssFamily}</code>
          <p className="font-comparison-sample" style={{fontFamily:profile.cssFamily}}>AVATAR · Typography · 0123456789 · ∑ π √</p>
          <ol aria-label={`${profile.id} fallback order`}>{profile.stack.map((entry,index) =>
            <li key={index}>{"family" in entry ? `Named family: ${entry.family}` : `Generic family: ${entry.generic}`}</li>)}</ol>
        </article>)}
      </div>
    </details>
    <DesignProvider design={settings.design} typography={settings.typography}>
      <details className="font-inspection-group" onToggle={event => setShowComparisons(event.currentTarget.open)}>
        <summary>Weight, style, tracking and kerning comparisons</summary>
        {showComparisons && <div className="font-comparison-grid">
          <article><h3>Numeric weight requests</h3>{weights.map(weight => <p key={weight} data-font-weight={weight}
            className="font-comparison-sample" style={{fontWeight:weight}}>{weight} — The quick brown fox</p>)}</article>
          <article><h3>Style</h3>{styles.map(style => <p key={style} data-font-style={style}
            className="font-comparison-sample" style={{fontStyle:style}}>{style} — Typography</p>)}
            <h3>Tracking</h3>{tracking.map(value => <p key={value} data-font-tracking={value}
              className="font-comparison-sample" style={{letterSpacing:value}}>{value} — AVATAR</p>)}</article>
          <article><h3>Kerning</h3>{kernings.map(value => <p key={value} data-font-kerning={value}
            className="font-comparison-sample" style={{fontKerning:value}}>{value} — AVATAR To Wa</p>)}</article>
        </div>}
      </details>
    </DesignProvider>
    <details className="font-inspection-group">
      <summary>Computed typography role settings</summary>
      <div className="font-profile-grid" data-testid="computed-font-roles">
        {roles.map(role => <article className="font-profile-card" key={role.role} data-computed-role={role.role}>
          <h3>{role.role}</h3><dl>
            <dt>Family</dt><dd data-font-field="family">{role.family}</dd>
            <dt>Weight</dt><dd data-font-field="weight">{role.weight}</dd>
            <dt>Style</dt><dd data-font-field="style">{role.style}</dd>
            <dt>Tracking</dt><dd data-font-field="tracking">{role.tracking}</dd>
            <dt>Kerning</dt><dd data-font-field="kerning">{role.kerning}</dd>
          </dl>
        </article>)}
      </div>
    </details>
  </section>;
}
