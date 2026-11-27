import {colourRoles, colourVariable, type ColourRole, type HexColour} from "../../01.tokens/colour-roles.js";
import {validateColourPolicy, validateColourSelection,validateThemedColourSelection, ColourInputError, isHarmonyPolicy,isDirectionPolicy,isThemedPolicy} from "../../01.tokens/schema/colour.schema.js";
import {selectDirectionPaletteForTheme,generateDirectionFamilies} from "./selectDirectionPalette.js";
import {contrastRatio,toOklch,toSrgbHex} from "./convertColour.js";
import {generateFamilies} from "./generateFamilies.js";
import {validateColourPairs} from "./validateColourPairs.js";
import {validateDarkSurfaces,validateDesertSurfaces} from "../../01.tokens/schema/colour-themes.schema.js";
export const colourEngineVersion = "oklch-srgb-v4";
export const colourThemeEngineVersion = "oklch-srgb-v6";
export const colourDesertEngineVersion = "oklch-srgb-v7";
function resolveSingleColours(rawSelection: unknown, rawPolicy: unknown, routing:unknown=rawPolicy,dark=false,desert=false) {
  const selection = validateColourSelection(rawSelection), policy = validateColourPolicy(rawPolicy);
  if(selection.theme!=="light"||isThemedPolicy(policy))throw new ColourInputError();
  const mapping=isDirectionPolicy(policy)?selectDirectionPaletteForTheme(selection,policy,routing):null;
  const resolved=mapping?.resolved??selection;
  const legacy=isDirectionPolicy(policy)?null:policy;
  const {families,notes,achromaticPrimary,achromaticSecondary} = isDirectionPolicy(policy)?generateDirectionFamilies(mapping!,policy):generateFamilies(selection,policy);
  const at = (family: keyof typeof families, index: number) => families[family][index]!.hex;
  const adjustments: string[] = [...notes];
  const harmony=isHarmonyPolicy(policy), inverseRequested=mapping?mapping.strategy==="inverse-contrast":harmony && policy.application === "inverse";
  const inverse=inverseRequested&&!dark&&!desert;
  const inverseForeground:HexColour=contrastRatio("#FFFFFF",resolved.primary)>=4.5?"#FFFFFF":"#000000";
  const inverseSurface=(amount:number):HexColour=>{
    const seed=toOklch(resolved.primary), sign=inverseForeground==="#FFFFFF"?-1:1;
    const candidate=toSrgbHex({l:Math.max(0,Math.min(1,seed.l+sign*amount)),c:seed.c*.65,h:seed.h}).hex;
    if(contrastRatio(inverseForeground,candidate)>=4.5)return candidate;
    adjustments.push("Inverse surface retained at seed: proposed tint could not preserve foreground contrast.");
    return resolved.primary;
  };
  const page = inverse ? resolved.primary : mapping?.family.surfaces.page??at("tinted-neutral",legacy?.surfaceTone??0);
  const section = inverse ? inverseSurface(.035) : mapping?.family.surfaces.section??(legacy?.treatment === "quiet" ? at("neutral",0) : at("secondary",1));
  const raised = inverse ? inverseSurface(.07) : mapping?.family.surfaces.raised??"#FFFFFF" as const, surfaces = [page,section,raised];
  const readingForeground:HexColour=contrastRatio("#FFFFFF",page)>=4.5?"#FFFFFF":"#000000";
  const adaptiveReading=inverse||mapping!==null;
  const choose = (family: keyof typeof families, backgrounds: readonly string[], minimum: number, preferred: number) => {
    for (let i = preferred; i < families[family].length; i++) {
      const colour = at(family,i);
      if (backgrounds.every(bg => contrastRatio(colour,bg) >= minimum)) {
        if(i !== preferred) adjustments.push(`${family}: darker stop ${families[family][i]!.stop} selected for ${minimum}:1 contrast.`);
        return colour;
      }
    }
    throw new ColourInputError();
  };
  const adaptive=(family:keyof typeof families,backgrounds:readonly string[],minimum:number):HexColour=>{
    const order=readingForeground==="#FFFFFF"?[2,1,0,3,4,5,6,7,8,9,10]:[8,9,10,7,6,5,4,3,2,1,0];
    for(const i of order){const colour=at(family,i);if(backgrounds.every(bg=>contrastRatio(colour,bg)>=minimum))return colour;}
    for(const colour of [readingForeground,"#000000","#FFFFFF"] as const)
      if(backgrounds.every(bg=>contrastRatio(colour,bg)>=minimum)){
        adjustments.push(`${family}: neutral fallback selected for adaptive ${minimum}:1 contrast.`);return colour;
      }
    throw new ColourInputError();
  };
  const foreground=(background:HexColour):HexColour=>contrastRatio("#FFFFFF",background)>=4.5?"#FFFFFF":"#000000";
  const text = adaptiveReading ? readingForeground : choose("neutral",surfaces,4.5,10);
  const muted = adaptiveReading ? adaptive("tinted-neutral",surfaces,4.5) : choose("tinted-neutral",surfaces,4.5,7);
  const action = choose("primary",["#FFFFFF"],4.5,6);
  const banner = mapping?(dark?mapping.family.surfaces.banner:mapping.strategy==="high-contrast-accent"?at("accent",6):mapping.family.surfaces.banner):legacy?.treatment === "contrast" ? at("primary",8) : legacy?.treatment === "tinted" ? at("primary",2) : at("tinted-neutral",1);
  const surfacePalette = {
    page:{hex:page,source:inverse?"inverse-primary":mapping?"authored":"tonal-ramp"},
    section:{hex:section,source:inverse?"inverse-derivative":mapping?"authored":"tonal-ramp"},
    raised:{hex:raised,source:inverse?"inverse-derivative":mapping?"authored":"white-fallback"},
    banner:{hex:banner,source:mapping&&(dark||mapping.strategy!=="high-contrast-accent")?"authored":"tonal-ramp"},
  } as const;
  const onBanner = contrastRatio("#FFFFFF",banner) >= 4.5 ? "#FFFFFF" : mapping?"#000000":choose("neutral",[banner],4.5,10);
  const secondaryBackground=inverse||dark ? raised : at("secondary",1);
  const accent=at("accent",mapping?.strategy==="high-contrast-accent"||(harmony && policy.accentUsage==="bold")?6:7), subtle=at("accent",dark?8:1);
  const statusBackground=(name:"success"|"warning"|"error"|"info")=>at(name,dark?10:1);
  const statusForeground=(name:"success"|"warning"|"error"|"info")=>dark?foreground(statusBackground(name)):choose(name,[statusBackground(name)],4.5,8);
  const roles: Record<ColourRole,HexColour> = {
    "surface.page":page,"surface.section":section,"surface.raised":raised,"text.primary":text,"text.secondary":muted,
    "text.link":adaptiveReading ? adaptive("primary",surfaces,4.5) : choose("primary",surfaces,4.5,7),"action.primary.background":action,"action.primary.foreground":"#FFFFFF",
    "action.primary.hover":at("primary",9),"action.primary.active":at("primary",10),
    "action.secondary.background":secondaryBackground,"action.secondary.foreground":inverse||dark ? adaptive("neutral",[secondaryBackground],4.5) : choose("neutral",[secondaryBackground],4.5,10),
    "banner.background":banner,"banner.foreground":onBanner,"border.control":adaptiveReading ? adaptive("neutral",surfaces,3) : choose("neutral",surfaces,3,6),
    "focus.ring":adaptiveReading ? adaptive("accent",surfaces,3) : choose("primary",surfaces,3,7),
    "accent.background":accent,"accent.foreground":foreground(accent),"accent.subtle":subtle,"accent.on-subtle":foreground(subtle),
    "status.success.background":statusBackground("success"),"status.success.foreground":statusForeground("success"),
    "status.warning.background":statusBackground("warning"),"status.warning.foreground":statusForeground("warning"),
    "status.error.background":statusBackground("error"),"status.error.foreground":statusForeground("error"),
    "status.info.background":statusBackground("info"),"status.info.foreground":statusForeground("info"),
  };
  const paletteColours=new Set([...Object.values(families).flat().map(s=>s.hex),...Object.values(surfacePalette).map(s=>s.hex)]);
  for(const role of colourRoles){
    const background=role.startsWith("surface.")||role.endsWith(".background")||role==="action.primary.hover"||role==="action.primary.active"||role==="accent.subtle";
    if(background&&!paletteColours.has(roles[role]))throw new ColourInputError();
  }
  const pairs = validateColourPairs(roles);
  if(dark){validateDarkSurfaces({page,section,raised,banner});if(inverseRequested)adjustments.push("Dark theme retains near-black surfaces instead of using primary as an inverse page fill.");}
  if(desert){validateDesertSurfaces({page,section,raised});if(inverseRequested)adjustments.push("Desert theme retains warm-light reading surfaces instead of using primary as an inverse page fill.");}
  if(inverse)adjustments.push(mapping?"Inverse application uses the resolved accepted primary as the page background.":"Inverse application: exact primary page background retained; surfaces and foreground roles adapt independently.");
  if (achromaticPrimary) adjustments.push("Near-achromatic primary: recipe reference hue used for generated accents; seed retained.");
  if (achromaticSecondary) adjustments.push("Near-achromatic secondary: recipe-derived hue used for generated accent family; seed retained.");
  const gamutCount = Object.values(families).flat().filter(s=>s.gamutReduced).length;
  if (gamutCount) adjustments.push(`${gamutCount} swatches required chroma reduction to fit sRGB.`);
  if (action !== resolved.primary) adjustments.push("Primary action uses a contrast-validated derivative, not the exact seed.");
  return {engineVersion:colourEngineVersion,selection,requested:selection,resolved,mapping,policy,families,surfacePalette,roles,pairs,adjustments,
    variables:Object.fromEntries(colourRoles.map(role=>[colourVariable(role),roles[role]])) as Record<string,HexColour>};
}
export function resolveColours(rawSelection:unknown,rawPolicy:unknown){
 const policy=validateColourPolicy(rawPolicy),selection=isThemedPolicy(policy)?validateThemedColourSelection(rawSelection):validateColourSelection(rawSelection);
 if(!isThemedPolicy(policy))return resolveSingleColours(selection,policy);
 if(selection.theme==="desert"&&policy.schema!=="kanbien.colour-policy/v6")throw new ColourInputError();
 const variant=selection.theme==="desert"&&policy.schema==="kanbien.colour-policy/v6"?policy.themes.desert:policy.themes[selection.theme as "light"|"dark"];
 // A validated Near-white wrapper uses the direction's normal contrast strategy
 // on its Dark side. Keep routing through the light anchors, not darkened hues.
 const routing=policy.themes.light.strategy==="near-white"&&selection.theme!=="light"?{...policy.themes.light,strategy:variant.strategy}:policy.themes.light;
 const result=resolveSingleColours({...selection,theme:"light"},variant,routing,selection.theme==="dark",selection.theme==="desert");
 const resolved={...result.resolved,theme:selection.theme};
 return {...result,engineVersion:policy.schema==="kanbien.colour-policy/v6"?colourDesertEngineVersion:colourThemeEngineVersion,policy,selection,requested:selection,resolved,
  mapping:result.mapping?{...result.mapping,strategy:policy.themes.light.strategy,requested:selection,resolved}:null,
  adjustments:[...result.adjustments,`Selected ${selection.theme==="light"?"default":selection.theme} theme; direction and request routing retained.`]};
}
export type ResolvedColours = ReturnType<typeof resolveColours>;
