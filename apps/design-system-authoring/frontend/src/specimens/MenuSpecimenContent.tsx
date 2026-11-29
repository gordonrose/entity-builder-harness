import {MenuSection} from '@kanbien/design-system';

const groups=[
 {title:'Workspace',items:['Overview','Projects','Activity','People','Files','Settings']},
 {title:'Saved views',items:Array.from({length:12},(_,index)=>'Saved view '+(index+1))},
 {title:'Reports',items:['Progress','Workload','Delivery','Quality','Capacity','History']},
];
/** Shared sample content only; MenuSection owns typography, pinning and disclosure. */
export function MenuSpecimenContent({selected,onSelect,contentId}:{selected:string;onSelect:(label:string)=>void;contentId:string}){
 return <>{groups.map(group=><MenuSection key={group.title} title={group.title}>{group.items.map(label=><a key={label} href={'#'+contentId} className="ds-menu-link" aria-current={selected===label?'page':undefined} onClick={event=>{event.preventDefault();onSelect(label);}}>{label}</a>)}</MenuSection>)}</>;
}
