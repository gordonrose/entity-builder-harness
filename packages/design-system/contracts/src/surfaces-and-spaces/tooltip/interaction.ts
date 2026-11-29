import {presentationRecord,presentationReject} from '../../foundations/presentation-input';
import {freezeCapability,type CapabilityContract} from '../../capability';

/** Milliseconds. Both authoring choices and runtime admission use this owner. */
export const tooltipDelayValues=Object.freeze([0,150,250,500,750,1000,1500,2000,3000] as const);
export interface TooltipPolicy {readonly openDelay:number;readonly resetDelay:number;readonly closeDelay:number}
export const defaultTooltipPolicy:TooltipPolicy=Object.freeze({openDelay:1500,resetDelay:1500,closeDelay:150});
export function validateTooltipPolicy(raw:unknown):TooltipPolicy {
 const value=presentationRecord(raw,Object.keys(defaultTooltipPolicy));
 const delay=(key:keyof TooltipPolicy)=>{
  const n=value[key];
  if(typeof n!=='number'||!(tooltipDelayValues as readonly number[]).includes(n))return presentationReject([key],'choice','Choose a supported tooltip delay.');
  return n;
 };
 return Object.freeze({openDelay:delay('openDelay'),resetDelay:delay('resetDelay'),closeDelay:delay('closeDelay')});
}
export const tooltipInteractionRecipe=Object.freeze({focusDelay:0,triggerDisplay:'inline-block',position:'fixed',inset:'auto',zero:'0px',border:'none',background:'transparent',overflow:'visible',width:'max-content',height:'auto',measurementPosition:'absolute',hidden:'hidden',visible:'visible',focusWidth:'medium',focusStyle:'auto'} as const);
export const tooltipCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'tooltip',version:1,family:'surfaces-and-spaces',status:'pilot',implementation:'packages/design-system/07.components/Tooltip/Tooltip.tsx',policyOwner:'packages/design-system/contracts/src/surfaces-and-spaces/tooltip/interaction.ts',defaults:defaultTooltipPolicy,
 settings:{
  openDelay:{kind:'choice',values:tooltipDelayValues,required:true,variantOverride:true,description:'Wait before the first hovered tooltip opens, in milliseconds.'},
  resetDelay:{kind:'choice',values:tooltipDelayValues,required:true,variantOverride:true,description:'After closing, how long moving to another tooltip opens it immediately.'},
  closeDelay:{kind:'choice',values:tooltipDelayValues,required:true,variantOverride:true,description:'Pointer crossing grace between the trigger and bubble, in milliseconds.'},
 },constraints:[],invariants:[{id:'description',description:'Plain supporting text only; focus remains on the trigger and Escape dismisses.'},{id:'scope',description:'One open tooltip and warm browsing session per owning document; surface appearance follows the selected design.'}],applicationInputs:['children','description'],compatibilityInputs:[],
} as const satisfies CapabilityContract<TooltipPolicy>);
