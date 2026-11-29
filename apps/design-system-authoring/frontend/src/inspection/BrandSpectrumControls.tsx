import { useId } from "react";
import {brandAxes,brandPositionLabels,brandProfiles,brandTypographyOptions,type BrandTypographySelection} from "@kanbien/design-catalogue";

import { BrandProfileSummary } from "./BrandProfileSummary";
import { FontLoadingStatus } from "./FontLoadingStatus";

const axes = [
  ["character", "Traditional", "Disruptive"],
  ["motivation", "Rational", "Emotional"],
  ["expression", "Minimalist", "Maximalist"],
  ["relationship", "Authoritative", "Accessible"],
] as const;
type Profile = typeof brandProfiles[number];
function selectionFrom(option: typeof brandTypographyOptions[number]): BrandTypographySelection {
  return {profile:option.profile,pairing:option.pairing,preset:option.preset} as BrandTypographySelection;
}
function defaults(profile: Profile): BrandTypographySelection {
  return selectionFrom(brandTypographyOptions.find(option => option.profile === profile.id &&
    option.pairing === profile.defaultPairing && option.preset === profile.defaultPreset)!);
}
const neutral = brandProfiles.find(profile => axes.every(([axis]) => profile.spectra[axis] === "neutral"))!;
export function BrandSpectrumControls({ selection, change }: {
  selection?: BrandTypographySelection | undefined; change: (selection: BrandTypographySelection | undefined) => void;
}) {
  const inputId=useId();
  const profile = brandProfiles.find(profile => profile.id === selection?.profile) ?? neutral;
  const pairing=profile.pairings.find(pairing=>pairing.id === selection?.pairing);
  function selectChoice(pairing: string, preset: string) {
    const option = brandTypographyOptions.find(option => option.profile === profile.id && option.pairing === pairing && option.preset === preset);
    if (option) change(selectionFrom(option));
  }
  return <section className="brand-explorer" aria-label="Brand typography explorer">
    <div className="brand-actions">
      <button type="button" onClick={()=>change(defaults(neutral))}>Start at neutral</button>
      <button type="button" onClick={()=>change(undefined)}>Restore original</button>
    </div>
    <details className="preview-disclosure" data-testid="font-settings">
      <summary>Font settings</summary>
      <div className="brand-choice-grid">
      <label>Font pairing<select aria-label="Font pairing" disabled={!selection} value={selection?.pairing ?? profile.defaultPairing}
        onChange={event => selectChoice(event.target.value, selection?.preset ?? profile.defaultPreset)}>
        <optgroup label="Recommended for this voice">
          {profile.pairings.filter(pair=>pair.recommended).map(pairing => <option key={pairing.id} value={pairing.id}>{pairing.label}</option>)}
        </optgroup>
        {profile.pairings.some(pair=>!pair.recommended) && <optgroup label="Retained legacy alternatives">
          {profile.pairings.filter(pair=>!pair.recommended).map(pairing => <option key={pairing.id} value={pairing.id}>{pairing.label}</option>)}
        </optgroup>}
      </select></label>
      <label>Type scale<select aria-label="Type scale" disabled={!selection} value={selection?.preset ?? profile.defaultPreset}
        onChange={event => selectChoice(selection?.pairing ?? profile.defaultPairing, event.target.value)}>
        {profile.allowedPresets.map(preset => <option key={preset} value={preset}>{preset}</option>)}
      </select></label>
      </div>
    </details>
    <fieldset className="brand-spectra">
      <legend>Core brand spectra</legend>
      {axes.map(([axis, left, right]) => {
        const value=(brandAxes[axis] as readonly string[]).indexOf(profile.spectra[axis]);
        const labels=brandPositionLabels[axis];
        const id=inputId+"-"+axis;
        return <label className="brand-spectrum" key={axis}>
          <span>{left} ↔ {right} <output htmlFor={id}>{labels[value]}</output></span>
          <input id={id} type="range" min="0" max="4" step="1" value={value} list={id+"-ticks"} aria-label={left+" to "+right}
            aria-valuetext={labels[value]} onChange={event => {
              const numeric = Number(event.target.value);
              if (!Number.isInteger(numeric) || numeric < 0 || numeric > 4) return;
              const chosen = brandAxes[axis][numeric]!;
              const next = brandProfiles.find(candidate => axes.every(([key]) =>
                candidate.spectra[key] === (key === axis ? chosen : profile.spectra[key])));
              if (next) change(defaults(next));
            }} />
          <datalist id={id+"-ticks"}>{labels.map((label,index)=><option key={index} value={index} label={label} />)}</datalist>
          <span className="brand-spectrum-stops" aria-hidden="true">{labels.map(label=><span key={label}>{label}</span>)}</span>
        </label>;
      })}
    </fieldset>
    <p className="brand-live-summary" data-testid="brand-profile-name" data-profile={selection?.profile ?? ""}
      role="status" aria-live="polite" aria-atomic="true">
      {selection ? profile.label+" · "+selection.preset+" scale" :
        "Original design typography · sliders explore from neutral."}
    </p>
    <details className="preview-disclosure brand-creative-intent" data-testid="profile-description">
      <summary>Profile description</summary>
      <p>Each slider has five discrete stops. Changing a spectrum restores its matching profile's recommended pairing and scale. Fonts do not blend continuously.</p>
      {selection ? <>
      <h3>What this voice is trying to invoke</h3>
      <p data-testid="brand-profile-intent">{profile.description}</p>
      <h3>Why this coordinated set</h3>
      <p data-testid="brand-pairing-intent">{pairing!.rationale}</p>
      <p>Curated creative direction, not a scientific classification or an accessibility guarantee. Brand and banner roles carry marketing expression; ordinary headings and reading text remain separate choices.</p>
      <BrandProfileSummary profile={profile} selection={selection} />
      </> : <p>Select a profile or Start at neutral to explore its intent and recommended fonts.</p>}
    </details>
    <FontLoadingStatus selection={selection} />
  </section>;
}
