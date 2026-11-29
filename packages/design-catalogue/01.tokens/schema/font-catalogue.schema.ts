import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";
import { isFontProfileId, validateFontFamilies } from "./font-families.schema.js";
import { typographyLiteral, typographyRoles, type TypographyToken } from "./typography.schema.js";

export interface CatalogueFont {
  id: string; label: string; characteristics: string[]; delivery: "local" | "bundled"; availability: "unknown";
  weights: number[]; styles: ("normal" | "italic")[];
  source?: BundledFontSource;
}
export interface BundledFontSource {
  format: "variable" | "static"; package: string; version: string; subset: "latin"; metadataSha256: string; licenseSha256: string;
  copyright: string; copyrightReference: string;
  faces: {weight?: number; style: "normal" | "italic"; file: string; sha256: string; cssSha256: string}[];
}
export function validateFontCatalogue(raw: unknown, families: unknown): CatalogueFont[] {
  const root = objectRecord(raw, "font-catalogue");
  exactKeys(root, ["schema", "fonts"], "font-catalogue");
  if (root.schema !== "kanbien.font-catalogue/v3" || !Array.isArray(root.fonts) || root.fonts.length < 1 || root.fonts.length > 256)
    throw new DesignConfigurationError("catalogue.shape", "font-catalogue");
  const ids = new Set(validateFontFamilies(families).profiles.map(font => font.id));
  const seen = new Set<string>();
  return root.fonts.map(rawFont => {
    const font = objectRecord(rawFont, "font-catalogue.entry");
    exactKeys(font, ["id", "label", "characteristics", "delivery", "availability", "weights", "styles", "source"], "font-catalogue.entry");
    if (!isFontProfileId(font.id) || !ids.has(font.id) || seen.has(font.id))
      throw new DesignConfigurationError("catalogue.reference", "font-catalogue.entry");
    seen.add(font.id);
    if (typeof font.label !== "string" || !/^[A-Za-z][A-Za-z0-9 -]{0,79}$/.test(font.label) ||
      !Array.isArray(font.characteristics) || font.characteristics.length < 1 || font.characteristics.length > 8 ||
      font.characteristics.some(tag => typeof tag !== "string" || !/^[a-z][a-z-]{0,39}$/.test(tag)) ||
      new Set(font.characteristics).size !== font.characteristics.length ||
      (font.delivery !== "local" && font.delivery !== "bundled") || font.availability !== "unknown")
      throw new DesignConfigurationError("catalogue.shape", "font-catalogue.entry");
    if (!Array.isArray(font.weights) || font.weights.length < 1 || font.weights.length > 32 ||
      font.weights.some(weight => typeof weight !== "number" || typographyLiteral("fontWeight", weight, "font-catalogue.weight") !== weight) ||
      new Set(font.weights).size !== font.weights.length ||
      !Array.isArray(font.styles) || font.styles.length < 1 || font.styles.length > 2 ||
      font.styles.some(style => style !== "normal" && style !== "italic") || new Set(font.styles).size !== font.styles.length)
      throw new DesignConfigurationError("catalogue.capability", "font-catalogue.entry");
    if (font.delivery === "local") {
      if (Object.hasOwn(font, "source")) throw new DesignConfigurationError("catalogue.source", "font-catalogue.local");
    } else {
      const source = objectRecord(font.source, "font-catalogue.source");
      exactKeys(source, ["format", "package", "version", "subset", "metadataSha256", "licenseSha256", "faces", "copyright", "copyrightReference"], "font-catalogue.source");
      const digest = (value: unknown) => typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
      if ((source.format !== "variable" && source.format !== "static") || source.package !== `${source.format === "variable" ? "@fontsource-variable" : "@fontsource"}/${font.id}` ||
        typeof source.version !== "string" || !/^\d+\.\d+\.\d+$/.test(source.version) || source.subset !== "latin" ||
        !digest(source.metadataSha256) || !digest(source.licenseSha256) ||
        typeof source.copyright !== "string" || source.copyright.length > 1024 ||
        !/^(Copyright|©) /.test(source.copyright) || /[\u0000-\u001f]/.test(source.copyright) ||
        /[<>]/.test(source.copyright.replace(/<[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}>/g, "")) ||
        typeof source.copyrightReference !== "string" ||
        (source.copyrightReference !== "package:LICENSE" &&
          !/^https:\/\/github\.com\/google\/fonts\/blob\/[a-f0-9]{40}\/ofl\/[a-z0-9]+\/OFL\.txt$/.test(source.copyrightReference)) ||
        !Array.isArray(source.faces) || source.faces.length !== font.styles.length * (source.format === "static" ? font.weights.length : 1))
        throw new DesignConfigurationError("catalogue.source", "font-catalogue.source");
      const seenStyles = new Set<string>();
      for (const rawFace of source.faces) {
        const face = objectRecord(rawFace, "font-catalogue.face");
        exactKeys(face, source.format === "static" ? ["weight", "style", "file", "sha256", "cssSha256"] : ["style", "file", "sha256", "cssSha256"], "font-catalogue.face");
        if ((face.style !== "normal" && face.style !== "italic") || !font.styles.includes(face.style) ||
          (source.format === "static" && (typeof face.weight !== "number" || !font.weights.includes(face.weight))) ||
          seenStyles.has(`${face.style}/${source.format === "static" ? String(face.weight) : "variable"}`) || face.file !== `${font.id}-latin-${source.format === "static" ? String(face.weight) : "wght"}-${face.style}.woff2` ||
          !digest(face.sha256) || !digest(face.cssSha256))
          throw new DesignConfigurationError("catalogue.source", "font-catalogue.face");
        seenStyles.add(`${face.style}/${source.format === "static" ? String(face.weight) : "variable"}`);
      }
    }
    return font as unknown as CatalogueFont;
  });
}
export function validateTypographyCapabilities(values: Readonly<Record<string, TypographyToken>>, catalogue: readonly CatalogueFont[], mode: "all" | "bundled" = "all"): void {
  for (const role of typographyRoles) {
    const font = catalogue.find(font => font.id === values[`typography.${role}.font-family`]?.$value);
    if (mode === "bundled" && font?.delivery !== "bundled") continue;
    const weight = values[`typography.${role}.font-weight`]?.$value;
    const style = values[`typography.${role}.font-style`]?.$value;
    if (!font || typeof weight !== "number" || !font.weights.includes(weight) ||
      (style !== "normal" && style !== "italic") || !font.styles.includes(style))
      throw new DesignConfigurationError("catalogue.capability", "brand-typography.resolved");
  }
}
export const fontCatalogueFieldGuide = {
  schema: "Exact kanbien.font-catalogue/v3; 1..256 unique font entries; v1 is retained history, not implicitly migrated.",
  id: "Existing font-family ID; stack ordering remains owned by font-families.json.",
  label: "Bounded display label; characteristics are curated discovery tags, not selection rules.",
  delivery: "Local (no source) or bundled (required pinned Fontsource source); availability stays unknown until browser observation.",
  source: "Exact package/version, Latin subset, metadata/licence SHA-256 and explicit variable/static format and one hashed WOFF2/CSS source per supplied weight/style. No arbitrary asset paths or URLs.",
  notice: "Reviewed copyright line; package:LICENSE must match its first line, or preserve an immutable upstream Google Fonts OFL reference as provenance-only text.",
  weights: "1..32 distinct finite CSS weight requests, 1..1000; not proof of installed faces.",
  styles: "Distinct normal/italic requests; profile consumers must declare every used request.",
} as const;
