import {presentationChoice,presentationRecord} from '../foundations/presentation-input';
import {defaultSecondaryNavPolicy,validateSecondaryNavPolicy,type SecondaryNavPolicy} from './secondary-nav';
import {validateTopNavPolicy,type TopNavPolicy} from './top-nav-policy';

export const navigationPolicySchema='kanbien.navigation/v1' as const;
export interface NavigationPolicy{readonly schema?:typeof navigationPolicySchema;readonly top?:TopNavPolicy;readonly secondary:SecondaryNavPolicy}
export const defaultNavigationPolicy:NavigationPolicy=Object.freeze({schema:navigationPolicySchema,top:Object.freeze({}),secondary:defaultSecondaryNavPolicy});
export function validateNavigationPolicy(raw:unknown):NavigationPolicy{
 const value=presentationRecord(raw,['secondary'],['top','schema'],['navigation']);
 return Object.freeze({...(Object.hasOwn(value,'schema')?{schema:presentationChoice(value.schema,[navigationPolicySchema],['navigation','schema'])}:{}),secondary:validateSecondaryNavPolicy(value.secondary),...(Object.hasOwn(value,'top')?{top:validateTopNavPolicy(value.top)}:{})});
}
