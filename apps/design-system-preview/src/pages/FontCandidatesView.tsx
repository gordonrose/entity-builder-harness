import { useState } from "react";
import {fontAssets,fontPersonality,personalityEndpoints,selectFontCandidates,typographyCalibrations,type PersonalityEndpoint,type PersonalityRole} from "@kanbien/design-catalogue";
import { FontLoadingStatus } from "../inspection/FontLoadingStatus";


const roles: readonly PersonalityRole[] = ["banner","heading","reading","interface"];
const recipes = typographyCalibrations.flatMap(anchor => anchor.pairings.map(pairing => ({anchor:anchor.id,pairing})));
const used = new Set(recipes.flatMap(({pairing}) => Object.values(pairing.roles).map(face => face.font)));

export function FontCandidatesView() {
  const [endpoint,setEndpoint] = useState<PersonalityEndpoint>("urban");
  const [role,setRole] = useState<PersonalityRole>("banner");
  const [minimumFit,setMinimumFit] = useState<0|25|50|75|100>(75);
  const [conditioned,setConditioned] = useState(false);
  const result = selectFontCandidates(fontPersonality,fontAssets,{endpoint,role,minimumFit,includeRestrictedDisplay:conditioned});
  const display = role === "banner";
  return <section aria-label="Assessment-based font candidates" className="font-candidates">
    <span className="type-workbench-kicker">Assessed catalogue / explainable shortlist</span>
    <h2>Find a font for the direction</h2>
    <p data-testid="candidate-coverage">{fontPersonality.fonts.length} assessed families / {used.size} used in {recipes.length} pairings / {fontPersonality.fonts.length-used.size} not yet paired</p>
    <p>Choose one extreme and a job for the font. Fit is the existing authored /100 judgment, not measured accuracy.
      Candidates are ordered by fit, then font ID; confidence does not secretly change the order.</p>
    <div className="font-candidate-controls">
      <div><label htmlFor="candidate-endpoint">Target extreme</label><select id="candidate-endpoint" value={endpoint} onChange={e=>setEndpoint(e.target.value as PersonalityEndpoint)}>
        {personalityEndpoints.map(id=><option key={id} value={id}>{id}</option>)}
      </select></div>
      <div><label htmlFor="candidate-role">Usage role</label><select id="candidate-role" value={role} onChange={e=>{setRole(e.target.value as PersonalityRole);setConditioned(false);}}>
        {roles.map(id=><option key={id} value={id}>{id}</option>)}
      </select></div>
      <div><label htmlFor="candidate-fit">Minimum authored fit</label><select id="candidate-fit" value={minimumFit} onChange={e=>setMinimumFit(Number(e.target.value) as typeof minimumFit)}>
        {[100,75,50,25,0].map(value=><option key={value} value={value}>{value}/100</option>)}
      </select></div>
    </div>
    <label className="font-candidate-condition"><input type="checkbox" checked={conditioned} disabled={!display}
      onChange={e=>setConditioned(e.target.checked)} /> Include restricted short-large display candidates</label>
    <p className="type-workbench-note">Supported exact native instances only by default. Restricted heading, reading and interface roles never enter this shortlist.
      Missing, draft, stale, rejected, unknown and incompatible asset records are excluded. A shortlist is not a reviewed pairing.</p>
    {!result.ok ? <p role="alert">The candidate request is invalid.</p> : <>
      <p role="status" data-testid="candidate-count">{result.candidates.length} matches / {result.eligible} role-eligible / {result.considered} considered</p>
      {!result.candidates.length && <p data-testid="candidate-empty">No assessed candidates meet this request. Lower the fit threshold or choose another role; restrictions have not been relaxed.</p>}
      <div className="font-candidate-results">{result.candidates.map(candidate=>{
        const asset=fontAssets.find(font=>font.id===candidate.id)!;
        const appearances=recipes.filter(({pairing})=>pairing.roles[role].font===candidate.id);
        const strong=candidate.otherMatches.filter(({match})=>match.score!==null&&match.score>=75);
        return <article key={candidate.id} data-testid={"candidate-"+candidate.id}>
          <header><h3>{asset.label}</h3><strong>{candidate.match.score}/100</strong></header>
          <p className="font-candidate-specimen" data-testid="candidate-specimen" data-candidate-role={role}
            style={{fontFamily:JSON.stringify(asset.family)+", sans-serif",fontWeight:candidate.instance.weight,
              fontStyle:candidate.instance.style,fontSize:fontPersonality.specimen.sizes[role]/16+"rem"}}>
            {fontPersonality.specimen[role]}
          </p>
          <FontLoadingStatus requests={[{family:asset.family,label:asset.label,...candidate.instance}]} testId="candidate-font-status" />
          <p className="type-workbench-note">Assessor confidence: {candidate.match.confidence} / {role}: {candidate.roleStatus} / native {candidate.instance.weight} {candidate.instance.style}</p>
          <p>{candidate.match.reason}</p><p><strong>Watch for:</strong> {candidate.match.caveat}</p>
          <p><strong>Role conditions:</strong> {candidate.roleReason}</p>
          <p><strong>Other strong signals:</strong> {strong.length?strong.map(({endpoint,match})=>endpoint+" "+match.score+"/100").join(" · "):"None at 75/100 or above. This does not prove neutrality."}</p>
          <details><summary>All other endpoint judgments</summary><dl>
            {candidate.otherMatches.map(({endpoint,match})=><div key={endpoint}><dt>{endpoint}: {match.score===null?"Unscored":match.score+"/100"} / {match.confidence}</dt><dd>{match.reason} {match.caveat}</dd></div>)}
          </dl></details>
          <p><a href={"/typography?view=fonts&font="+candidate.id}>Inspect actual font specimen</a></p>
          {appearances.length ? <p>{appearances.length} authored pairing(s) use this {role}. <a href={"/typography?direction="+appearances[0]!.anchor+"&pairing="+appearances[0]!.pairing.id}>Open a paired specimen</a></p>
            : <p className="type-workbench-note">Not yet paired in this role. Catalogue inclusion is not pairing approval.</p>}
        </article>;
      })}</div>
    </>}
  </section>;
}
