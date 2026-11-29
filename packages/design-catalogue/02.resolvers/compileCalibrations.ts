import { calibrationRoles, type Calibration, type CalibrationRole, type CalibrationFace } from "../01.tokens/schema/calibration.schema.js";
import { typographyRoles, typographyFields, type TypographyToken } from "../01.tokens/schema/typography.schema.js";
import { validateFontFamilies } from "../01.tokens/schema/font-families.schema.js";
import { validateTypographyCapabilities, type CatalogueFont } from "../01.tokens/schema/font-catalogue.schema.js";
import type { TypographyPreset } from "../01.tokens/schema/typography-presets.schema.js";
import { resolveTypography, type TypographySources } from "./resolveTypography.js";

export function compileCalibrations(records: readonly Calibration[], sources: TypographySources, presets: readonly TypographyPreset[], catalogue: readonly CatalogueFont[]) {
  const families = validateFontFamilies(sources.families).profiles;
  const selections = records.flatMap(({alternatives,...record}) => [record, ...alternatives.map(alternative => ({...alternative,id:record.id+"--"+alternative.id,status:"proposed" as const}))]);
  const compiled = selections.map(record => {
    const preset = presets.find(preset => preset.id === record.scale)!;
    const recipe: Record<string, TypographyToken> = {};
    function put(key: string, value: string | number) { recipe[key] = {$type: typographyFields[key]!, $value:value}; }
    put("typography.family.heading",record.roles.heading.font);
    put("typography.family.body",record.roles.reading.font);
    put("typography.family.code","jetbrains-mono");
    for (const role of typographyRoles) {
      const heading = role === "title" || role.startsWith("heading-");
      const channel = role === "banner" ? role : heading ? "heading" :
        ["caption","helper","eyebrow"].includes(role) ? "interface" : "reading";
      const face = record.roles[channel];
      const code = role === "code";
      put(`typography.${role}.font-family`,code ? "jetbrains-mono" : face.font);
      put(`typography.${role}.font-weight`,code ? 400 : face.weight);
      put(`typography.${role}.font-style`,code ? "normal" : face.style);
      put(`typography.${role}.letter-spacing`,code ? "0em" : face.tracking);
      put(`typography.${role}.line-height`,code ? 1.65 : face.leading);
      put(`typography.${role}.font-kerning`,"normal");
      if (heading) put(`typography.${role}.font-size`,preset.sizes[role === "title" ? 0 : Number(role.slice(-1))]!);
      if (role === "banner") put(`typography.${role}.font-size`,preset.bannerSize);
    }
    const resolved = resolveTypography({...sources,overrides:recipe});
    validateTypographyCapabilities(resolved.values,catalogue);
    const roles = Object.fromEntries(calibrationRoles.map(role => {
      const face = record.roles[role], profile = families.find(font => font.id === face.font)!;
      const first = profile.stack[0]!;
      const semanticRole = role === "heading" ? "heading-2" : role === "reading" ? "paragraph" : role === "interface" ? "helper" : role;
      return [role,{...face,family:"family" in first ? first.family : face.font,
        size:resolved.values[`typography.${semanticRole}.font-size`]!.$value}];
    })) as Record<CalibrationRole, CalibrationFace & {family:string;size:string | number}>;
    return {record:{...record,roles},variables:resolved.variables,values:resolved.values};
  });
  const css = "/* Generated proposed calibration scopes; edit calibration.json. */\n" + compiled.map(({record,variables}) =>
    `[data-ds-product="design-system-catalogue"][data-ds-calibration="${record.id}"] {\n`+Object.entries(variables).map(([key,value])=>`  ${key}: ${value};`).join("\n")+"\n}\n").join("\n");
  const metadata = records.map(record => ({...compiled.find(item=>item.record.id===record.id)!.record,
    pairings:compiled.filter(item=>item.record.id===record.id || item.record.id.startsWith(record.id+"--")).map(item=>item.record)}));
  const ids = selections.map(record=>record.id);
  const idsModule = "// Generated calibration selection IDs.\n"+
    `export const typographyCalibrationIds = ${JSON.stringify(ids)} as const;\n`+
    "export type TypographyCalibrationId = typeof typographyCalibrationIds[number];\n"+
    "export function isTypographyCalibrationId(value: unknown): value is TypographyCalibrationId { return typeof value === \"string\" && (typographyCalibrationIds as readonly string[]).includes(value); }\n";
  const module = "// Generated proposed treatments; not approved recommendations.\n"+
    `export const typographyCalibrations = ${JSON.stringify(metadata,null,2)} as const;\n`+
    "export type TypographyCalibration = typeof typographyCalibrations[number];\n";
  return {css,module,idsModule,compiled};
}
