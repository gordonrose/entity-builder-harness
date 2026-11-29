import type { HTMLAttributes, ReactNode } from "react";
import type { HeadingVariant, TextVariant } from "../../01.tokens/typography-roles.js";

type NativeProps<T> = Omit<HTMLAttributes<T>, "style" | "children" | "dangerouslySetInnerHTML">;
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export interface HeadingProps extends NativeProps<HTMLHeadingElement> {
  children: ReactNode; level: HeadingLevel; variant?: HeadingVariant;
}
export interface TextProps extends NativeProps<HTMLParagraphElement> {
  children: ReactNode; variant?: TextVariant;
}
export type CodeProps = NativeProps<HTMLElement> & { children: string } & (
  { block?: false; label?: never } | { block: true; label: string }
);
export interface QuoteProps extends NativeProps<HTMLQuoteElement> { children: ReactNode; cite?: string }
