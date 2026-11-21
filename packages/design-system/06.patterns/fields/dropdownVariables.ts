import type {FieldPolicy} from '../../fields.js';
import type {ColourRole,HexColour} from '../../01.tokens/colour-roles.js';
import {defaultDropdownSettings,defaultSelectThumbnailSettings,dropdownStates,dropdownOptionPaint} from '../../field-elements.js';
import {fieldSymbolMask} from '../../field-symbols.js';
import {adjustColourTone} from '../../colour/tones.js';
import {resolveContrastTone} from '../../colour/contrast.js';

/** One appearance mapping for single and multiple selection engines. */
export function dropdownVariables(policy:FieldPolicy,roles:Readonly<Record<ColourRole,HexColour>>|null|undefined):Record<string,string>{
 const p=policy.dropdown??defaultDropdownSettings,media=p.thumbnail??defaultSelectThumbnailSettings,border=media.border??defaultSelectThumbnailSettings.border!;
 const vars:Record<string,string>={'--ds-dropdown-min':p.minHeight+'rem','--ds-dropdown-max':p.maxHeight+'rem','--ds-dropdown-duration':p.duration+'ms','--ds-dropdown-arrow':fieldSymbolMask(p.arrow,(policy.sizes?.chevronStroke??.125)/(policy.sizes?.chevron??1)*24),'--ds-dropdown-separator-width':p.separator.width+'px','--ds-dropdown-separator-style':p.separator.style,'--ds-dropdown-row-lines':String(p.rowLines??1),'--ds-dropdown-thumbnail-lines':String(media.lines),'--ds-dropdown-thumbnail-radius':media.shape==='circle'?'50%':'0px','--ds-dropdown-thumbnail-border-width':border.width+'px','--ds-dropdown-thumbnail-border-style':border.style,'--ds-dropdown-thumbnail-border-colour':roles?adjustColourTone(roles[border.colour],border.steps).hex:'var(--ds-colour-'+border.colour.replaceAll('.','-')+',CanvasText)'};
 if(roles){
  vars['--ds-dropdown-separator']=adjustColourTone(roles[p.separator.colour],p.separator.steps).hex;
  for(const state of dropdownStates){
   const inherited={...(policy.colours?.[state]?.surface?{surface:policy.colours[state]!.surface}:{}),...(policy.colours?.[state]?.text?{text:policy.colours[state]!.text}:{}),...(policy.colourSteps?.[state]?.surface!==undefined?{surfaceSteps:policy.colourSteps[state]!.surface}:{}),...(policy.colourSteps?.[state]?.text!==undefined?{textSteps:policy.colourSteps[state]!.text}:{})};
   const request=dropdownOptionPaint(p,state,inherited),surface=adjustColourTone(roles[request.surface],request.surfaceSteps).hex;
   vars['--ds-dropdown-'+state+'-surface']=surface;vars['--ds-dropdown-'+state+'-text']=resolveContrastTone(roles[request.text],request.textSteps,[surface],4.5).effective.hex;
  }
 }
 return vars;
}
