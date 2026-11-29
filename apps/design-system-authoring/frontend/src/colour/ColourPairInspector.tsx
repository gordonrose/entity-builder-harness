import type {ResolvedColours} from "@kanbien/design-system/colour";
export function ColourPairInspector({result}:{result:Pick<ResolvedColours,'roles'|'pairs'>}) {
 return <section className="colour-pairs" aria-labelledby="colour-pairs-title"><h2 id="colour-pairs-title">Applied colour pairs</h2>
  <p className="colour-note">Computed sRGB contrast for these declared pairs—not a whole-page accessibility certificate. Ratios below are displayed to two decimals; pass/fail uses the full value.</p>
  <div className="colour-pair-grid">{result.pairs.map(pair=><article key={pair.label}>
   <div className="colour-pair-sample" style={{color:result.roles[pair.foreground],backgroundColor:result.roles[pair.background]}} aria-hidden="true">
    {pair.minimum===3?<span className="colour-cue-demo" style={{borderColor:result.roles[pair.foreground]}}/>:<>Aa <span>Readable by design</span></>}
   </div>
   <h3>{pair.label}</h3><p>{result.roles[pair.foreground]} / {result.roles[pair.background]}</p>
   <p><strong>{pair.ratio.toFixed(2)}:1</strong> · minimum {pair.minimum}:1 · Pass</p>
  </article>)}</div>
 </section>;
}
