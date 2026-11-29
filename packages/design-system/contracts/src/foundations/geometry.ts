export const shellPanelWidths=['eighth','sixth','quarter','third','half','two-thirds','three-quarters'] as const;
export const shadowPresets=['none','contact','raised','floating','overlay','inset'] as const;
export const colourToneStepRange=Object.freeze({minimum:-25,maximum:25});
/** Measured browser geometry is CSS pixels, never a second configurable scale. */
export function measuredPixels(value:number):string{return value+'px';}
