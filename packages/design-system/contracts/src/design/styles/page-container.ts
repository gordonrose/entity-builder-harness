/** Fixed page-container construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function pageContainerStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#pageContainerStyles; do not edit. */\n'+String.raw`.ds-page-shell {
  inline-size: 100%;
  min-inline-size: 0;
  padding-inline: var(--ds-container-padding-inline);
}
.ds-page-content { inline-size: 100%; min-inline-size: 0; margin-inline: auto; }
.ds-page-shell[data-width="reading"] > .ds-page-content { max-inline-size: var(--ds-container-maximum-reading); }
.ds-page-shell[data-width="wide"] > .ds-page-content { max-inline-size: var(--ds-container-maximum-wide); }
.ds-page-shell[data-placement="start"] > .ds-page-content { margin-inline: 0; }

`;
}
