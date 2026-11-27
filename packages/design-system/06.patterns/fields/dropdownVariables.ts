import type {FieldPolicy} from '../../fields.js';
import type {ColourRole,HexColour} from '../../01.tokens/colour-roles.js';
import {defaultDropdownPopupWidth,dropdownPopupWidthRecipes,defaultDropdownSettings,defaultSelectThumbnailSettings,dropdownStates,dropdownOptionPaint,type DropdownState} from '../../field-elements.js';
import {fieldSymbolMask} from '../../field-symbols.js';
import {adjustColourTone} from '../../colour/tones.js';
import {resolveContrastTone} from '../../colour/contrast.js';

/** One appearance mapping for single and multiple selection engines. */
export function dropdownVariables(policy:FieldPolicy,roles:Readonly<Record<ColourRole,HexColour>>|null|undefined):Record<string,string>{
 const p=policy.dropdown??defaultDropdownSettings,media=p.thumbnail??defaultSelectThumbnailSettings,border=media.border??defaultSelectThumbnailSettings.border!;
 const width=p.popupWidth??defaultDropdownPopupWidth;
 const vars:Record<string,string>={'--ds-dropdown-width':dropdownPopupWidthRecipes.intrinsic,'--ds-dropdown-width-limit':width.mode==='content'?width.max+'rem':dropdownPopupWidthRecipes.triggerMaximum,'--ds-dropdown-min':p.minHeight+'rem','--ds-dropdown-max':p.maxHeight+'rem','--ds-dropdown-duration':p.duration+'ms','--ds-dropdown-arrow':fieldSymbolMask(p.arrow,(policy.sizes?.chevronStroke??.125)/(policy.sizes?.chevron??1)*24),'--ds-dropdown-separator-width':p.separator.width+'px','--ds-dropdown-separator-style':p.separator.style,'--ds-dropdown-row-lines':String(p.rowLines??1),'--ds-dropdown-thumbnail-lines':String(media.lines),'--ds-dropdown-thumbnail-radius':media.shape==='circle'?'50%':'0px','--ds-dropdown-thumbnail-border-width':border.width+'px','--ds-dropdown-thumbnail-border-style':border.style,'--ds-dropdown-thumbnail-border-colour':roles?adjustColourTone(roles[border.colour],border.steps).hex:'var(--ds-colour-'+border.colour.replaceAll('.','-')+',CanvasText)'};
 if(roles)vars['--ds-dropdown-separator']=adjustColourTone(roles[p.separator.colour],p.separator.steps).hex;
 for(const state of dropdownStates){const row=dropdownOptionColours(policy,roles,state);vars['--ds-dropdown-'+state+'-surface']=row.surface;vars['--ds-dropdown-'+state+'-text']=row.text;}
 return vars;
}

/** One resolved row background feeds both CSS and the child control's receiving surface. */
export function dropdownOptionColours(policy:FieldPolicy,roles:Readonly<Record<ColourRole,HexColour>>|null|undefined,state:DropdownState){
 const p=policy.dropdown??defaultDropdownSettings;
 const inherited={...(policy.colours?.[state]?.surface?{surface:policy.colours[state]!.surface}:{}),...(policy.colours?.[state]?.text?{text:policy.colours[state]!.text}:{}),...(policy.colourSteps?.[state]?.surface!==undefined?{surfaceSteps:policy.colourSteps[state]!.surface}:{}),...(policy.colourSteps?.[state]?.text!==undefined?{textSteps:policy.colourSteps[state]!.text}:{})};
 const request=dropdownOptionPaint(p,state,inherited),paint=roles?adjustColourTone(roles[request.surface],request.surfaceSteps).hex:undefined;
 const surface=paint??'var(--ds-colour-'+request.surface.replaceAll('.','-')+')';
 return {surface,paint,text:roles&&paint?resolveContrastTone(roles[request.text],request.textSteps,[paint],4.5).effective.hex:'var(--ds-colour-'+request.text.replaceAll('.','-')+')'};
}
