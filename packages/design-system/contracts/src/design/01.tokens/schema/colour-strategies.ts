// Pure registries keep schema imports free of eager initialization cycles.
export const colourStrategies=["same-hue","nearby-hue","contrasting-accent","muted-accent","high-contrast-accent","inverse-contrast"] as const;
export type ColourStrategy=(typeof colourStrategies)[number];
export const directionColourStrategies=[...colourStrategies,"near-white"] as const;
export type DirectionColourStrategy=(typeof directionColourStrategies)[number];
