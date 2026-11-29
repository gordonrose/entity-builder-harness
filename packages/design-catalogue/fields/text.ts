import {defaultFieldPolicy,validateFields,resolveFieldAppearance,fieldVariables,type FieldPolicy,type FieldAppearance,type TextFieldAppearance} from '@kanbien/design-system';

export interface TextFieldTemplate {
 readonly id:string;readonly label:string;readonly family:string;readonly description:string;
 readonly global:FieldAppearance;readonly specific:FieldAppearance;
}
const layouts=[
 ['stacked','Stacked','above','A separate label gives the input a clear, conventional reading order.'],
 ['inset-label','Inset label','inside','The label stays inside the upper part of the field, with a separate writing line below it.'],
 ['notched','Notched label','notched','The visible label sits across the top edge, making the field read as one framed object.'],
 ['horizontal','Horizontal label','beside','The label forms a left column; on narrow screens it returns above the writing area.'],
 ['label-bar','Label bar','bar','A distinct label band joins the writing area, useful for structured data entry.'],
] as const;
const families:readonly {id:NonNullable<TextFieldAppearance['construction']>;name:string;radius:string;border:string;intent:string}[]=[
 {id:'outline',name:'Precision',radius:'0.375rem',border:'0.0625rem',intent:'A crisp continuous boundary, restrained corners and no decorative depth.'},
 {id:'soft',name:'Quiet surface',radius:'0.5rem',border:'0.0625rem',intent:'A softly filled surface with a deliberate lower edge instead of a heavy enclosure.'},
 {id:'underline',name:'Editorial',radius:'0rem',border:'0.125rem',intent:'An open writing line: no side enclosure, no filled box, a firm baseline.'},
 {id:'inset',name:'Workbench',radius:'0.5rem',border:'0.0625rem',intent:'A recessed writing well with a small internal shadow, not a floating card.'},
 {id:'elevated',name:'Studio',radius:'0.75rem',border:'0.0625rem',intent:'A raised writing surface with soft external depth and generous breathing room.'},
 {id:'double',name:'Ledger',radius:'0rem',border:'0.1875rem',intent:'A square double-line frame with a deliberate printed-form character.'},
 {id:'rail',name:'Signal',radius:'0.25rem',border:'0.0625rem',intent:'A strong logical-start rail anchors a quieter three-sided frame.'},
 {id:'bracket',name:'Technical',radius:'0rem',border:'0.125rem',intent:'Open top and bottom edges with visible corner brackets and vertical guides.'},
 {id:'sculpted',name:'Contour',radius:'0.375rem',border:'0.125rem',intent:'Opposing generous and compact corners create an asymmetric, sculpted boundary.'},
 {id:'minimal',name:'Inline',radius:'0rem',border:'0.0625rem',intent:'A borderless resting surface for lightweight inline editing; keyboard focus remains explicit.'},
];
/** Fifty original construction/label compositions, not fifty recolours. */
export const textFieldTemplates:readonly TextFieldTemplate[]=Object.freeze(families.flatMap((family,familyIndex)=>layouts.map(([id,name,labelPlacement,intent],layoutIndex)=>{
 const global:FieldAppearance={
  radius:family.radius,borderWidth:family.border,paddingInline:family.id==='elevated'?'1.125rem':'0.875rem',density:'comfortable',focusWidth:2,
  sizes:{controlText:1,label:.875,helper:.8125,error:.8125,gap:.5,minHeight:family.id==='elevated'?3:2.75,paddingBlock:.625},
  colours:{rest:{surface:family.id==='soft'?'surface.section':'surface.raised',text:'text.primary',border:'border.control',label:'text.primary',helper:'text.secondary',error:'status.error.foreground'},hover:{border:'text.link'},focus:{border:'focus.ring',focusRing:'focus.ring'}},
  motion:{control:{effects:['smooth'],duration:140,easing:'ease-out'}},
 };
 const specific:FieldAppearance={text:{construction:family.id,labelPlacement,width:'full',alignment:'start'}};
 const checked=validateFields({...defaultFieldPolicy,...global,elements:{text:specific}});
 const {schema,elements,...validatedGlobal}=checked;
 const number=familyIndex*layouts.length+layoutIndex+1;
 return Object.freeze({id:family.id+'-'+id,label:String(number).padStart(2,'0')+' · '+family.name+' — '+name,family:family.name,description:family.intent+' '+intent,global:Object.freeze(validatedGlobal),specific:elements!.text!});
})));

/** Common primitive changes are global; only text anatomy replaces the text override. */
export function applyTextFieldTemplate(raw:FieldPolicy,id:string):FieldPolicy{
 const policy=validateFields(raw),template=textFieldTemplates.find(t=>t.id===id);
 if(!template)throw new Error('Unknown text field template');
 const colours={...policy.colours};
 for(const [state,parts]of Object.entries(template.global.colours??{}))Object.assign(colours,{[state]:{...colours[state as keyof typeof colours],...parts}});
 return validateFields({...policy,...template.global,sizes:{...policy.sizes,...template.global.sizes},motion:{...policy.motion,...template.global.motion},colours,elements:{...policy.elements,text:template.specific}});
}
/** Exact current appearance only; modified recipes are honestly reported as custom. */
export function matchingTextFieldTemplate(policy:FieldPolicy):string|null{
 const current=JSON.stringify(fieldVariables(policy,'text'));
 return textFieldTemplates.find(t=>JSON.stringify(fieldVariables(applyTextFieldTemplate(policy,t.id),'text'))===current)?.id??null;
}
