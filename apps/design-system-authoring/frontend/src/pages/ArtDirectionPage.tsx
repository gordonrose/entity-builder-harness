import { useState } from "react";
import {Grid,GridItem,Heading,PageContainer,Text} from "@kanbien/design-system";
import {artDirection,brandProfiles,brandTypographyOptions,bundledFontFamilies,typographyCalibrations,DesignProvider,type ArtDirectionReference,type BrandTypographySelection} from "@kanbien/design-catalogue";

import { FontLoadingStatus, type FontRequest } from "../inspection/FontLoadingStatus";
import "./art-direction.css";

function Guidance({ title, items }: { title: string; items: readonly string[] }) {
  return <div><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>;
}
function DirectionSample({ reference, baseline = false, legacy = false }: { reference: ArtDirectionReference; baseline?: boolean; legacy?: boolean }) {
  const calibration = typographyCalibrations.find(item => item.id === reference.id)!;
  const profileId = reference.sample.kind === "legacy-four-axis" ? reference.sample.profile : undefined;
  const profile = brandProfiles.find(profile => profile.id === profileId);
  if (legacy && !profile) return null;
  const option = profile && brandTypographyOptions.find(option =>
    option.profile === profile.id && option.pairing === profile.defaultPairing && option.preset === profile.defaultPreset)!;
  const selection = option && {profile:option.profile,pairing:option.pairing,preset:option.preset} as BrandTypographySelection;
  const pairing = profile?.pairings.find(pair => pair.id === selection?.pairing);
  const channels = ["banner","heading","reading","interface"] as const;
  const requests: FontRequest[] = legacy ? (["banner","heading","body"] as const).map(role => {
    const font = bundledFontFamilies.find(font => font.id === pairing![role])!;
    return {family:font.family,label:font.label,weight:role === "banner" ? pairing!.bannerWeight : role === "heading" ? profile!.headingWeight : 400,style:"normal"};
  }) : channels.map(role => {
    const face = calibration.roles[role];
    return {family:face.family,label:face.family,weight:face.weight,style:face.style};
  });
  const content = <PageContainer width="full"><Grid composition="single"><GridItem>
    <Heading level={3} variant="banner">{artDirection.sampleContent.banner}</Heading>
    <Heading level={4} variant="heading-2">{artDirection.sampleContent.heading}</Heading>
    <Text>{artDirection.sampleContent.body}</Text>
    <section className="art-direction-interface-sample" aria-label="Interface text example">
      <Text variant="caption">{artDirection.sampleContent.interfaceLabel}</Text>
      <Text variant="helper">{artDirection.sampleContent.interfaceHelp}</Text>
      <Text variant="helper">INV-017 · 1,024.50 · I l 1 O 0</Text>
    </section>
  </GridItem></Grid></PageContainer>;
  return <section className="art-direction-sample" aria-label={baseline ? "Neutral comparison sample" : "Selected direction sample"}
    data-testid={baseline ? "art-neutral-sample" : "art-selected-sample"} data-reference={reference.id}
    data-treatment={legacy ? "legacy" : calibration.id}>
    <h2>{baseline ? "Neutral comparison" : reference.label}</h2>
    <p className="art-direction-warning">{legacy ? "Legacy four-axis comparison — not an approved target." :
      "Proposed calibration — actual bundled faces, awaiting visual review."}</p>
    {legacy ? <DesignProvider design="design-one" typography={selection!}>{content}</DesignProvider> :
      <DesignProvider design="design-one" calibration={calibration.id}>{content}</DesignProvider>}
    <dl className="art-direction-fonts">{requests.map((request,index) =>
      <div key={index}><dt>{["Banner","Product heading","Reading","Interface"][index]}</dt>
        <dd>{request.label} / {request.weight} / {request.style}</dd></div>)}</dl>
    <FontLoadingStatus requests={requests} testId={baseline ? "art-neutral-font-status" : "art-selected-font-status"} />
    <p className="stage-note">Typography only. Colour, shape, layout and motion are not being changed here.</p>
  </section>;
}
export function ArtDirectionPage() {
  const [mode, setMode] = useState<"calibration" | "legacy">("calibration");
  const [selected, setSelected] = useState<ArtDirectionReference["id"]>("neutral");
  const reference = artDirection.references.find(reference => reference.id === selected)!;
  const calibration = typographyCalibrations.find(item => item.id === selected)!;
  const neutral = artDirection.references.find(reference => reference.id === "neutral")!;
  return <main className="preview-page art-direction-page">
    <header className="preview-header">
      <h1>Brand art direction</h1>
      <p>Proposed shared brief / revision {artDirection.revision}. Review the intended direction separately from whether the selected typography treatment succeeds.</p>
    </header>
    <details className="preview-disclosure">
      <summary>Assumed context and non-negotiable requirements</summary>
      <p>{artDirection.context.audience} {artDirection.context.category} {artDirection.context.language}</p>
      <p>Usage: product interface and marketing. These are default assumptions, not audience research.</p>
      <ul>{artDirection.invariants.map(item => <li key={item}>{item}</li>)}</ul>
    </details>
    <details className="preview-disclosure">
      <summary>Nine spectra / all five positions</summary>
      {artDirection.axes.map(axis => <section key={axis.id} aria-label={axis.label}>
        <h2>{axis.label}</h2><p>{axis.question}</p>
        <ol>{axis.positions.map(position => <li key={position.id}>
          <h3>{position.id}</h3><p>{position.intent}</p>
          <p>Encourage: {position.encourage.join(" ")}</p><p>Avoid: {position.avoid.join(" ")}</p>
        </li>)}</ol><Guidance title="Does not imply" items={axis.notImplied} />
      </section>)}
    </details>
    <details className="preview-disclosure">
      <summary>Expression rules / display, reading and interface</summary>
      <p>Choose constraints by what the text does, not whether the page is called marketing or product.</p>
      <div className="art-direction-role-policies">{artDirection.rolePolicies.map(policy =>
        <section key={policy.id} aria-label={policy.label} data-typography-channel={policy.id}>
          <h2>{policy.label}</h2><p>{policy.purpose}</p><p>Examples: {policy.examples.join("; ")}</p>
          <Guidance title="Allowed" items={policy.allow} /><Guidance title="Required" items={policy.require} />
          <Guidance title="Forbidden" items={policy.forbid} />
        </section>)}</div>
    </details>
    <section aria-label="Reference directions">
      <h2>Nineteen proposed reference directions</h2>
      <p>Each extreme changes one axis; the other three remain neutral. Selecting a board is not approval and is not saved.</p>
      <div className="art-direction-choices" role="group" aria-label="Choose a reference direction">
        {artDirection.references.map(ref => <button type="button" key={ref.id} aria-pressed={selected === ref.id}
          onClick={() => setSelected(ref.id)}>{ref.label}</button>)}
      </div>
    </section>
    <section className="art-direction-brief" aria-label="Proposed direction brief" data-testid="art-direction-brief"
      data-reference={reference.id} data-review-status={reference.status}>
      <h2>{reference.label} — proposed brief</h2>
      <p>{reference.intent}</p>
      <dl className="art-direction-spectra">{Object.entries(reference.spectra).map(([axis, position]) =>
        <div key={axis}><dt>{axis}</dt><dd>{position}</dd></div>)}</dl>
      <details className="preview-disclosure"><summary>Overall encouragement and cautions</summary>
        <Guidance title="Encourage" items={reference.encourage} /><Guidance title="Avoid" items={reference.avoid} />
      </details>
      <h3>Observable typography requirements</h3>
      <div className="art-direction-role-guidance">{(["display", "reading", "interface"] as const).map(channel =>
        <section key={channel} aria-label={channel + " requirements"} data-typography-channel={channel}>
          <h3>{artDirection.rolePolicies.find(policy => policy.id === channel)!.label}</h3>
          <Guidance title="Must show" items={reference.typography[channel].mustShow} />
          <details><summary>Options and limits</summary>
            <Guidance title="May use" items={reference.typography[channel].mayUse} />
            <Guidance title="Must not" items={reference.typography[channel].mustNot} />
          </details>
        </section>)}</div>
      <details className="preview-disclosure"><summary>Future subset guidance</summary>
        <h3>Conceptual directions — not implemented token values</h3>
        <dl>{Object.entries(reference.domains).map(([domain, direction]) => <div key={domain}><dt>{domain}</dt><dd>{direction}</dd></div>)}</dl>
      </details>
      <h3>Review question</h3><p data-testid="art-review-question">{reference.reviewQuestion}</p>
      <p>{mode === "calibration" ? "Assess this proposed treatment against the brief and its role constraints; a rendered sample is not approval." : reference.sample.kind === "uncalibrated" ?
        "The legacy engine had no sample for this direction. The separate proposed calibration below now supplies a treatment for review." :
        "Assess the definition first, then the legacy comparison. If it fails, change the mapping rather than redefining the direction to justify it."} Share keep/change/reject feedback in the conversation; this page does not record approval.</p>
    </section>
    <fieldset className="art-direction-mode"><legend>Font samples</legend>
      <label><input type="radio" name="art-sample-mode" checked={mode === "calibration"} onChange={() => setMode("calibration")} />Proposed calibration</label>
      <label><input type="radio" name="art-sample-mode" checked={mode === "legacy"} onChange={() => setMode("legacy")} />Legacy comparison</label>
    </fieldset>
    {mode === "calibration" && <section aria-label="Typography treatment rationale" data-testid="calibration-rationale">
      <h2>{calibration.label}</h2><p>{calibration.rationale}</p>
      <p><strong>Watch for:</strong> {calibration.watchFor}</p>
      <details><summary>Why these role choices?</summary><dl>{Object.entries(calibration.roles).map(([role,face]) =>
        <div key={role}><dt>{role}: {face.family} / {face.weight} / {face.style}</dt><dd>{face.reason}</dd></div>)}</dl></details>
    </section>}
    <p className="art-direction-warning" data-testid="art-sample-state" data-sample-state={mode === "calibration" ? "proposed-calibration" : reference.sample.kind}>
      {mode === "calibration" ? "A proposed, explicitly authored treatment — not an approved recommendation or a general nine-axis resolver." : reference.sample.kind === "uncalibrated" ? "No legacy font sample: " + reference.sample.reason :
        "The sample below is a legacy four-axis comparison. Its visual fit remains unresolved; it does not implement this revised brief."}
    </p>
    <div className="art-direction-comparison">
      <DirectionSample reference={reference} legacy={mode === "legacy"} />
      {selected !== "neutral" && <DirectionSample reference={neutral} baseline legacy={mode === "legacy"} />}
    </div>
    <footer className="preview-footer">All creative directions await user review. Nineteen anchors do not validate 1,953,125 possible combinations. The existing Typography page still uses its separate four-axis/625-profile engine.</footer>
  </main>;
}
import '@kanbien/design-catalogue/typography.css';
