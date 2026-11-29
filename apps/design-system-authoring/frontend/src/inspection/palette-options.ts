import {type ColourRole} from '@kanbien/design-system/colour';
import {composerGroups} from '../colour/composer-groups';

const labels:Readonly<Record<ColourRole,string>>={
 'action.primary.background':'Primary colour','action.primary.foreground':'On primary',
 'action.primary.hover':'Primary hover','action.primary.active':'Primary pressed',
 'action.secondary.background':'Secondary colour','action.secondary.foreground':'On secondary',
 'accent.background':'Accent colour','accent.foreground':'On accent','accent.subtle':'Subtle accent','accent.on-subtle':'On subtle accent',
 'border.control':'Control border','focus.ring':'Focus indicator','banner.background':'Banner background','banner.foreground':'Banner text',
 'surface.page':'Page background','surface.section':'Section surface','surface.raised':'Raised surface',
 'status.success.background':'Success surface','status.success.foreground':'Success text',
 'status.warning.background':'Warning surface','status.warning.foreground':'Warning text',
 'status.error.background':'Error surface','status.error.foreground':'Error text',
 'status.info.background':'Information surface','status.info.foreground':'Information text',
 'text.primary':'Primary text','text.secondary':'Secondary text','text.link':'Link text',
};
export const paletteRoleLabel=(role:ColourRole)=>labels[role];
export interface PaletteOption{
 readonly hex:string;readonly label:string;readonly group:string;
 readonly roles:readonly ColourRole[];readonly neutralDefault:boolean;
}
/** One row per paint, not one row per alias. Semantic bindings remain available. */
export function paletteOptions(roles:Readonly<Record<ColourRole,string>>,neutralBlack=true):readonly PaletteOption[]{
 const options=new Map<string,{hex:string;label:string;group:string;roles:ColourRole[];neutralDefault:boolean}>();
 if(neutralBlack)options.set('#000000',{hex:'#000000',label:'Neutral black',group:'Default',roles:[],neutralDefault:true});
 for(const group of composerGroups)for(const role of group.roles){
  const hex=roles[role].toUpperCase(),existing=options.get(hex);
  if(existing)existing.roles.push(role);
  else options.set(hex,{hex,label:labels[role],group:group.title,roles:[role],neutralDefault:false});
 }
 return Object.freeze([...options.values()].map(option=>Object.freeze({...option,roles:Object.freeze(option.roles)})));
}
