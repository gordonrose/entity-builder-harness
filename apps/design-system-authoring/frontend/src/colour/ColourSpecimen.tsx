import type {CSSProperties} from "react";
import {isHarmonyPolicy,type ResolvedColours} from "@kanbien/design-system/colour";
type SpecimenColours=Pick<ResolvedColours,'variables'|'selection'>&Partial<Pick<ResolvedColours,'mapping'|'policy'>>;
export function ColourSpecimen({result,idPrefix="colour",accentEmphasis=false}:{result:SpecimenColours;idPrefix?:string;accentEmphasis?:boolean}) {
 return <section className="ds-colour colour-specimen" style={result.variables as CSSProperties} data-ds-colour-theme={result.selection.theme} data-testid={idPrefix==="colour"?"colour-specimen":"comparison-specimen"} aria-label={idPrefix==="colour"?"Live colour specimen":"Comparison colour specimen"}>
  <header className="ds-colour-banner colour-specimen-banner"><p className="colour-specimen-kicker">A little room for possibility</p>
   <h2>Make space for what matters.</h2><p>Bring your ideas together. Find a clear next step. Build something worth sharing.</p>
  </header>
  <section className="colour-specimen-reading"><span data-testid="colour-accent" className={"colour-specimen-accent "+(accentEmphasis||result.mapping?.strategy==="high-contrast-accent"||(result.policy&&isHarmonyPolicy(result.policy)&&result.policy.accentUsage==="bold")?"ds-colour-accent":"ds-colour-accent-subtle")}>A fresh perspective</span><h3>A clearer view of the work</h3>
   <p>Good work starts with a <mark className="ds-colour-accent-subtle">shared understanding</mark>. Give your team a place to gather ideas, ask useful questions and choose what comes next.</p>
   <p className="ds-colour-muted">Supporting text stays readable, even when the surrounding palette becomes more expressive.</p>
   <a href="#colour-families">Explore the colour families</a>
  </section>
  <section className="ds-colour-section colour-specimen-section"><div><h3>One small step forward</h3><p>A supporting section can carry colour without competing with the words.</p></div>
   <div className="ds-colour-raised colour-specimen-card"><h4>Your next project</h4><label htmlFor={idPrefix+"-project"}>Project name</label>
    <input className="ds-colour-input" id={idPrefix+"-project"} defaultValue="A considered beginning"/>
    <div className="colour-specimen-actions"><button type="button" className="ds-colour-action">Start a project</button><button type="button" className="ds-colour-secondary">Save for later</button></div>
    <small>Visual control specimens only; these actions do not save or submit.</small>
   </div>
  </section>
  <section className="colour-specimen-statuses" aria-label={idPrefix==="colour"?"Status colour examples":"Comparison status colour examples"}>
   <p className="ds-colour-info"><strong>Information:</strong> Your next review is on Friday.</p>
   <p className="ds-colour-success"><strong>Success:</strong> Your changes have been saved.</p>
   <p className="ds-colour-warning"><strong>Warning:</strong> Review the details before continuing.</p>
   <p className="ds-colour-error"><strong>Error:</strong> A project name is required.</p>
  </section>
 </section>;
}
