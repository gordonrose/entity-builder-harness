// Shared semantic role contract. Product generation consumes, but does not own, this vocabulary.
export const typographyRoles = ["banner","title","subtitle","eyebrow","heading-1","heading-2","heading-3","heading-4","heading-5","heading-6","paragraph","code","quote","caption","helper"] as const;
export type TypographyRole = typeof typographyRoles[number];
export const headingVariants = ["banner","title","heading-1","heading-2","heading-3","heading-4","heading-5","heading-6"] as const;
export type HeadingVariant = typeof headingVariants[number];
export const textVariants = ["paragraph","subtitle","eyebrow","caption","helper"] as const;
export type TextVariant = typeof textVariants[number];
export const defaultTextVariant:TextVariant='paragraph';
