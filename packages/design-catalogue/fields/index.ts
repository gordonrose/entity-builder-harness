import {defaultFieldPolicy,fieldSizeRanges,fieldMotionParts,fieldAnatomies,validateFields,type FieldAppearance,type FieldAnatomy} from '@kanbien/design-system';
import type {ColourRole} from '@kanbien/design-system/colour';
export {textFieldTemplates,applyTextFieldTemplate,matchingTextFieldTemplate,type TextFieldTemplate} from './text.js';

export type SelectionFieldKind='radio'|'checkbox'|'select';
export type FieldTemplate={readonly id:string;readonly label:string;readonly family:string;readonly appearance:FieldAppearance};
type Recipe=readonly [id:string,label:string,appearance:FieldAppearance];
const sizes=Object.fromEntries(Object.entries(fieldSizeRanges).map(([key,range])=>[key,range[2]]));
const motion=Object.fromEntries(fieldMotionParts.map(part=>[part,{effects:[],duration:0,easing:'ease-out'}]));
const anatomy=Object.fromEntries(Object.entries(fieldAnatomies).map(([key,values])=>[key,values[0]]));
const build=(choice:NonNullable<FieldAnatomy['choice']>,presentation:NonNullable<FieldAnatomy['presentation']>='inline',indicatorPosition:NonNullable<FieldAnatomy['indicatorPosition']>='start'):FieldAppearance=>({anatomy:{choice,presentation,indicatorPosition}});
const menu=(selectTrigger:NonNullable<FieldAnatomy['selectTrigger']>,selectMenu:NonNullable<FieldAnatomy['selectMenu']>):FieldAppearance=>({anatomy:{selectTrigger,selectMenu}});
const checked=(surface:ColourRole,text:ColourRole,border:ColourRole=surface):FieldAppearance=>({colours:{checked:{surface,text,border,indicator:text,innerRing:text}}});
const paint=(surface:ColourRole,text:ColourRole,border:ColourRole='border.control'):FieldAppearance=>({colours:{rest:{surface,text,border,chevron:text}}});
const outline=checked('surface.raised','text.primary','text.primary');
const accent=checked('accent.subtle','accent.on-subtle','accent.on-subtle');
const inverse=checked('banner.background','banner.foreground');
const dot=(choice=1.5,indicator=.45):FieldAppearance=>({sizes:{choice,indicator}});
function list(recipes:readonly Recipe[]):readonly FieldTemplate[]{
 return Object.freeze(recipes.map(([id,label,patch])=>{
  const {schema,...appearance}=validateFields({...defaultFieldPolicy,radioRing:false,indicators:{checkbox:'tick',radio:'dot',select:'chevron'},...patch,anatomy:{...anatomy,...patch.anatomy},sizes:{...sizes,...patch.sizes},motion:{...motion,...(['stroke','stamp'].includes(patch.anatomy?.choice??'')?{indicator:{effects:['smooth'],duration:260,easing:'ease-out'}}:{}),...patch.motion}});
  const a=appearance.anatomy!;
  const family=a.selectMenu!=='native'?a.selectTrigger+' / '+a.selectMenu:a.presentation!=='inline'?a.presentation+' / '+a.choice:a.choice!;
  return Object.freeze({id,label,family,appearance:Object.freeze(appearance)});
 }));
}

/** Original recipes informed by layered CSS experiments, Radix choice-card anatomy
 * and MDN/Chrome native customizable selects. References/limits are in README. */
export const fieldTemplates:Readonly<Record<SelectionFieldKind,readonly FieldTemplate[]>>=Object.freeze({
 radio:list([
  ['classic','01 · Precision outline',{...outline,...dot(1.25,.4)}],
  ['cutout','02 · Cut-out disc',{...build('cutout'),...dot(1.75,.3)}],
  ['inset','03 · Recessed well',{...build('inset'),...outline,...dot(1.75,.4)}],
  ['raised','04 · Raised ceramic',{...build('raised'),...outline,...dot(1.75,.45)}],
  ['drawn','05 · Drawn orbit',{...build('stroke'),...outline,...dot(1.75,.65),indicators:{radio:'ring'}}],
  ['stamp','06 · Ink stamp',{...build('stamp'),...outline,...dot(1.75,.6),indicators:{radio:'ring'}}],
  ['bracket','07 · Technical brackets',{...build('bracket'),...outline,...dot(1.75,.45),indicators:{radio:'diamond'}}],
  ['bare','08 · Floating dot',{...build('bare'),...outline,...dot(1.75,.65)}],
  ['halo','09 · Halo disc',{...build('glow'),...dot(1.75,.4)}],
  ['target','10 · Target — inner ring',{...outline,radioRing:true,sizes:{choice:1.5,indicator:.3,innerRing:.8}}],
  ['double-ring','11 · Recessed double ring',{...build('inset'),...outline,radioRing:true,sizes:{choice:1.75,indicator:.4,innerRing:.85},indicators:{radio:'ring'}}],
  ['row-start','12 · Selection row',{...build('flat','row'),...outline,...dot()}],
  ['row-end','13 · Trailing indicator row',{...build('cutout','row','end'),...dot()}],
  ['row-inset','14 · Recessed selection row',{...build('inset','row','end'),...outline,...dot()}],
  ['card','15 · Raised choice card',{...build('raised','card'),...outline,...dot()}],
  ['card-corner','16 · Corner badge card',{...build('cutout','card','corner'),...dot()}],
  ['card-drawn','17 · Drawn orbit card',{...build('stroke','card','end'),...outline,...dot(1.5,.6),indicators:{radio:'ring'}}],
  ['tile','18 · Choice tile',{...build('flat','tile'),...outline,...dot(1.75)}],
  ['tile-technical','19 · Technical tile',{...build('bracket','tile','corner'),...outline,...dot(1.75),indicators:{radio:'diamond'}}],
  ['tile-inset','20 · Recessed tile',{...build('inset','tile'),...outline,...dot(2,.35)}],
  ['segmented','21 · Segmented choice',{...build('flat','segmented'),...outline,...dot(1.25)}],
  ['segmented-dot','22 · Floating-dot segments',{...build('bare','segmented'),...outline,...dot(1.25,.6)}],
  ['segmented-inset','23 · Recessed segments',{...build('inset','segmented','end'),...outline,...dot(1.25)}],
  ['stamp-card','24 · Editorial stamp card',{...build('stamp','card','end'),...outline,...dot(1.75,.55),indicators:{radio:'ring'}}],
  ['halo-tile','25 · Halo campaign tile',{...build('glow','tile','corner'),...inverse,...dot(1.75)}],
 ]),
 checkbox:list([
  ['classic','01 · Precision square',{...outline,radius:'0.125rem',...dot(1.5,.6)}],
  ['bare','02 · Boxless check',{...build('bare'),...outline,...dot(1.75,.7)}],
  ['cutout','03 · Cut-out check',{...build('cutout'),...dot(1.75,.55),radius:'0.25rem'}],
  ['inset','04 · Recessed box',{...build('inset'),...outline,...dot(1.75,.6),radius:'0.25rem'}],
  ['bold','05 · Raised tile check',{...build('raised'),radius:'0rem',borderWidth:'0.1875rem',...dot(1.5,.6)}],
  ['drawn','06 · Drawn check stroke',{...build('stroke'),...outline,...dot(1.75,.65),radius:'0.25rem'}],
  ['stamp','07 · Ink-stamped check',{...build('stamp'),...outline,...dot(1.75,.7),radius:'0rem'}],
  ['paper','08 · Folded paper',{...build('paper'),...outline,...dot(1.75,.6),radius:'0rem'}],
  ['bracket','09 · Corner brackets',{...build('bracket'),...outline,...dot(1.75,.6)}],
  ['halo','10 · Halo check',{...build('glow'),...dot(1.75,.6),radius:'0.375rem'}],
  ['row-start','11 · Selection row',{...build('flat','row'),...outline,...dot()}],
  ['row-end','12 · Trailing check row',{...build('stroke','row','end'),...outline,...dot(1.5,.65)}],
  ['row-inset','13 · Recessed check row',{...build('inset','row'),...outline,...dot(1.5,.6)}],
  ['card','14 · Raised selection card',{...build('raised','card'),...outline,...dot(1.5,.6)}],
  ['card-corner','15 · Corner check card',{...build('stroke','card','corner'),...outline,...dot(1.5,.65)}],
  ['card-paper','16 · Paper selection card',{...build('paper','card','end'),...outline,...dot(1.75,.6)}],
  ['card-stamp','17 · Stamped selection card',{...build('stamp','card','end'),...outline,...dot(1.75,.65)}],
  ['tile','18 · Selection tile',{...build('flat','tile'),...accent,...dot(1.75,.6)}],
  ['tile-inset','19 · Recessed selection tile',{...build('inset','tile'),...outline,...dot(1.75,.6)}],
  ['tile-corner','20 · Corner badge tile',{...build('cutout','tile','corner'),...dot(1.75,.6)}],
  ['segmented','21 · Multi-choice segments',{...build('flat','segmented'),...outline,...dot(1.25,.6)}],
  ['segmented-check','22 · Boxless check segments',{...build('bare','segmented'),...outline,...dot(1.25,.7)}],
  ['segmented-inset','23 · Recessed multi-choice',{...build('inset','segmented','end'),...outline,...dot(1.25,.6)}],
  ['cross-tile','24 · Technical cross tile',{...build('bracket','tile','corner'),...outline,...dot(1.75,.6),indicators:{checkbox:'cross'}}],
  ['square-card','25 · Inset-square card',{...build('cutout','card','end'),...outline,...dot(1.75,.5),indicators:{checkbox:'square'}}],
 ]),
 select:list([
  ['classic','01 · Native outline',{}],
  ['underline','02 · Underline + plain menu',{...menu('underline','plain'),radius:'0rem'}],
  ['filled','03 · Filled + soft rows',{...menu('filled','soft'),...paint('surface.section','text.primary'),radius:'0.5rem'}],
  ['split','04 · Split arrow + divided rows',{...menu('split','divided'),radius:'0.375rem'}],
  ['inset','05 · Recessed field + plain menu',{...menu('inset','plain'),radius:'0.5rem'}],
  ['raised','06 · Raised field + divided menu',{...menu('raised','divided'),radius:'0.375rem'}],
  ['minimal','07 · Borderless + plain menu',{...menu('minimal','plain')}],
  ['pill','08 · Pill + soft menu',{...menu('outline','soft'),radius:'2rem',paddingInline:'1.25rem'}],
  ['rich','09 · Rich icon-and-description menu',{...menu('outline','rich'),radius:'0.5rem'}],
  ['rich-underlined','10 · Editorial rich menu',{...menu('underline','rich'),radius:'0rem'}],
  ['rich-split','11 · Split trigger + rich menu',{...menu('split','rich'),radius:'0.5rem'}],
  ['rich-inset','12 · Recessed rich menu',{...menu('inset','rich'),radius:'0.5rem'}],
  ['rich-raised','13 · Raised rich menu',{...menu('raised','rich'),radius:'0.75rem'}],
  ['rich-filled','14 · Filled rich menu',{...menu('filled','rich'),...paint('surface.section','text.primary'),radius:'0.75rem'}],
  ['grid','15 · Two-column option tiles',{...menu('outline','grid'),radius:'0.5rem'}],
  ['grid-split','16 · Split trigger + option tiles',{...menu('split','grid'),radius:'0.75rem'}],
  ['grid-inset','17 · Recessed option tiles',{...menu('inset','grid'),radius:'0.5rem'}],
  ['grid-raised','18 · Raised option tiles',{...menu('raised','grid'),radius:'0.75rem'}],
  ['grid-minimal','19 · Borderless option tiles',{...menu('minimal','grid'),radius:'0.5rem'}],
  ['grid-filled','20 · Filled option tiles',{...menu('filled','grid'),...paint('surface.section','text.primary'),radius:'0.5rem'}],
  ['divided-underline','21 · Underline + divided list',{...menu('underline','divided'),radius:'0rem'}],
  ['soft-split','22 · Split trigger + soft list',{...menu('split','soft'),radius:'0.5rem'}],
  ['soft-inset','23 · Recessed soft list',{...menu('inset','soft'),radius:'0.5rem'}],
  ['divided-filled','24 · Filled grouped list',{...menu('filled','divided'),...paint('surface.section','text.primary'),radius:'0.5rem'}],
  ['plain-raised','25 · Raised plain menu',{...menu('raised','plain'),radius:'0rem'}],
 ]),
});
