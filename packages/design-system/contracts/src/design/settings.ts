import {typographyRoles} from './01.tokens/typography-roles.js';
import {validateActions,type ActionPolicy} from './action-policy.js';
import {validateFields,type FieldPolicy} from './fields.js';
import {validateLayoutPrimitives,type LayoutPrimitivesPolicy} from './layout-primitives.js';
import {validateSurfaces,type SurfacesPolicy} from './surfaces.js';
import {validateShadows,type ShadowPolicy} from './shadows.js';
import {validatePageLayout,type PageLayoutPolicy} from './page-layout.js';
import {defineDesignRegistry,type DesignRegistry} from './registry.js';
import type {RuntimeColourDefinition} from './colour/runtime.js';
import type {RuntimeColourwayDefinition} from './colour/colourways.js';
import {LayoutInputError} from './validation.js';
import {validateMotionPolicy,type MotionPolicy} from '../foundations/motion';
import {validateControlSizingPolicy,type ControlSizingPolicy} from '../foundations/control-sizing';
import {validateNavigationPolicy,type NavigationPolicy} from '../navigation/policy';
import {validateTooltipPolicy,type TooltipPolicy} from '../surfaces-and-spaces/tooltip/interaction';
import type {ComposerTreatments} from './colour/composer-runtime.js';
import type {HexColour} from './01.tokens/colour-roles.js';
export interface SettingsColourSource {readonly primary:HexColour;readonly secondary:HexColour;readonly accent:HexColour;readonly neutral?:HexColour;readonly treatments:Readonly<Record<'light'|'dark'|'desert',ComposerTreatments>>}

export const settingTypeFields=['font-family','font-size','font-weight','font-style','font-kerning','letter-spacing','line-height','space-after'] as const;
export const settingLayoutNames=['layout.page-gutter','layout.grid-column-gap','layout.grid-row-gap','layout.container-reading-max','layout.container-wide-max','container.padding-inline','container.maximum-reading','container.maximum-wide'] as const;
export const settingExtraNames=['typography.list-indent','typography.list-item-gap','typography.quote-padding','typography.code-padding','typography.eyebrow-text-transform'] as const;
export const settingTokenNames=[...typographyRoles.flatMap(r=>settingTypeFields.map(f=>`--ds-typography-${r}-${f}`)),...settingLayoutNames.map(k=>'--ds-'+k.replaceAll('.','-')),...settingExtraNames.map(k=>'--ds-'+k.replaceAll('.','-'))];
export interface DesignSettings {
  readonly schema:'kanbien.design-settings/v1';readonly id:string;readonly name:string;readonly description:string;
  readonly source:{readonly productId:string;readonly designId:string};
  readonly tokens:Readonly<Record<string,string>>;
  readonly colours:RuntimeColourDefinition|RuntimeColourwayDefinition|null;
  readonly actions:ActionPolicy;readonly shadows:ShadowPolicy;readonly page:PageLayoutPolicy|null;
  readonly fields?:FieldPolicy;
  readonly layoutPrimitives?:LayoutPrimitivesPolicy;
  readonly surfaces?:SurfacesPolicy;
  readonly motion?:MotionPolicy;
  readonly controlSizing?:ControlSizingPolicy;
  readonly navigation?:NavigationPolicy;
  readonly tooltip?:TooltipPolicy;
  readonly regions:NonNullable<DesignRegistry['designs'][number]['regions']>;
  readonly shells:NonNullable<DesignRegistry['designs'][number]['shells']>;
  readonly authoring:{readonly calibration:string|null;readonly colours:SettingsColourSource|null};
}
export const settingsFail=():never=>{throw new LayoutInputError('design.settings');};
export function settingsRecord(raw:unknown,keys:readonly string[]):Record<string,unknown>{
  if(!raw||typeof raw!=='object'||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return settingsFail();
  const p=raw as Record<string,unknown>;
  if(Object.keys(p).length!==keys.length||keys.some(k=>!Object.hasOwn(p,k)))return settingsFail();return p;
}
export const presetId=(v:unknown):v is string=>typeof v==='string'&&/^preset-[a-z0-9-]{8,56}$/.test(v);
export function presetName(raw:unknown):string{
  if(typeof raw!=='string'||raw.trim().length<1||raw.trim().length>80||/[\x00-\x1f\x7f]/.test(raw))return settingsFail();return raw.trim();
}
export function validateSettingToken(key:string,raw:unknown):string{
  if(!settingTokenNames.includes(key)||typeof raw!=='string'||raw.length>300)return settingsFail();
  const n=Number.parseFloat(raw);
  let valid=false;
  if(key.endsWith('-font-family'))valid=/^[A-Za-z0-9 '\",-]+$/.test(raw)&&raw.split(',').every(f=>f.trim().length>0);
  else if(key.endsWith('-font-style'))valid=['normal','italic','oblique'].includes(raw);
  else if(key.endsWith('-font-kerning'))valid=['normal','auto','none'].includes(raw);
  else if(key.endsWith('-text-transform'))valid=['none','uppercase'].includes(raw);
  else if(key.endsWith('-font-weight'))valid=/^\d+(\.\d+)?$/.test(raw)&&n>=1&&n<=1000;
  else if(key.endsWith('-line-height'))valid=/^\d+(\.\d+)?$/.test(raw)&&n>=1&&n<=2.5;
  else if(key.endsWith('-letter-spacing'))valid=/^-?(0|[1-9]\d*)(\.\d+)?em$/.test(raw)&&n>=-.05&&n<=.2;
  else if(['--ds-layout-page-gutter','--ds-layout-grid-column-gap','--ds-layout-grid-row-gap','--ds-container-padding-inline'].includes(key)&&raw.endsWith('px'))valid=/^(0|[1-9]\d*)(\.\d+)?px$/.test(raw)&&n<=1920;
  else valid=/^(0|[1-9]\d*)(\.\d+)?rem$/.test(raw)&&n<=120&&(!key.endsWith('-font-size')||(n>=.75&&n<=6));
  if(!valid)return settingsFail();return raw;
}
/** Portable, resolved values. No token aliases, selectors, CSS functions or catalogue IDs are rendered. */
export function validateSettingsAppearance(raw:unknown):DesignSettings{
  try{
    const p=settingsRecord(raw,['schema','id','name','description','source','tokens','colours','actions','shadows','page','regions','shells','authoring',...['fields','layoutPrimitives','surfaces','motion','controlSizing','navigation','tooltip'].filter(k=>raw&&typeof raw==='object'&&Object.hasOwn(raw,k))]);
    if(p.schema!=='kanbien.design-settings/v1'||!presetId(p.id)||typeof p.description!=='string'||p.description.length>500||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(p.description))return settingsFail();
    const source=settingsRecord(p.source,['productId','designId']);
    const registry=defineDesignRegistry({schema:'kanbien.runtime-design-registry/v3',productId:source.productId,defaultDesign:source.designId,designs:[{id:source.designId,label:'Imported source',regions:p.regions,shells:p.shells}]});
    const tokens=settingsRecord(p.tokens,settingTokenNames);
    const values=Object.fromEntries(settingTokenNames.map(k=>[k,validateSettingToken(k,tokens[k])]));
    if(parseFloat(values['--ds-layout-container-reading-max']!)>parseFloat(values['--ds-layout-container-wide-max']!))return settingsFail();
    const a=settingsRecord(p.authoring,['calibration','colours']);if(a.calibration!==null&&(typeof a.calibration!=='string'||!/^[a-z0-9-]{1,100}$/.test(a.calibration)))return settingsFail();
    // Colour data is opaque here: its own public entry validates/resolves it.
    // Archive admission invokes those validators before committing a workspace.
    const detach=<T,>(v:unknown):T=>{const text=JSON.stringify(v);if(!text||text.length>96*1024)return settingsFail();return JSON.parse(text) as T;};
    const colourSource=detach<SettingsColourSource|null>(a.colours);
    const colours=detach<RuntimeColourDefinition|RuntimeColourwayDefinition|null>(p.colours);
    return Object.freeze({schema:'kanbien.design-settings/v1',id:p.id,name:presetName(p.name),description:p.description,
      source:Object.freeze({productId:registry.productId,designId:registry.defaultDesign}),tokens:Object.freeze(values),colours,
      actions:validateActions(p.actions),shadows:validateShadows(p.shadows),page:p.page===null?null:validatePageLayout(p.page),
      ...(Object.hasOwn(p,'fields')?{fields:validateFields(p.fields)}:{}),
      ...(Object.hasOwn(p,'layoutPrimitives')?{layoutPrimitives:validateLayoutPrimitives(p.layoutPrimitives)}:{}),
      ...(Object.hasOwn(p,'surfaces')?{surfaces:validateSurfaces(p.surfaces)}:{}),
      ...(Object.hasOwn(p,'motion')?{motion:validateMotionPolicy(p.motion)}:{}),
      ...(Object.hasOwn(p,'controlSizing')?{controlSizing:validateControlSizingPolicy(p.controlSizing)}:{}),
      ...(Object.hasOwn(p,'navigation')?{navigation:validateNavigationPolicy(p.navigation)}:{}),
      ...(Object.hasOwn(p,'tooltip')?{tooltip:validateTooltipPolicy(p.tooltip)}:{}),
      regions:registry.designs[0]!.regions??{},shells:registry.designs[0]!.shells??{},authoring:Object.freeze({calibration:a.calibration as string|null,colours:colourSource})});
  }catch{return settingsFail();}
}
export function settingsVariables(raw:unknown,fonts:Readonly<Record<string,string>>={}):Readonly<Record<string,string>>{
  const s=validateSettingsAppearance(raw);
  if(Object.entries(fonts).some(([k,v])=>!/^[A-Za-z0-9 -]+$/.test(k)||!/^"preset-[a-z0-9-]+-font-\d+"$/.test(v)))return settingsFail();
  return Object.freeze(Object.fromEntries(Object.entries(s.tokens).map(([k,v])=>[k,k.endsWith('-font-family')?v.split(',').map(f=>fonts[f.trim().replace(/^["']|["']$/g,'')]??f).join(','):v])));
}
export const designSettingsFieldGuide={identity:'Stable preset ID independent of editable name/description. Source IDs record provenance, not target product ownership.',tokens:'Complete closed set of resolved typography/layout values, never arbitrary CSS or aliases.',policies:'Existing validated colour/action/shadow/page/region/shell policies; null colours/page means retain product defaults.',authoring:'Optional calibration reference for authoring UI only; runtime does not consult a catalogue.'} as const;
