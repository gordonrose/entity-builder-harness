import { headingVariants, textVariants, defaultTextVariant } from "../../01.tokens/typography-roles.js";
import { LayoutInputError } from "../../validation.js";
import type { CodeProps, HeadingProps, QuoteProps, TextProps } from "./Typography.types.js";

export function Heading({ level, variant, className, children, ...props }: HeadingProps) {
  if (!Number.isInteger(level) || level < 1 || level > 6) throw new LayoutInputError("typography.level");
  const role = variant === undefined ? `heading-${level}` : variant;
  if (!(headingVariants as readonly unknown[]).includes(role)) throw new LayoutInputError("typography.variant");
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  return <Tag {...props} className={["ds-type", "ds-heading", `ds-type--${role}`, className].filter(Boolean).join(" ")}
    data-typography-role={role}>{children}</Tag>;
}
export function Text({ variant = defaultTextVariant, className, ...props }: TextProps) {
  if (!(textVariants as readonly unknown[]).includes(variant)) throw new LayoutInputError("typography.variant");
  return <p {...props} className={["ds-type", `ds-type--${variant}`, className].filter(Boolean).join(" ")} data-typography-role={variant} />;
}
export function Code({ block = false, label, children, className, ...props }: CodeProps) {
  if (typeof children !== "string" || typeof block !== "boolean" ||
    (block ? typeof label !== "string" || label.trim().length === 0 : label !== undefined)) {
    throw new LayoutInputError("typography.code");
  }
  const classes = ["ds-type", "ds-type--code", block ? "ds-code-block" : "ds-code-inline", className].filter(Boolean).join(" ");
  if (block) return <pre {...props} className={classes} role="region" aria-label={label} tabIndex={0}
    data-typography-role="code"><code>{children}</code></pre>;
  return <code {...props} className={classes} data-typography-role="code">{children}</code>;
}
export function Quote({ className, ...props }: QuoteProps) {
  return <blockquote {...props} className={["ds-type", "ds-type--quote", "ds-quote", className].filter(Boolean).join(" ")}
    data-typography-role="quote" />;
}
