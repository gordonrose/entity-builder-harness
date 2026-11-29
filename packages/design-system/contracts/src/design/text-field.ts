import {LayoutInputError} from './validation.js';

/** Fixed surface rules shared by CSS generation and read-only inspection. */
export const textFieldSurfaceConstruction=Object.freeze({
 part:'Field surface',selector:'.ds-text-field-surface',source:'Text-field surface contract',
 declarations:Object.freeze([
  Object.freeze({property:'display',value:'block',description:'Makes the input surface a block within the field.',reason:'Locked to preserve the surface wrapper used by the input and its decorations.'}),
  Object.freeze({property:'position',value:'relative',description:'Provides the positioning reference for decorations inside the input surface.',reason:'Locked so positioned field decorations stay attached to their own surface.'}),
  Object.freeze({property:'min-inline-size',value:'0',description:'Allows the input surface to shrink within the width allocated by its layout.',reason:'Locked to prevent intrinsic content width from forcing the surface outside its layout.'}),
 ]),
});

export const textFieldConstructions=['outline','soft','underline','inset','elevated','double','rail','bracket','sculpted','minimal'] as const;
export const textFieldLabels=['above','inside','notched','beside','bar'] as const;
export const textFieldWidths=['full','short','medium','long'] as const;
export const textFieldAlignments=['start','center','end'] as const;
export interface TextFieldAppearance {
 readonly construction?:typeof textFieldConstructions[number];
 readonly labelPlacement?:typeof textFieldLabels[number];
 readonly width?:typeof textFieldWidths[number];
 readonly alignment?:typeof textFieldAlignments[number];
}
export const defaultTextFieldAppearance=Object.freeze({construction:'outline',labelPlacement:'above',width:'full',alignment:'start'} as const);
/** Closed design choices only. Input content, validation and behaviour stay app-owned. */
export function validateTextFieldAppearance(raw:unknown):TextFieldAppearance{
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))throw new LayoutInputError('fields.policy');
 const vocab={construction:textFieldConstructions,labelPlacement:textFieldLabels,width:textFieldWidths,alignment:textFieldAlignments};
 for(const [key,value]of Object.entries(raw))if(!Object.hasOwn(vocab,key)||!(vocab[key as keyof typeof vocab] as readonly unknown[]).includes(value))throw new LayoutInputError('fields.policy');
 return Object.freeze({...raw});
}
