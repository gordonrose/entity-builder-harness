import {LayoutInputError} from './validation.js';
import {colourRoles,type ColourRole} from './01.tokens/colour-roles.js';
import {validateSelectionPanelOverrides,type SelectionPanelOverrides} from './selection-panel';
export {selectionPanelPresentation,validateSelectionPanelOverrides,resolveSelectionPanel,type SelectionPanelOverrides} from './selection-panel';
export {defaultSliderSettings,validateSliderSettings,sliderMarkShapes,sliderMarkPositions,sliderStepLabelModes,sliderStepLabelPositions,sliderSelectedLabelStyles,sliderValueDisplays,sliderThumbShapes,sliderSizeRanges,sliderMarkLimit,defaultSliderRange,sliderVariables,sliderPositionVariables,type SliderSettings} from './slider';

export interface FieldAxis<Unit extends string> {readonly unit:Unit;readonly min:number;readonly initial:number;readonly max:number}
export interface TextAreaSettings {
 readonly height:FieldAxis<'lines'|'viewport'>;
 readonly width:FieldAxis<'grid'|'characters'|'viewport'>;
 readonly grow:boolean;
 /** Native corner grip; omitted retains the original auto-grow/vertical policy. */
 readonly resize?:'none'|'vertical'|'horizontal'|'both';
}
export const defaultTextAreaSettings:TextAreaSettings=Object.freeze({height:Object.freeze({unit:'lines',min:3,initial:4,max:12}),width:Object.freeze({unit:'grid',min:1,initial:24,max:24}),grow:false});
export const dropdownStates=['rest','hover','active','disabled','checked'] as const;
export type DropdownState=typeof dropdownStates[number];
/** Inline controls retain an accessible name without a separate form-label row. */
export const selectPresentations=['field','inline'] as const;
export type SelectPresentation=typeof selectPresentations[number];
export function validateSelectPresentation(raw:unknown):SelectPresentation{
 if(!selectPresentations.includes(raw as SelectPresentation))throw new LayoutInputError('fields.props');
 return raw as SelectPresentation;
}
const inlineSelectRecipe=Object.freeze({whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',rowLines:1});
export function selectPresentationVariables(presentation:SelectPresentation):Record<string,string>{
 return presentation==='inline'?{'--ds-select-value-white-space':inlineSelectRecipe.whiteSpace,'--ds-select-value-overflow':inlineSelectRecipe.overflow,'--ds-select-value-text-overflow':inlineSelectRecipe.textOverflow,'--ds-dropdown-row-lines':String(inlineSelectRecipe.rowLines)}:{};
}
export interface DropdownPaint {readonly surface:ColourRole;readonly text:ColourRole;readonly surfaceSteps:number;readonly textSteps:number}
export interface SelectThumbnailBorder {readonly width:number;readonly style:'solid'|'dashed'|'dotted'|'double';readonly colour:ColourRole;readonly steps:number}
export interface SelectThumbnailSettings {readonly lines:1|2|3;readonly shape:'square'|'circle';readonly border?:SelectThumbnailBorder}
export const defaultSelectThumbnailSettings:SelectThumbnailSettings=Object.freeze({lines:1,shape:'square',border:Object.freeze({width:1,style:'solid',colour:'border.control',steps:0})});
/** Popup growth is independent of the trigger's allocated field width. */
export const dropdownPopupWidthModes=Object.freeze(['trigger','content'] as const);
export interface DropdownPopupWidth {readonly mode:typeof dropdownPopupWidthModes[number];readonly max:number}
export const dropdownPopupWidthRange=Object.freeze({minimum:8,maximum:80});
export const defaultDropdownPopupWidth:DropdownPopupWidth=Object.freeze({mode:'content',max:24});
export const dropdownPopupWidthRecipes=Object.freeze({intrinsic:'max-content',triggerMaximum:'0rem'});
/** Existing popup anchor clearance, owned here rather than in its positioning engine. */
export const dropdownPlacementRecipe=Object.freeze({viewportInset:8,anchorGap:4,minimum:0,axisEdges:2,automatic:'auto',position:'anchor'} as const);
export const textAreaMeasurementRecipe=Object.freeze({frameExtra:0,boxExtra:0,lastWidth:-1,minimum:0,maximumProbe:'min(100%,var(--ds-textarea-width-max,100%))',minimumProbe:'min(100%,var(--ds-textarea-width-min,0px))'});
export interface DropdownSettings {
 /** Omitted inherits content growth capped at the shared default. Wider triggers remain a minimum; viewport space wins. */
 readonly popupWidth?:DropdownPopupWidth;
 /** Minimum content height for the selected field and options, in text lines. */
 readonly rowLines?:1|2|3;
 /** Panel-only ordering; omitted retains source order in one options area. */
 readonly multiSelect?:{readonly selectedFirst:boolean;readonly separateSelected:boolean};
 /** Modal selection sheet; omitted properties inherit the shared Side Panel. */
 readonly selectionPanel?:SelectionPanelOverrides;
 /** Used only by SimpleSelectThumbnail; all other dropdown settings are shared. */
 readonly thumbnail?:SelectThumbnailSettings;
 readonly arrow:'chevron'|'triangle';readonly arrowBehaviour:'down'|'rotate';readonly search:boolean;
 /** Popup height in rem; further constrained to available viewport space. */
 readonly minHeight:number;readonly maxHeight:number;
 readonly surface:ColourRole;readonly surfaceSteps:number;
 /** Attached search header; omitted means follow the dropdown surface. */
 readonly searchHeader?:{readonly surface:ColourRole;readonly surfaceSteps:number};
 readonly separator:{readonly enabled:boolean;readonly colour:ColourRole;readonly steps:number;readonly width:number;readonly style:'solid'|'dashed'|'dotted'};
 readonly hoverEffect:'fill'|'underline'|'none';readonly clickEffect:'fill'|'inset'|'none';readonly disabledEffect:'muted'|'strike';readonly duration:number;
 readonly options?:Readonly<Partial<Record<DropdownState,DropdownPaint>>>;
}
export const defaultDropdownSettings:DropdownSettings=Object.freeze({popupWidth:defaultDropdownPopupWidth,arrow:'chevron',arrowBehaviour:'rotate',search:false,minHeight:4,maxHeight:16,surface:'surface.raised',surfaceSteps:0,separator:Object.freeze({enabled:true,colour:'border.control',steps:0,width:1,style:'solid'}),hoverEffect:'fill',clickEffect:'inset',disabledEffect:'muted',duration:120});
export function dropdownOptionPaint(p:DropdownSettings,state:DropdownState,fallback:Partial<DropdownPaint>={}):DropdownPaint{
 const defaults:DropdownPaint={surface:state==='hover'?'surface.section':state==='active'?'action.primary.background':state==='checked'?'accent.subtle':p.surface,text:state==='active'?'action.primary.foreground':state==='checked'?'accent.on-subtle':state==='disabled'?'text.secondary':'text.primary',surfaceSteps:state==='rest'||state==='disabled'?p.surfaceSteps:0,textSteps:0};
 return p.options?.[state]??{...defaults,...fallback};
}
/** Presentation precedence shared by option-row paint and its child contrast context. */
export function dropdownOptionState(p:DropdownSettings,state:{disabled:boolean;pressed:boolean;selected:boolean;hovered:boolean}):DropdownState{
 return state.disabled?'disabled':state.pressed&&p.clickEffect==='fill'?'active':state.selected?'checked':state.hovered&&p.hoverEffect==='fill'?'hover':'rest';
}
const fail=():never=>{throw new LayoutInputError('fields.policy');};
function shape(raw:unknown,keys:readonly string[],required=keys){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return fail();
 const p=raw as Record<string,unknown>;
 if(Object.keys(p).some(k=>!keys.includes(k))||required.some(k=>!Object.hasOwn(p,k)))return fail();
 return p;
}
function number(value:unknown,min:number,max:number,integer=false):number{
 if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max||integer&&!Number.isInteger(value))return fail();return value;
}
function role(value:unknown):ColourRole{if(!colourRoles.includes(value as ColourRole))return fail();return value as ColourRole;}
function member<T extends string>(value:unknown,allowed:readonly T[]):T{if(!allowed.includes(value as T))return fail();return value as T;}
function axis<U extends string>(raw:unknown,units:readonly U[],maximum:number):FieldAxis<U>{
 const p=shape(raw,['unit','min','initial','max']),unit=member(p.unit,units),limit=unit==='viewport'?100:unit==='grid'?24:maximum;
 const min=number(p.min,1,limit,unit==='grid'),initial=number(p.initial,1,limit,unit==='grid'),max=number(p.max,1,limit,unit==='grid');
 if(min>initial||initial>max)return fail();return Object.freeze({unit,min,initial,max});
}
export function validateTextAreaSettings(raw:unknown):TextAreaSettings{
 const p=shape(raw,['height','width','grow','resize'],['height','width','grow']);if(typeof p.grow!=='boolean')return fail();
 return Object.freeze({height:axis(p.height,['lines','viewport'],200),width:axis(p.width,['grid','characters','viewport'],300),grow:p.grow,...(Object.hasOwn(p,'resize')?{resize:member(p.resize,['none','vertical','horizontal','both'])}:{})});
}
export function validateDropdownSettings(raw:unknown):DropdownSettings{
 const keys=['arrow','arrowBehaviour','search','minHeight','maxHeight','surface','surfaceSteps','separator','hoverEffect','clickEffect','disabledEffect','duration','options','searchHeader','thumbnail','rowLines','multiSelect','selectionPanel','popupWidth'];
 const p=shape(raw,keys,keys.filter(k=>!['options','searchHeader','thumbnail','rowLines','multiSelect','selectionPanel','popupWidth'].includes(k)));
 if(typeof p.search!=='boolean')return fail();
 const minHeight=number(p.minHeight,2,40),maxHeight=number(p.maxHeight,2,40);if(minHeight>maxHeight)return fail();
 const s=shape(p.separator,['enabled','colour','steps','width','style']);if(typeof s.enabled!=='boolean')return fail();
 let popupWidth:DropdownPopupWidth|undefined;
 if(Object.hasOwn(p,'popupWidth')){
  const w=shape(p.popupWidth,['mode','max']);
  popupWidth=Object.freeze({mode:member(w.mode,dropdownPopupWidthModes),max:number(w.max,dropdownPopupWidthRange.minimum,dropdownPopupWidthRange.maximum,true)});
 }
 let options:DropdownSettings['options'];
 let searchHeader:DropdownSettings['searchHeader'];
 let thumbnail:SelectThumbnailSettings|undefined;
 let multiSelect:DropdownSettings['multiSelect'];
 if(Object.hasOwn(p,'multiSelect')){const m=shape(p.multiSelect,['selectedFirst','separateSelected']);if(typeof m.selectedFirst!=='boolean'||typeof m.separateSelected!=='boolean')return fail();multiSelect=Object.freeze({selectedFirst:m.selectedFirst,separateSelected:m.separateSelected});}
 if(Object.hasOwn(p,'thumbnail')){
  const t=shape(p.thumbnail,['lines','shape','border'],['lines','shape']);
  let border:SelectThumbnailBorder|undefined;
  if(Object.hasOwn(t,'border')){const b=shape(t.border,['width','style','colour','steps']);border=Object.freeze({width:number(b.width,0,4),style:member(b.style,['solid','dashed','dotted','double']),colour:role(b.colour),steps:number(b.steps,-25,25,true)});}
  thumbnail=Object.freeze({lines:number(t.lines,1,3,true) as 1|2|3,shape:member(t.shape,['square','circle']),...(border?{border}:{})});
 }
 if(Object.hasOwn(p,'searchHeader')){
  const h=shape(p.searchHeader,['surface','surfaceSteps']);
  searchHeader=Object.freeze({surface:role(h.surface),surfaceSteps:number(h.surfaceSteps,-25,25,true)});
 }
 if(Object.hasOwn(p,'options')){
  const states=shape(p.options,dropdownStates,[]);
  options=Object.freeze(Object.fromEntries(Object.entries(states).map(([state,raw])=>{
   const q=shape(raw,['surface','text','surfaceSteps','textSteps']);
   return [state,Object.freeze({surface:role(q.surface),text:role(q.text),surfaceSteps:number(q.surfaceSteps,-25,25,true),textSteps:number(q.textSteps,-25,25,true)})];
  })));
 }
 return Object.freeze({arrow:member(p.arrow,['chevron','triangle']),arrowBehaviour:member(p.arrowBehaviour,['down','rotate']),search:p.search,minHeight,maxHeight,surface:role(p.surface),surfaceSteps:number(p.surfaceSteps,-25,25,true),separator:Object.freeze({enabled:s.enabled,colour:role(s.colour),steps:number(s.steps,-25,25,true),width:number(s.width,1,3),style:member(s.style,['solid','dashed','dotted'])}),hoverEffect:member(p.hoverEffect,['fill','underline','none']),clickEffect:member(p.clickEffect,['fill','inset','none']),disabledEffect:member(p.disabledEffect,['muted','strike']),duration:number(p.duration,0,500),...(popupWidth?{popupWidth}:{}),...(options?{options}:{}),...(searchHeader?{searchHeader}:{}),...(thumbnail?{thumbnail}:{}),...(multiSelect?{multiSelect}:{}),...(Object.hasOwn(p,'selectionPanel')?{selectionPanel:validateSelectionPanelOverrides(p.selectionPanel)}:{}),...(Object.hasOwn(p,'rowLines')?{rowLines:number(p.rowLines,1,3,true) as 1|2|3}:{})});
}
