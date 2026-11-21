import type {PersonalityRole} from '@kanbien/design-catalogue';
import {eligibleRoleFonts,type RoleFontExperiment} from '../typography/font-choices';
export type {RoleFontExperiment} from '../typography/font-choices';
export function RoleFontMenu({label,role,direction,starting,current,conditioned,onChange}: {
  label:string;role:PersonalityRole;direction:string;starting:{font:string;family:string;weight:number;style:string};
  current:RoleFontExperiment|undefined;conditioned:boolean;onChange:(font:RoleFontExperiment|undefined)=>void;
}) {
  const candidates=eligibleRoleFonts(direction,role,starting.font,conditioned);
  const index=current?Math.max(0,candidates.findIndex(font=>font.id===current.id)+1):0;
  const count=candidates.length+1;
  function cycle(delta:number) {
    if(!candidates.length)return;
    const next=(index+delta+count)%count;
    if(next===0){onChange(undefined);return;}
    const candidate=candidates[next-1];
    if(candidate)onChange(candidate);
  }
  return <span className="type-workbench-font-nav" role="group" aria-label={label+" font alternatives"}
    data-font-controls="ready" data-selected-font={current?.id??""}>
    {([-1,1] as const).map(delta=>{
      const next=(index+delta+count)%count;
      const target=next===0?starting.family:candidates[next-1]!.id;
      const action=delta===-1?"Previous":"Next";
      return <button key={delta} type="button" disabled={!candidates.length} aria-label={action+" "+label+" font"}
        title={candidates.length?action+" eligible font: "+target+(next===0?" (starting pairing)":""):
          "No assessed alternatives match this direction and role"} onClick={()=>cycle(delta)}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d={delta===-1?"m15 18-6-6 6-6":"m9 18 6-6-6-6"}/>
        </svg>
      </button>;
    })}
  </span>;
}
