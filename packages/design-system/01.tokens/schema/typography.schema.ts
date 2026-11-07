import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";
import { isFontProfileId } from "./font-families.schema.js";

import {typographyRoles} from "../typography-roles.js";
export {typographyRoles};
export type TypographyType = "dimension" | "number" | "fontWeight" | "fontFamily" | "letterSpacing" | "textTransform" | "fontStyle" | "fontKerning";
export interface TypographyToken { readonly $type: TypographyType; readonly $value: string | number }
export type TypographyMap = Readonly<Record<string, TypographyToken>>;
export const typographyFields: Readonly<Record<string, TypographyType>> = Object.freeze({
  "typography.family.body": "fontFamily", "typography.family.heading": "fontFamily", "typography.family.code": "fontFamily",
  "typography.list.indent": "dimension", "typography.list.item-gap": "dimension",
  "typography.quote.padding": "dimension", "typography.code.padding": "dimension",
  "typography.eyebrow.text-transform": "textTransform",
  ...Object.fromEntries(typographyRoles.flatMap(role => [
    [`typography.${role}.font-family`, "fontFamily"], [`typography.${role}.font-style`, "fontStyle"],
    [`typography.${role}.letter-spacing`, "letterSpacing"], [`typography.${role}.font-kerning`, "fontKerning"],
    [`typography.${role}.font-size`, "dimension"], [`typography.${role}.font-weight`, "fontWeight"],
    [`typography.${role}.line-height`, "number"], [`typography.${role}.space-after`, "dimension"],
  ])) as Record<string, TypographyType>,
});
const types: readonly string[] = ["dimension", "number", "fontWeight", "fontFamily", "letterSpacing", "textTransform", "fontStyle", "fontKerning"];
export const isTypographyAlias = (value: unknown): value is string => typeof value === "string" && /^\{[a-z][a-z0-9-]*(\.[a-z][a-z0-9-]*)+\}$/.test(value);

export function typographyLiteral(type: TypographyType, value: unknown, location: string): string | number {
  let valid = false;
  switch (type) {
    case "dimension": valid = typeof value === "string" && /^(0|[1-9]\d*)(\.\d+)?rem$/.test(value) && Number.parseFloat(value) <= 6; break;
    case "number": valid = typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 3; break;
    case "fontWeight":
      if (value === "normal") return 400;
      if (value === "bold") return 700;
      valid = typeof value === "number" && Number.isFinite(value) && value >= 1 && value <= 1000; break;
    case "fontFamily": valid = isFontProfileId(value); break;
    case "letterSpacing": valid = typeof value === "string" && /^-?(0|[1-9]\d*)(\.\d+)?em$/.test(value) && Number.parseFloat(value) >= -0.05 && Number.parseFloat(value) <= 0.2; break;
    case "textTransform": valid = value === "none" || value === "uppercase"; break;
    case "fontStyle": valid = value === "normal" || value === "italic" || value === "oblique"; break;
    case "fontKerning": valid = value === "auto" || value === "normal" || value === "none"; break;
  }
  if (!valid) throw new DesignConfigurationError("typography.value", location);
  return value as string | number;
}

export function typographyMap(raw: unknown, location: string, foundation = false): TypographyMap {
  const record = objectRecord(raw, location);
  const result: Record<string, TypographyToken> = Object.create(null) as Record<string, TypographyToken>;
  for (const [key, rawToken] of Object.entries(record)) {
    if (!/^[a-z][a-z0-9-]*(\.[a-z][a-z0-9-]*)+$/.test(key) || (foundation ? !key.startsWith("font.") : !Object.hasOwn(typographyFields, key))) {
      throw new DesignConfigurationError("tokens.key", location);
    }
    const token = objectRecord(rawToken, location);
    exactKeys(token, ["$type", "$value"], location);
    if (typeof token.$type !== "string" || !types.includes(token.$type)) throw new DesignConfigurationError("typography.type", location);
    const type = token.$type as TypographyType;
    if (!foundation && type !== typographyFields[key]) throw new DesignConfigurationError("typography.type", key);
    const value = isTypographyAlias(token.$value) ? token.$value : typographyLiteral(type, token.$value, key);
    if (isTypographyAlias(value) && !(foundation ? value.startsWith("{font.") : value.startsWith("{font.") || value.startsWith("{typography."))) {
      throw new DesignConfigurationError("tokens.reference", location);
    }
    result[key] = { $type: type, $value: value };
  }
  return result;
}

export function validateTypography(values: Readonly<Record<string, TypographyToken>>): void {
  for (const [key, type] of Object.entries(typographyFields)) {
    const token = values[key];
    if (!token) throw new DesignConfigurationError("typography.missing", key);
    if (token.$type !== type) throw new DesignConfigurationError("typography.type", key);
    const value = typographyLiteral(type, token.$value, key);
    const number = typeof value === "number" ? value : Number.parseFloat(value);
    let valid = true;
    if (key.endsWith(".font-size")) valid = number >= 0.75 && number <= 6;
    if (key.endsWith(".line-height")) valid = number >= (key.startsWith("typography.paragraph.") || key.startsWith("typography.quote.") ? 1.4 : 1) && number <= 2.5;
    if (key.endsWith(".space-after")) valid = number <= 3;
    if (key === "typography.list.indent") valid = number >= 0.5 && number <= 3;
    if (key === "typography.list.item-gap") valid = number <= 1;
    if (key.endsWith(".padding")) valid = number <= 2;
    if (!valid) throw new DesignConfigurationError("typography.bounds", key);
  }
}

export const typographyFieldGuide = {
  sources: "Flat $type/$value maps: font.* foundation, complete typography.* semantic defaults, sparse per-design semantic overrides.",
  fields: typographyFields,
  families: "IDs resolve through the validated font-families.json catalogue; raw CSS and downloaded font URLs are rejected.",
  aliases: "Same-type whole-value aliases only; foundation stays in font.*, semantic may reference font.* or typography.*.",
  bounds: "Role sizes 0.75..6rem; numeric weights 1..1000 or normal/bold normalized to 400/700; tracking -0.05..0.2em; normal/italic/oblique style and auto/normal/none kerning. Existing leading/space bounds stay fixed.",
} as const;
