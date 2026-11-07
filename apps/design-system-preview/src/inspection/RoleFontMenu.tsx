import {artDirection,typographyCalibrations,fontAssets,fontPersonality,fontProfiles,personalityEndpoints,selectFontCandidates,type BundledFontId,type PersonalityRole} from "@kanbien/design-catalogue";


export interface RoleFontExperiment {
  id: BundledFontId; family: string; cssFamily: string; weight: number; style: "normal" | "italic";
  restricted: boolean; reason: string;
}
export function RoleFontMenu({label,role,direction,starting,current,conditioned,onChange}: {
  label:string;role:PersonalityRole;direction:string;starting:{font:string;family:string;weight:number;style:string};
  current:RoleFontExperiment|undefined;conditioned:boolean;onChange:(font:RoleFontExperiment|undefined)=>void;
}) {
  const registered=typographyCalibrations.find(reference=>reference.id===direction);
  const reference=artDirection.references.find(reference=>reference.id===direction);
  const active=personalityEndpoints.filter(endpoint=>reference&&Object.values(reference.spectra).includes(endpoint));
  const neutral=registered?.id==="neutral",endpoint=active[0];
  const neutralFonts=new Set<string>(registered?.pairings.map(pairing=>pairing.roles[role].font));
  const result=selectFontCandidates(fontPersonality,fontAssets,{endpoint:endpoint??"conventional",role,
    minimumFit:neutral?0:75,includeRestrictedDisplay:role==="banner"&&conditioned});
  const candidates=result.ok&&registered&&(neutral||active.length===1)?result.candidates.filter(font=>font.id!==starting.font&&(!neutral||neutralFonts.has(font.id))):[];
  if(neutral)candidates.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  const index=current?Math.max(0,candidates.findIndex(font=>font.id===current.id)+1):0;
  const count=candidates.length+1;
  function cycle(delta:number) {
    if(!candidates.length)return;
    const next=(index+delta+count)%count;
    if(next===0){onChange(undefined);return;}
    const candidate=candidates[next-1];
    const asset=fontAssets.find(font=>font.id===candidate?.id);
    const profile=fontProfiles.find(font=>font.id===candidate?.id);
    if(!candidate||!asset||!profile)return;
    onChange({id:asset.id,family:asset.family,cssFamily:profile.cssFamily,weight:candidate.instance.weight,
      style:candidate.instance.style,restricted:candidate.roleStatus==="restricted",reason:candidate.roleReason});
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
