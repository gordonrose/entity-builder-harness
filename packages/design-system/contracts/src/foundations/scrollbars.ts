/** Native scrollbar profiles share one rendering/contrast engine. */
export const scrollbarVariants=Object.freeze(['major','minor','tooltip'] as const);
export type ScrollbarVariant=typeof scrollbarVariants[number];
export const defaultScrollbarVariant:ScrollbarVariant='major';
export const scrollbarLabels=Object.freeze({major:'Major',minor:'Minor',tooltip:'Tooltip'});
