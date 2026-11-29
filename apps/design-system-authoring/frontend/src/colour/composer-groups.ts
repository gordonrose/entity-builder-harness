import type {ColourRole} from '@kanbien/design-system/colour';
export type ComposerAnchor='primary'|'secondary'|'accent'|'neutral';
export const composerGroups:readonly {readonly id:string;readonly title:string;readonly anchor?:ComposerAnchor;readonly roles:readonly ColourRole[]}[]=[
 {id:'primary',title:'Primary',anchor:'primary',roles:['action.primary.background','action.primary.foreground','action.primary.hover','action.primary.active']},
 {id:'secondary',title:'Secondary',anchor:'secondary',roles:['action.secondary.background','action.secondary.foreground']},
 {id:'accent',title:'Accent',anchor:'accent',roles:['accent.background','accent.foreground','accent.subtle','accent.on-subtle']},
 {id:'neutral',title:'Neutral',anchor:'neutral',roles:['border.control','focus.ring']},
 {id:'backgrounds',title:'Backgrounds',roles:['banner.background','surface.page']},
 {id:'surfaces',title:'Surfaces',roles:['surface.section','surface.raised']},
 {id:'statuses',title:'Statuses',roles:['status.success.background','status.success.foreground','status.warning.background','status.warning.foreground','status.error.background','status.error.foreground','status.info.background','status.info.foreground']},
 {id:'text',title:'Text',roles:['text.primary','text.secondary','text.link','banner.foreground']},
];
