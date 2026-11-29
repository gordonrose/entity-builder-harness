import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";

export const genericFamilies = [
  "serif", "sans-serif", "system-ui", "cursive", "fantasy", "math", "monospace",
  "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded",
] as const;
export type GenericFamily = typeof genericFamilies[number];
export type FontFamilyEntry = { readonly family: string } | { readonly generic: GenericFamily };
export interface FontProfile { readonly id: string; readonly stack: readonly FontFamilyEntry[]; readonly cssFamily: string }
export interface FontFamilies { readonly schema: "kanbien.font-families/v1"; readonly profiles: readonly FontProfile[] }

export function isFontProfileId(value: unknown, maximumLength = 48): value is string {
  return typeof value === "string" && value.length <= maximumLength && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value);
}

export function validateFontFamilies(raw: unknown): FontFamilies {
  const root = objectRecord(raw, "fonts");
  exactKeys(root, ["schema", "profiles"], "fonts");
  if (root.schema !== "kanbien.font-families/v1" || !Array.isArray(root.profiles) || root.profiles.length < 1 || root.profiles.length > 256) {
    throw new DesignConfigurationError("fonts.schema", "fonts");
  }
  const ids = new Set<string>();
  const profiles: FontProfile[] = [];
  for (const rawProfile of root.profiles) {
    const profile = objectRecord(rawProfile, "fonts.profile");
    exactKeys(profile, ["id", "stack"], "fonts.profile");
    if (!isFontProfileId(profile.id)) throw new DesignConfigurationError("fonts.id", "fonts.profile");
    if (ids.has(profile.id)) throw new DesignConfigurationError("fonts.duplicate", "fonts.profile");
    ids.add(profile.id);
    if (!Array.isArray(profile.stack) || profile.stack.length < 1 || profile.stack.length > 16) {
      throw new DesignConfigurationError("fonts.stack", "fonts.profile");
    }
    const stack: FontFamilyEntry[] = [];
    const serialized: string[] = [];
    for (const rawEntry of profile.stack) {
      const entry = objectRecord(rawEntry, "fonts.entry");
      exactKeys(entry, ["family", "generic"], "fonts.entry");
      if (Object.keys(entry).length !== 1) throw new DesignConfigurationError("fonts.stack", "fonts.entry");
      let css: string;
      if (Object.hasOwn(entry, "family")) {
        if (typeof entry.family !== "string" || entry.family.trim() !== entry.family ||
          /\b(?:url|var|calc|expression)\s*\(/i.test(entry.family) ||
          !/^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._'()-]{0,95}$/u.test(entry.family)) {
          throw new DesignConfigurationError("fonts.family", "fonts.entry");
        }
        stack.push({ family: entry.family });
        css = JSON.stringify(entry.family);
      } else {
        if (typeof entry.generic !== "string" || !(genericFamilies as readonly string[]).includes(entry.generic)) {
          throw new DesignConfigurationError("fonts.generic", "fonts.entry");
        }
        stack.push({ generic: entry.generic as GenericFamily });
        css = entry.generic;
      }
      if (serialized.some(value => value.toLowerCase() === css.toLowerCase())) throw new DesignConfigurationError("fonts.stack", "fonts.entry");
      serialized.push(css);
    }
    if (!("generic" in stack[stack.length - 1]!)) throw new DesignConfigurationError("fonts.stack", "fonts.profile");
    profiles.push({ id: profile.id, stack, cssFamily: serialized.join(", ") });
  }
  return { schema: "kanbien.font-families/v1", profiles };
}

export const fontFamiliesFieldGuide = {
  schema: "Required literal kanbien.font-families/v1; this is profile data, not CSS or font assets.",
  profiles: "1..256 unique lowercase-hyphenated IDs, each at most 48 characters, in authored display order.",
  stack: "1..16 distinct ordered entries, with a generic entry last; missing/empty stacks fail.",
  family: "Exactly one family or generic key per entry. Named local family: 1..96 bounded Unicode letters/marks/digits, spaces or ._'()-; always CSS-quoted.",
  generic: "Closed genericFamilies vocabulary, emitted unquoted; named families matching keywords remain distinct quoted names.",
  safety: "No URLs, CSS declarations/expressions, control characters, arbitrary escape sequences or environment/font downloads.",
} as const;
