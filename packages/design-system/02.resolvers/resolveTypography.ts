import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import {
  isTypographyAlias, typographyFields, typographyMap, validateTypography,
  type TypographyToken,
} from "../01.tokens/schema/typography.schema.js";
import { validateFontFamilies } from "../01.tokens/schema/font-families.schema.js";

export interface TypographySources { families: unknown; foundation: unknown; semantic: unknown; overrides: unknown }
export function resolveTypography(sources: TypographySources) {
  const families = validateFontFamilies(sources.families);
  const profiles = new Map(families.profiles.map(profile => [profile.id, profile.cssFamily]));
  const foundation = typographyMap(sources.foundation, "typography.foundation", true);
  const semantic = typographyMap(sources.semantic, "typography.semantic");
  const overrides = typographyMap(sources.overrides, "typography.overrides");
  for (const token of [...Object.values(foundation), ...Object.values(semantic), ...Object.values(overrides)]) {
    if (token.$type === "fontFamily" && !isTypographyAlias(token.$value) && !profiles.has(String(token.$value))) {
      throw new DesignConfigurationError("fonts.reference", "typography.family");
    }
  }
  for (const key of Object.keys(typographyFields)) {
    if (!Object.hasOwn(semantic, key)) throw new DesignConfigurationError("typography.missing", key);
  }
  const tokens = { ...foundation, ...semantic, ...overrides };
  const resolved: Record<string, TypographyToken> = Object.create(null) as Record<string, TypographyToken>;
  function resolve(name: string, active: Set<string>): TypographyToken {
    if (active.has(name)) throw new DesignConfigurationError("tokens.cycle", "typography.alias");
    if (active.size >= 64) throw new DesignConfigurationError("tokens.depth", "typography.alias");
    if (resolved[name]) return resolved[name];
    const token = tokens[name];
    if (!token) throw new DesignConfigurationError("tokens.reference", "typography.alias");
    active.add(name);
    const value = isTypographyAlias(token.$value) ? resolve(token.$value.slice(1, -1), active) : token;
    if (value.$type !== token.$type) throw new DesignConfigurationError("typography.type", "typography.alias");
    active.delete(name);
    return resolved[name] = value;
  }
  for (const name of Object.keys(tokens).sort()) resolve(name, new Set());
  validateTypography(resolved);
  const variables = Object.fromEntries(Object.keys(typographyFields).sort().map(name => {
    const token = resolved[name]!;
    const value = token.$type === "fontFamily" ? profiles.get(String(token.$value))! : String(token.$value);
    return [`--ds-${name.replaceAll(".", "-")}`, value];
  }));
  const provenance = Object.fromEntries(Object.keys(typographyFields).sort().map(name => [
    `--ds-${name.replaceAll(".", "-")}`, Object.hasOwn(overrides, name) ? "design override" : "shared semantic",
  ]));
  return { variables, provenance, values: resolved };
}
