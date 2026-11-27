import {tooltipPixels,tooltipViewportBounds,tooltipAvailableSize,chooseTooltipPlacement,positionTooltip,tooltipInteractionRecipe} from '@kanbien/design-system-contracts';

/** Browser measurements enter here; all size choices and placement arithmetic
 * come from the shared tooltip contract. A hidden anchor has no position. */
export function placeTooltip(anchor:HTMLElement,layer:HTMLElement,material:HTMLElement,measure:HTMLElement){
 const doc=anchor.ownerDocument,win=doc.defaultView!;
 if(!anchor.isConnected)return;
 const bounds=anchor.getBoundingClientRect(),metrics=measure.getBoundingClientRect();
 const viewport=tooltipViewportBounds(win.visualViewport??{width:doc.documentElement.clientWidth,height:doc.documentElement.clientHeight},metrics.width);
 if(bounds.bottom<=viewport.top||bounds.top>=viewport.bottom||bounds.right<=viewport.left||bounds.left>=viewport.right)return;
 const available=tooltipAvailableSize(viewport);
 layer.style.setProperty('--ds-tooltip-available-width',tooltipPixels(available.width));
 layer.style.setProperty('--ds-tooltip-available-height',tooltipPixels(available.height));
 const placement=chooseTooltipPlacement(bounds,viewport,material.getBoundingClientRect(),metrics.height);
 layer.style.setProperty('--ds-tooltip-available-width',tooltipPixels(placement.width));layer.style.setProperty('--ds-tooltip-available-height',tooltipPixels(placement.height));
 const position=positionTooltip(bounds,viewport,material.getBoundingClientRect(),placement.side,metrics.height);
 layer.style.setProperty('--ds-tooltip-x',tooltipPixels(position.x));layer.style.setProperty('--ds-tooltip-y',tooltipPixels(position.y));
 layer.style.setProperty('--ds-tooltip-anchor-inline',tooltipPixels(position.arrowX));layer.style.setProperty('--ds-tooltip-anchor-block',tooltipPixels(position.arrowY));
 layer.style.setProperty('--ds-tooltip-ready',tooltipInteractionRecipe.visible);
 return placement.side;
}
