import type {ActionColourPart,ActionPolicy,ActionVariant} from '@kanbien/design-system';

/** Normal appearance uses the existing rest map, not an interaction effect. */
export function ActionBaseColours({policy,variant,onEdit}:{policy:ActionPolicy;variant:ActionVariant;onEdit:(part:ActionColourPart,trigger:HTMLButtonElement)=>void}){
 return <fieldset className="action-base-colours"><legend>Default button colours</legend>
  {(['surface','text','border'] as const).map(part=><button key={part} type="button" aria-label={`${part[0]!.toUpperCase()+part.slice(1)} colour`} aria-haspopup="dialog" onClick={e=>onEdit(part,e.currentTarget)}>
   <span>{part[0]!.toUpperCase()+part.slice(1)} colour</span><small>{policy.colours?.rest?.[variant]?.[part]??'Design default'}</small>
  </button>)}
 </fieldset>;
}
