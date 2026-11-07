import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { brandAxes, brandPositionLabel, brandIsEmotional, type BrandProfile } from "../01.tokens/schema/brand-profiles.schema.js";
import { validateTypographyCapabilities, type CatalogueFont } from "../01.tokens/schema/font-catalogue.schema.js";
import { typographyRoles, type TypographyToken } from "../01.tokens/schema/typography.schema.js";
import type { TypographyPreset } from "../01.tokens/schema/typography-presets.schema.js";
import type { TypographySources } from "./resolveTypography.js";
import { resolveBrandTypography, brandVariantId } from "./resolveBrandTypography.js";

type Variables = Readonly<Record<string,string>>;
type Rules = {base: Variables; profiles: Record<string,Variables>; headings: Record<string,Variables>; bodies: Record<string,Variables>; banners: Record<string,Variables>; presets: Record<string,Variables>};
const headingRole = (role:string) => role === "title" || /^heading-[1-6]$/.test(role);
const headingFamily = (key:string) => key === "--ds-typography-family-heading" || /^--ds-typography-(title|heading-[1-6])-font-family$/.test(key);
const bodyFamily = (key:string) => key === "--ds-typography-family-body" ||
  (/^--ds-typography-.*-font-family$/.test(key) && !headingFamily(key) && !/-(code|eyebrow|banner)-font-family$/.test(key));
const marketing = (key:string) => /^--ds-typography-banner-(font-family|font-weight)$/.test(key);
const size = (key:string) => /^--ds-typography-(banner|title|heading-[1-6])-font-size$/.test(key);
const metric = (key:string) => /^--ds-typography-(title|heading-[1-6])-(font-weight|letter-spacing)$/.test(key) ||
  /^--ds-typography-(paragraph|quote|subtitle)-line-height$/.test(key) || key === "--ds-typography-quote-font-style";
const pick = (variables:Variables, predicate:(key:string)=>boolean) => Object.fromEntries(Object.entries(variables).filter(([key])=>predicate(key)));

export function compileBrandTypography(sources:TypographySources,profiles:BrandProfile[],presets:TypographyPreset[],catalogue:CatalogueFont[]) {
  const first=profiles[0]!;
  const baseline=resolveBrandTypography(sources,profiles,presets,{profile:first.id,pairing:first.defaultPairing,preset:first.defaultPreset});
  const rules:Rules={base:baseline.variables,profiles:{},headings:{},bodies:{},banners:{},presets:{}};
  const families=new Map<string,Record<string,TypographyToken>>();
  const variants:{id:string;profile:string;pairing:string;preset:string;headingScope:string;bodyScope:string;bannerScope:string}[]=[];
  for(const profile of profiles) {
    const resolved=resolveBrandTypography(sources,profiles,presets,{profile:profile.id,pairing:profile.defaultPairing,preset:profile.defaultPreset});
    validateTypographyCapabilities(resolved.values,catalogue);
    rules.profiles[profile.id]=pick(resolved.variables,metric);
    for(const[key,value]of Object.entries(resolved.variables))
      if(!metric(key)&&!headingFamily(key)&&!bodyFamily(key)&&!marketing(key)&&!size(key)&&value!==rules.base[key])
        throw new DesignConfigurationError("brand.constraint","brand-typography.factor");
    for(const pairing of profile.pairings) {
      const pairKey=[pairing.heading,pairing.body,pairing.banner,pairing.bannerWeight].join("--");
      let familyValues=families.get(pairKey);
      if(!familyValues) {
        const pairResult=resolveBrandTypography(sources,profiles,presets,{profile:profile.id,pairing:pairing.id,preset:profile.defaultPreset});
        rules.headings[pairing.heading]=pick(pairResult.variables,headingFamily);
        rules.bodies[pairing.body]=pick(pairResult.variables,bodyFamily);
        rules.banners[pairing.banner+"--"+pairing.bannerWeight]=pick(pairResult.variables,key=>key.startsWith("--ds-typography-banner-")&&marketing(key));
        familyValues=Object.fromEntries(Object.entries(pairResult.values).filter(([key])=>key.startsWith("typography.family.")||key.endsWith(".font-family")||key==="typography.banner.font-weight"));
        families.set(pairKey,familyValues);
      }
      validateTypographyCapabilities({...resolved.values,...familyValues},catalogue);
      for(const preset of profile.allowedPresets) {
        if(!rules.presets[preset]) {
          const result=resolveBrandTypography(sources,profiles,presets,{profile:profile.id,pairing:pairing.id,preset});
          rules.presets[preset]=pick(result.variables,size);
        }
        const selection={profile:profile.id,pairing:pairing.id,preset};
        variants.push({id:brandVariantId(selection),...selection,headingScope:pairing.heading,bodyScope:pairing.body,bannerScope:pairing.banner+"--"+pairing.bannerWeight});
      }
    }
  }
  function block(selectors:string[],values:Variables) {
    return selectors.join(",\n")+" {\n"+Object.entries(values).map(([key,value])=>"  "+key+": "+value+";").join("\n")+"\n}\n";
  }
  function dimension(attribute:string,values:Record<string,Variables>) {
    const groups=new Map<string,{selectors:string[];values:Variables}>();
    for(const[id,variables]of Object.entries(values)) {
      const key=JSON.stringify(variables);
      const group=groups.get(key)??{selectors:[],values:variables};
      group.selectors.push('[data-ds-product="design-system-catalogue"][data-ds-design]['+attribute+'="'+id+'"]');
      groups.set(key,group);
    }
    return [...groups.values()].map(group=>block(group.selectors,group.values)).join("\n");
  }
  const css=block(['[data-ds-product="design-system-catalogue"][data-ds-design][data-ds-typography]'],rules.base)+"\n"+
    dimension("data-ds-brand-profile",rules.profiles)+"\n"+dimension("data-ds-brand-heading",rules.headings)+"\n"+
    dimension("data-ds-brand-body",rules.bodies)+"\n"+dimension("data-ds-brand-preset",rules.presets)+"\n"+dimension("data-ds-brand-banner",rules.banners);
  // Bound the actual emitted consumer artifacts, not the number of abstract voices.
  if(Buffer.byteLength(css)>350_000) throw new DesignConfigurationError("brand.constraint","brand-typography.budget");
  return {css,rules,variants};
}
export function renderBrandModule(profiles:BrandProfile[],recipes:import("../01.tokens/schema/brand-recipes.schema.js").BrandRecipes) {
  const choices=Object.fromEntries(profiles.map(profile=>[profile.id,{pairings:profile.pairings.map(pair=>pair.id),presets:profile.allowedPresets}]));
  const pairs: Omit<BrandProfile["pairings"][number],"rationale">[]=[];
  const pairIndices=new Map<string,number>();
  const metrics: Omit<BrandProfile,"schema"|"id"|"label"|"description"|"spectra"|"pairings">[]=[];
  const metricIndices=new Map<string,number>();
  const definitions=profiles.map(profile=>{
    const indices=profile.pairings.map(({rationale:_rationale,...pair})=>{
      const key=JSON.stringify(pair);let index=pairIndices.get(key);
      if(index===undefined){index=pairs.length;pairs.push(pair);pairIndices.set(key,index);}
      return index;
    });
    const {schema:_schema,id,label,description:_description,spectra,pairings:_pairs,...metric}=profile;
    const key=JSON.stringify(metric);let index=metricIndices.get(key);
    if(index===undefined){index=metrics.length;metrics.push(metric);metricIndices.set(key,index);}
    return [id,id.startsWith("voice-")&&id!=="voice-2222"?"":label,
      Object.entries(brandAxes).map(([axis,values])=>(values as readonly string[]).indexOf(spectra[axis as keyof typeof brandAxes])),indices,index];
  });
  const result="// Generated by design:tokens. Explanation assembly only; no token resolution.\n"+
    "export const brandAxes = "+JSON.stringify(brandAxes)+" as const;\n"+
    "export const brandPositionLabels = "+JSON.stringify(Object.fromEntries(Object.entries(brandAxes).map(([axis,values])=>[axis,values.map(brandPositionLabel)])))+" as const;\n"+
    "const brandSelectionCatalogue = "+JSON.stringify(choices)+" as const;\n"+
    "export type BrandProfileId = keyof typeof brandSelectionCatalogue;\n"+
    "export type BrandTypographySelection = { [P in BrandProfileId]: {profile:P;pairing:typeof brandSelectionCatalogue[P][\"pairings\"][number];preset:typeof brandSelectionCatalogue[P][\"presets\"][number]} }[BrandProfileId];\n"+
    "export interface BrandProfileSummary {id:BrandProfileId;label:string;description:string;quoteStyle:'normal'|'italic';spectra:Record<keyof typeof brandAxes,string>;defaultPairing:string;pairings:readonly {id:string;label:string;heading:string;body:string;banner:string;bannerWeight:number;recommended?:boolean;rationale?:string}[];defaultPreset:string;allowedPresets:readonly string[];headingWeight:number;allowedHeadingWeights:readonly number[];headingTracking:string;bodyLeading:number}\n"+
    "const axisIntent = "+JSON.stringify(recipes.axisIntent)+";\n"+
    "const fontIntent:Record<string,string> = "+JSON.stringify(recipes.fontIntent)+";\n"+
    "const pairs = "+JSON.stringify(pairs)+";\n"+
    "const metrics = "+JSON.stringify(metrics)+";\n"+
    "const definitions:readonly (readonly [string,string,readonly number[],readonly number[],number])[] = "+JSON.stringify(definitions)+";\n"+
    "export const brandProfiles = definitions.map(([id,label,positions,pairIndices,metric])=>{\n"+
    " const axes=Object.keys(brandAxes) as (keyof typeof brandAxes)[];\n"+
    " const spectra={character:brandAxes.character[positions[0]!]!,motivation:brandAxes.motivation[positions[1]!]!,expression:brandAxes.expression[positions[2]!]!,relationship:brandAxes.relationship[positions[3]!]!};\n"+
    " return {id,label:label||axes.map((axis,i)=>brandPositionLabels[axis][positions[i]!]!).join(\" / \"),spectra,\n"+
    " description:axes.map((axis,i)=>axisIntent[axis][positions[i]!]!).join(\" \"),quoteStyle:positions[1]!>=3?\"italic\":\"normal\",...metrics[metric]!,\n"+
    " pairings:pairIndices.map(index=>{const pair=pairs[index]!;return {...pair,rationale:(pair.recommended?\"\":\"Retained for existing selections, not one of this voice's recommended pairings. \")+(pair.recommended?\"Banner: \"+fontIntent[pair.banner!]+\" \":\"\")+\"Heading: \"+fontIntent[pair.heading]+\" Reading: \"+fontIntent[pair.body]};})};\n"+
    "}) as readonly BrandProfileSummary[];\n"+
    "export type BrandTypographyOption = BrandTypographySelection & {id:string;headingScope:string;bodyScope:string;bannerScope:string};\n"+
    "export const brandTypographyOptions = brandProfiles.flatMap(profile=>profile.pairings.flatMap(pairing=>profile.allowedPresets.map(preset=>({id:profile.id+\"--\"+pairing.id+\"--\"+preset,profile:profile.id,pairing:pairing.id,preset,headingScope:pairing.heading,bodyScope:pairing.body,bannerScope:pairing.banner+\"--\"+pairing.bannerWeight})))) as readonly BrandTypographyOption[];\n";
  if(Buffer.byteLength(result)>450_000) throw new DesignConfigurationError("brand.constraint","brand-typography.metadata-budget");
  return result;
}
