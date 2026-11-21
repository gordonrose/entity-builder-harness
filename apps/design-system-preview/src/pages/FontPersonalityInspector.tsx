import { useState } from "react";
import {fontAssets,fontPersonality} from "@kanbien/design-catalogue";

import { FontLoadingStatus } from "../inspection/FontLoadingStatus";
import "./font-personality.css";

const roles = ["banner", "heading", "reading", "interface"] as const;
const endpoints = ["conventional", "disruptive", "rational", "emotional", "minimalist", "maximalist", "authoritative", "approachable", "historical", "futuristic", "serious", "playful", "fantasy", "sci-fi", "horror", "romantic", "rural", "urban"] as const;

export function FontPersonalityInspector() {
  const [selected, setSelected] = useState(() => {
    const requested = new URLSearchParams(window.location.search).get("font");
    return fontAssets.find(font => font.id === requested)?.id ?? "kablammo";
  });
  const font = fontAssets.find(font => font.id === selected)!;
  const entry = fontPersonality.fonts.find(entry => entry.id === selected)!;
  const assessment = entry.assessment;
  const weight = assessment && assessment.state !== "stale" ? assessment.instance.weight : font.weights.find(weight => weight === 400) ?? font.weights[0]!;
  const style = assessment && assessment.state !== "stale" ? assessment.instance.style : font.styles.find(style => style === "normal") ?? font.styles[0]!;
  const reviewed = fontPersonality.fonts.filter(entry => entry.assessment?.state === "reviewed").length;
  const pending = fontPersonality.fonts.filter(entry => entry.assessment === null).length;
  const specimen = fontPersonality.specimen;
  return <section className="font-personality" aria-label="Font personality assessments">
    <header>
      <span className="type-workbench-kicker">Individual font / collection assessments</span>
      <h2>Font assessments</h2>
      <p data-testid="personality-coverage">{reviewed} agent-reviewed / {pending} unassessed / {fontPersonality.fonts.length} families</p>
      <p>Fit scores are authored judgments on a 0–100 scale, not measured percentages or statistical certainty. Opposite ends are independent.
        These ratings do not change the existing pairings or recommend mixed profiles.</p>
      <p data-testid="personality-calibration-status">Design assessment: confidence below is the assessor’s judgment, not measured accuracy or independent audience agreement.</p>
    </header>
    <label className="type-workbench-select-label" htmlFor="assessment-font">Assessment font</label>
    <select id="assessment-font" value={selected} onChange={event => {
      const next = fontAssets.find(font => font.id === event.target.value);
      if (next) setSelected(next.id);
    }}>
      <optgroup label="Assessment records">
        {fontPersonality.fonts.filter(entry => entry.assessment !== null).map(entry => <option key={entry.id} value={entry.id}>
          {fontAssets.find(font => font.id === entry.id)!.label} — {entry.assessment!.state}
        </option>)}
      </optgroup>
      <optgroup label="Unassessed">
        {fontPersonality.fonts.filter(entry => entry.assessment === null).map(entry => <option key={entry.id} value={entry.id}>
          {fontAssets.find(font => font.id === entry.id)!.label}
        </option>)}
      </optgroup>
    </select>
    <p data-testid="personality-state">{assessment ? assessment.state + " / agent judgment; no human approval recorded." : "Unassessed — no scores or role eligibility recorded."}</p>
    {assessment?.state === "stale" && <p role="status">Stale assessment: scores refer to earlier evidence and are not eligible for suggestions.</p>}
    <p className="type-workbench-note">{font.label} / {font.version} / {weight} {style} / Latin.
      {assessment && " Ratings apply only to the recorded instance and evaluated uses. Sizes below are 100%-root references and scale with text enlargement."}</p>
    <FontLoadingStatus requests={[{family:font.family, label:font.label, weight, style}]} testId="personality-font-status" />
    <section className="font-personality-specimen" aria-label="Isolated four-role font specimen"
      data-testid="personality-specimen" data-font-id={font.id}
      style={{fontFamily:JSON.stringify(font.family) + ", sans-serif",fontWeight:weight,fontStyle:style}}>
      {roles.map(role => <section key={role}>
        <h3 className="font-personality-label">{role} / {specimen.sizes[role]}px / {weight} {style}</h3>
        <p data-personality-role={role} style={{fontSize:specimen.sizes[role] / 16 + "rem"}}>{specimen[role]}</p>
      </section>)}
    </section>
    <h3>Existing authored endpoint matches</h3>
    <div className="font-personality-table ds-scrollbar--minor" role="region" aria-label="Endpoint match ratings" tabIndex={0}>
      <table>
        <caption>Scores are scoped to this font instance and the stated English/Latin SaaS context.</caption>
        <thead><tr><th scope="col">Extreme</th><th scope="col">Fit /100</th><th scope="col">Assessor confidence</th><th scope="col">Reason and caveat</th></tr></thead>
        <tbody>{endpoints.map(endpoint => {
          const match = assessment?.matches[endpoint];
          const score = match?.score;
          return <tr key={endpoint} data-testid={"match-" + endpoint}>
            <th scope="row">{endpoint}</th>
            <td>{score == null ? "Unscored" : <><span>{score}/100</span><meter min={0} max={100} value={score} aria-label={endpoint + " match"} /></>}</td>
            <td>{match?.confidence ?? "not-assessed"}</td>
            <td>{match?.reason ?? "No assessment recorded."}{match && <small>{match.caveat}</small>}</td>
          </tr>;
        })}</tbody>
      </table>
    </div>
    <h3>Role suitability</h3>
    <dl className="font-personality-roles">{roles.map(role => <div key={role}>
      <dt>{role} — {assessment?.roles[role].status ?? "unknown"}</dt>
      <dd>{assessment?.roles[role].reason ?? "Unassessed; availability is not proof of suitability."}</dd>
    </div>)}</dl>
    <details className="type-workbench-details"><summary>Context, evidence &amp; review</summary>
      <p>{fontPersonality.context.audience}</p><p>{fontPersonality.context.conventionBaseline}</p>
      {assessment ? <>
        <p><a href={assessment.evidence.source} target="_blank" rel="noreferrer">Font source / project information</a> / reviewed {assessment.evidence.sourceReviewedOn}</p>
        <ul>{assessment.evidence.observations.map(note => <li key={note}>{note}</li>)}</ul>
        <p>{assessment.evidence.repeatNotes}</p>
        <p>{assessment.review ? assessment.review.by + " / " + assessment.review.date + " / " + assessment.review.notes : "Visual calibration is pending."}</p>
        <p>{assessment.evidence.captures.length} recorded capture(s); repository report: <code>{assessment.evidence.report}</code></p>
      </> : <p>No evidence or review exists for this family yet. It remains available through existing explicit recipes.</p>}
    </details>
  </section>;
}
