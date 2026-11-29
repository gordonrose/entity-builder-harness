import {colourRoles,type ColourRole} from '@kanbien/design-system/colour';
import {Button} from '@kanbien/design-system';

/** Shared inspection chrome; a semantic role, never a raw paint value, is saved. */
export function PaletteRolePicker({part,roles,selected,onSelect,defaultLabel='Use theme default'}:{part:string;roles:Readonly<Record<ColourRole,string>>;selected:ColourRole|undefined;onSelect:(role:ColourRole|undefined)=>void;defaultLabel?:string}){
 return <div role="group" aria-label={`${part} palette colours`}>
  <Button variant="secondary" size="small" className="action-colour-default" aria-pressed={!selected} onClick={()=>onSelect(undefined)}>{defaultLabel}</Button>
  <div className="action-colour-swatches">{colourRoles.map(role=><Button variant="secondary" size="small" key={role} aria-pressed={selected===role} onClick={()=>onSelect(role)} aria-label={`Use ${role} ${roles[role]} for ${part}`}>
   <span className="action-colour-chip" aria-hidden="true" style={{backgroundColor:roles[role]}}/><span>{role}</span><code>{roles[role]}</code>
  </Button>)}</div>
 </div>;
}
