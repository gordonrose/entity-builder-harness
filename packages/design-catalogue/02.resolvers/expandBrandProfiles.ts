import { brandAxes, brandPositionLabel, validateBrandProfiles, validateLegacyBrandProfiles, type BrandProfile, type BrandPairing } from "../01.tokens/schema/brand-profiles.schema.js";
import { validateBrandRecipes } from "../01.tokens/schema/brand-recipes.schema.js";
import type { CatalogueFont } from "../01.tokens/schema/font-catalogue.schema.js";
import type { TypographyPreset } from "../01.tokens/schema/typography-presets.schema.js";

export function expandBrandProfiles(legacyRaw: unknown[], legacyIds: string[], recipesRaw: unknown,
  catalogue: CatalogueFont[], presets: TypographyPreset[]): BrandProfile[] {
  return expandBrandConfiguration(legacyRaw,legacyIds,recipesRaw,catalogue,presets).profiles;
}
export function expandBrandConfiguration(legacyRaw:unknown[],legacyIds:string[],recipesRaw:unknown,catalogue:CatalogueFont[],presets:TypographyPreset[]) {
  const legacy = validateLegacyBrandProfiles(legacyRaw,legacyIds,catalogue,presets);
  const recipes = validateBrandRecipes(recipesRaw,catalogue,presets);
  const fonts = new Map(catalogue.map(font => [font.id,font]));
  const profiles: BrandProfile[] = [];
  for (let c=0;c<5;c++) for (let m=0;m<5;m++) for (let e=0;e<5;e++) for (let r=0;r<5;r++) {
    const spectra = {character:brandAxes.character[c]!,motivation:brandAxes.motivation[m]!,
      expression:brandAxes.expression[e]!,relationship:brandAxes.relationship[r]!};
    const retained = legacy.find(profile => Object.keys(brandAxes).every(axis =>
      profile.spectra[axis as keyof typeof brandAxes] === spectra[axis as keyof typeof brandAxes]));
    const heading = (m === 4 ? recipes.emotionalHeadingRecipes : recipes.headingRecipes).find(cell => cell.character === spectra.character && cell.relationship === spectra.relationship)!;
    const reading = recipes.bodyRecipes.find(cell => cell.motivation === spectra.motivation && cell.relationship === spectra.relationship)!;
    const metrics = recipes.expressionMetrics[e]!;
    const relationship = recipes.relationshipMetrics[r]!;
    const heads = e >= 3 ? heading.display : heading.quiet;
    const order=recipes.pairingOrderPreference.find(order=>heads.every((head,index)=>head!==reading.fonts[order[index]!]!))!;
    const marketing=recipes.marketingRecipes.find(cell=>cell.character===spectra.character&&cell.relationship===spectra.relationship)!;
    const banners=e>=3?marketing.displayBanner:marketing.quietBanner;
    const pairings: BrandPairing[] = heads.map((head,i) => {
      const body = reading.fonts[order[i]!]!;
      const banner=banners[i]!;
      return {id:head+"-with-"+body,label:fonts.get(head)!.label+" / "+fonts.get(body)!.label,
        heading:head,body,banner,bannerWeight:recipes.marketingWeights[banner]!,recommended:true,
        rationale:"Banner: "+recipes.fontIntent[banner]+" Heading: "+recipes.fontIntent[head]+" Reading: "+recipes.fontIntent[body]};
    });
    for (const old of retained?.pairings ?? []) if (!pairings.some(pair => pair.id === old.id)) pairings.push({
      ...old,banner:old.heading,bannerWeight:metrics.headingWeight,label:"Legacy - "+old.label,recommended:false,
      rationale:"Retained for existing selections, not one of this voice's recommended pairings. Heading: "+
        recipes.fontIntent[old.heading]+" Reading: "+recipes.fontIntent[old.body],
    });
    const label = retained?.label ?? (c===2 && m===2 && e===2 && r===2 ? "Neutral Studio" :
      Object.values(spectra).map(brandPositionLabel).join(" / "));
    const profile: BrandProfile = {
      schema:"kanbien.brand-profile/v4",id:retained?.id ?? "voice-"+c+m+e+r,label,
      description:[recipes.axisIntent.character[c],recipes.axisIntent.motivation[m],
        recipes.axisIntent.expression[e],recipes.axisIntent.relationship[r]].join(" "),
      spectra,defaultPairing:pairings[0]!.id,pairings,
      defaultPreset:metrics.defaultPreset,allowedPresets:[...new Set([...metrics.allowedPresets,...(retained?.allowedPresets ?? [])])],
      headingWeight:metrics.headingWeight,
      allowedHeadingWeights:[...new Set([metrics.headingWeight,metrics.headingWeight>=700?600:metrics.headingWeight+100])],
      headingTracking:heading.headingTracking ?? relationship.headingTracking,bodyLeading:relationship.bodyLeading,
    };
    profiles.push(profile);
  }
  return {profiles:validateBrandProfiles(profiles,profiles.map(profile=>profile.id),catalogue,presets),recipes};
}
