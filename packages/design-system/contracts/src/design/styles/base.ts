import {layoutStyleRequirements} from '../layout-styles';
/** Fixed base construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function baseStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#baseStyles; do not edit. */\n'+String.raw`.ds-design, .ds-design *, .ds-design *::before, .ds-design *::after { box-sizing: ${layoutStyleRequirements.boxSizing}; }
.ds-design { min-inline-size: ${layoutStyleRequirements.minimumInlineSize}; }

`;
}
