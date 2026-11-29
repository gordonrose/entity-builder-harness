import {validatePanelHeaderPolicy,type PanelHeaderPolicy} from '../surfaces-and-spaces/panel-header/index';
export {modalPresentationStyles} from './modal-presentation';
import {validateTooltipSurfacePolicy,type TooltipSurfacePolicy} from '../surfaces-and-spaces/tooltip/index';
import {scrollbarVariants,type ScrollbarVariant} from '../foundations/scrollbars';
export {scrollbarVariants,scrollbarLabels,defaultScrollbarVariant,type ScrollbarVariant} from '../foundations/scrollbars';
export {defaultPanelHeaderPolicy,defaultPanelHeaderVisible,validatePanelHeaderPolicy,type PanelHeaderPolicy} from '../surfaces-and-spaces/panel-header/index';
import {surfaceTones,panelHeights,mobilePanelModes,panelSides,panelModes,mobilePanelHeights,mobilePanelWidthPercentRange,defaultSidePanelPolicy,validatePanelPolicy,type SurfaceTone,type SidePanelPolicy} from '../surfaces-and-spaces/panel/index';
export {surfaceTones,panelHeights,mobilePanelModes,panelSides,panelModes,mobilePanelHeights,mobilePanelWidthPercentRange,defaultSidePanelPolicy,type SurfaceTone,type SidePanelPolicy} from '../surfaces-and-spaces/panel/index';
import {validateSideMenuPanelPolicy,type SideMenuPanelPolicy} from '../surfaces-and-spaces/side-menu-panel/index';
export {defaultSideMenuPanelPolicy,sideMenuScrollModes,sideMenuScrollbars,validateSideMenuPanelPolicy,type SideMenuPanelPolicy} from '../surfaces-and-spaces/side-menu-panel/index';
import {validateMenuPolicy,defaultMenuPolicy,defaultSurfaceMenuSpacing,type MenuPolicy} from '../surfaces-and-spaces/menu/index';
export {defaultMenuPolicy,defaultMenuHeader,defaultMenuSections,defaultSurfaceMenuSpacing,validateMenuPolicy,type MenuPolicy,type MenuHeaderPolicy,type MenuSectionsPolicy,type SurfaceSpacing} from '../surfaces-and-spaces/menu/index';
import {adjustColourTone,colourToneStepRange} from './colour/tones.js';
import {contrastRatio} from './colour/values.js';
import {resolveContrastTone} from './colour/contrast.js';
import {colourRoles,type ColourRole,type HexColour} from './01.tokens/colour-roles.js';
import {renderCursorArtwork,type CursorArtwork} from './cursor-art.js';
import {shadowPresets,type ShadowPreset} from './shadows.js';
import type {SpaceStep} from './layout-primitives.js';
import {spacingRoles,spacingValueCSS,type SpaceValue} from './spacing.js';
import {LayoutInputError} from './validation.js';
import {shellPanelWidths} from './shell-layout.js';
import {defaultHeightLimits,validateHeightLimits,type HeightLimits} from './height-limits.js';
import {validateNavigationSurfaces,type NavigationSurfaces} from '../surfaces-and-spaces/navigation-surface/index';
export const pageBackgroundKinds=['solid','gradient','pattern'] as const;
export const backgroundPatterns=['dots','grid','diagonal'] as const;
export type PageBackgroundPolicy=({readonly kind:'solid'}|({readonly kind:'gradient';readonly colour:ColourRole;readonly strength:number;readonly angle:number}|{readonly kind:'pattern';readonly pattern:typeof backgroundPatterns[number];readonly colour:ColourRole;readonly strength:number;readonly size:number})&{readonly colourSteps?:number})&{readonly baseColour?:ColourRole;readonly baseSteps?:number};
export const pageBackgroundDefaults:Readonly<Record<typeof pageBackgroundKinds[number],PageBackgroundPolicy>>=Object.freeze({solid:Object.freeze({kind:'solid'}),gradient:Object.freeze({kind:'gradient',colour:'accent.background',strength:16,angle:135}),pattern:Object.freeze({kind:'pattern',pattern:'dots',colour:'text.primary',strength:8,size:32})});
export const surfaceToneRoles:Readonly<Record<SurfaceTone,readonly [ColourRole,ColourRole]>>={page:['surface.page','text.primary'],section:['surface.section','text.primary'],raised:['surface.raised','text.primary'],primary:['action.primary.background','action.primary.foreground'],secondary:['action.secondary.background','action.secondary.foreground'],accent:['accent.background','accent.foreground']};
export type SurfaceLine={readonly width:number;readonly style:'solid'|'dashed'|'dotted';readonly colour:ColourRole;readonly colourSteps?:number};
export const dividerEffects=['flat','inset','raised'] as const;
export type DividerEffect=typeof dividerEffects[number];
export type DividerWeight='subtle'|'strong';
export const dividerVariants=['surface','container','menu'] as const;
/** Instance defaults are construction requirements, not saved appearance overrides. */
export const surfaceComponentDefaults=Object.freeze({variant:'card',nested:false} as const);
export const dividerComponentDefaults=Object.freeze({variant:'surface',weight:'subtle',container:'container'} as const);
export const menuSurfaceDefaults=Object.freeze({variant:'menu',tone:'raised',border:false,toneSteps:0} as const);
export const dropdownSurfaceDefaults=Object.freeze({colour:'surface.raised',toneSteps:0,shadow:'floating',scrollWithChrome:'body',scrollWithoutChrome:'surface'} as const);
export type DividerVariant=typeof dividerVariants[number];
export type DividerSpacing=Readonly<Record<DividerVariant,{readonly before:SpaceValue;readonly after:SpaceValue}>>;
const defaultDividerSpacing:DividerSpacing=Object.freeze({surface:Object.freeze({before:6,after:6}),container:Object.freeze({before:4,after:4}),menu:Object.freeze({before:2,after:2})});
export const dividerShades={soft:.25,deep:.55,ink:.8} as const;
export type DividerShade=keyof typeof dividerShades;
export type DividerLine=SurfaceLine&{readonly colourMode?:'role'|'surface-shade';readonly shade?:DividerShade};
/** The existing line fields define subtle; old saved policies remain valid. */
export type SurfaceDivider=DividerLine&{readonly strong?:DividerLine;readonly effect?:DividerEffect;readonly depth?:number;readonly spacing?:DividerSpacing};
export const cursorChoices={default:['auto','default'],pointer:['pointer','default'],text:['text','vertical-text'],help:['help','context-menu'],wait:['wait','progress'],progress:['progress','wait'],unavailable:['not-allowed','no-drop'],move:['move','all-scroll'],grab:['grab','move'],grabbing:['grabbing','move'],'resize-inline':['col-resize','ew-resize'],'resize-block':['row-resize','ns-resize']} as const;
export type CursorRole=keyof typeof cursorChoices;
export type CursorPolicy={readonly [K in CursorRole]:typeof cursorChoices[K][number]};
export const cursorStyles=['solid','outline','two-tone'] as const;
export interface CursorAppearance{readonly size:number;readonly fill:ColourRole;readonly border:ColourRole;readonly borderWidth:number;readonly style:typeof cursorStyles[number];readonly fillSteps?:number;readonly borderSteps?:number}
export const defaultCursorAppearance:CursorAppearance=Object.freeze({size:32,fill:'text.primary',border:'surface.raised',borderWidth:1,style:'solid'});
export type CursorAppearances=Readonly<Partial<Record<CursorRole,CursorAppearance>>>;
export const defaultCursors:CursorPolicy=Object.freeze({default:'auto',pointer:'pointer',text:'text',help:'help',wait:'wait',progress:'progress',unavailable:'not-allowed',move:'move',grab:'grab',grabbing:'grabbing','resize-inline':'col-resize','resize-block':'row-resize'});
export const resizeAppearances=['line','pill','grip','double'] as const;
export interface ScrollbarAppearance{readonly thickness:number;readonly radius:number;readonly inset:number;readonly hover:ColourRole;readonly hoverSteps?:number}
export interface ScrollbarPolicy{readonly width:'auto'|'thin';readonly thumb:ColourRole;readonly track:ColourRole;readonly thumbSteps?:number;readonly trackSteps?:number;readonly appearance?:ScrollbarAppearance}
export const scrollbarShapeRanges=Object.freeze({thickness:Object.freeze([8,24,1] as const),radius:Object.freeze([0,12,.5] as const),inset:Object.freeze([0,6,1] as const),minimumThumb:6});
export const defaultScrollbarAppearance:ScrollbarAppearance=Object.freeze({thickness:16,radius:8,inset:3,hover:'text.primary'});
export interface ResizeBarPolicy{readonly thickness:number;readonly colour:ColourRole;readonly hoverColour:ColourRole;readonly appearance?:typeof resizeAppearances[number];readonly length?:number;readonly radius?:number;readonly track?:ColourRole;readonly gap?:SpaceValue;readonly colourSteps?:number;readonly hoverColourSteps?:number;readonly trackSteps?:number}
export const defaultResizeBarPolicy:ResizeBarPolicy=Object.freeze({thickness:2,colour:'border.control',hoverColour:'focus.ring'});
export const defaultScrollbars:Readonly<Record<ScrollbarVariant,ScrollbarPolicy>>=Object.freeze({major:Object.freeze({width:'auto',thumb:'text.secondary',track:'surface.page'}),minor:Object.freeze({width:'thin',thumb:'text.secondary',track:'surface.raised'}),tooltip:Object.freeze({width:'thin',thumb:'text.secondary',track:'surface.raised'})});
/** Native scrollbar space is allocated only when needed, never on an idle document. */
 const scrollbarLayoutRecipe=Object.freeze({gutter:'auto',insetStyle:'solid',insetColour:'transparent',clip:'padding-box',forcedColours:'auto',forcedWidth:'auto'} as const);
/** Applied only when an author opts a content card into governed height limits. */
export const defaultCardHeightSettings:Readonly<{heightLimits:HeightLimits;scrollbar:keyof typeof defaultScrollbars}>=Object.freeze({heightLimits:defaultHeightLimits,scrollbar:'minor'});
export const modalWidths=['reading','wide'] as const;
export interface ModalPolicy{readonly showHeader?:boolean;readonly width:typeof modalWidths[number];readonly height:'content'|'viewport';readonly mobile:'inset'|'fullscreen';readonly padding:SpaceValue;readonly gap:SpaceValue;readonly gutter:SpaceStep;readonly tone:SurfaceTone;readonly shadow:ShadowPreset;readonly dividers:boolean;readonly backdropOpacity:number;readonly backdropColour?:ColourRole;readonly backdropToneSteps?:number;readonly colour?:ColourRole;readonly toneSteps?:number}
export const defaultModalPolicy:ModalPolicy=Object.freeze({width:'reading',height:'content',mobile:'inset',padding:'surfaceInset',gap:'contentGap',gutter:4,tone:'raised',shadow:'floating',dividers:true,backdropOpacity:48});
export const selectionModalPresentation=Object.freeze({mobile:'fullscreen',height:'viewport'} as const);
export const modalScrollLock='hidden';
export interface SurfacesPolicy{
 readonly tooltip?:TooltipSurfacePolicy;
 readonly panelHeader?:PanelHeaderPolicy;
 readonly navigation?:NavigationSurfaces;
 readonly menu?:MenuPolicy;
 readonly schema:'kanbien.surfaces/v1';readonly radius:number;
 readonly nestedRadius?:boolean;
 readonly pageBackground?:PageBackgroundPolicy;
 readonly cursors?:CursorPolicy;
 readonly cursorAppearance?:CursorAppearances;
 readonly panel?:SidePanelPolicy;
 readonly sideMenuPanel?:SideMenuPanelPolicy;
 readonly modal?:ModalPolicy;
 readonly resizeBar?:ResizeBarPolicy;
 readonly scrollbars?:Readonly<Record<'major'|'minor',ScrollbarPolicy>&Partial<Record<'tooltip',ScrollbarPolicy>>>;
 readonly border:SurfaceLine;readonly divider:SurfaceDivider;
 readonly card:{readonly padding:SpaceValue;readonly gap:SpaceValue;readonly tone:SurfaceTone;readonly shadow:ShadowPreset;readonly colour?:ColourRole;readonly toneSteps?:number;readonly heightLimits?:HeightLimits;readonly scrollbar?:keyof typeof defaultScrollbars};
}
const defaultStrongDivider:SurfaceLine=Object.freeze({width:2,style:'solid',colour:'text.primary'});
export const defaultSurfacesPolicy:SurfacesPolicy=Object.freeze({schema:'kanbien.surfaces/v1',radius:.75,nestedRadius:false,border:Object.freeze({width:1,style:'solid',colour:'border.control'}),divider:Object.freeze({width:1,style:'solid',colour:'border.control',strong:defaultStrongDivider,effect:'flat',depth:1,spacing:defaultDividerSpacing}),menu:defaultMenuPolicy,card:Object.freeze({padding:'surfaceInset',gap:'contentGap',tone:'raised',shadow:'raised'})});
export function validateSurfaces(raw:unknown):SurfacesPolicy{
 const fail=():never=>{throw new LayoutInputError('surfaces.policy');};
 const record=(v:unknown,keys:string[],optional:string[]=[])=>{if(!v||typeof v!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(v)))return fail();const p=v as Record<string,unknown>;if(Object.keys(p).some(k=>!keys.includes(k)&&!optional.includes(k))||keys.some(k=>!Object.hasOwn(p,k)))return fail();return p;};
 const bounded=(v:unknown,min:number,max:number,integer=false)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max||(integer&&!Number.isInteger(v)))return fail();return v;};
 const surfaceSpace=(v:unknown):SpaceValue=>typeof v==='string'&&spacingRoles.includes(v as any)?v as SpaceValue:bounded(v,0,9,true) as SpaceStep;
 const offsets=(p:Record<string,unknown>,keys:string[])=>Object.fromEntries(keys.filter(key=>Object.hasOwn(p,key)).map(key=>[key,bounded(p[key],colourToneStepRange.minimum,colourToneStepRange.maximum,true)]));
 const paintKeys=['colour','toneSteps'];
 const surfacePaint=(p:Record<string,unknown>)=>{if(Object.hasOwn(p,'colour')&&!colourRoles.includes(p.colour as ColourRole))return fail();return {...(Object.hasOwn(p,'colour')?{colour:p.colour as ColourRole}:{}),...offsets(p,['toneSteps'])};};
 const line=(v:unknown,min:number):SurfaceLine=>{const p=record(v,['width','style','colour'],['colourSteps']);if(!['solid','dashed','dotted'].includes(p.style as string)||!colourRoles.includes(p.colour as ColourRole))return fail();return Object.freeze({width:bounded(p.width,min,4),style:p.style as SurfaceLine['style'],colour:p.colour as ColourRole,...offsets(p,['colourSteps'])});};
 const p=record(raw,['schema','radius','border','divider','card'],['tooltip','panelHeader','menu','navigation','nestedRadius','pageBackground','cursors','cursorAppearance','panel','sideMenuPanel','modal','resizeBar','scrollbars']),c=record(p.card,['padding','gap','tone','shadow'],[...paintKeys,'heightLimits','scrollbar']);
 const cardHeight=Object.hasOwn(c,'heightLimits')?validateHeightLimits(c.heightLimits,['card','heightLimits']):undefined;
 if(Object.hasOwn(c,'scrollbar')&&(!cardHeight||typeof c.scrollbar!=='string'||!Object.hasOwn(defaultScrollbars,c.scrollbar)))return fail();
 const cardSizing=cardHeight?{heightLimits:cardHeight,scrollbar:(c.scrollbar??defaultCardHeightSettings.scrollbar) as keyof typeof defaultScrollbars}:{};
 const modal=(v:unknown):ModalPolicy=>{
  const m=record(v,['width','height','mobile','padding','gap','gutter','tone','shadow','dividers','backdropOpacity'],['showHeader','backdropColour','backdropToneSteps',...paintKeys]);
  if(Object.hasOwn(m,'showHeader')&&typeof m.showHeader!=='boolean')return fail();
  if(!modalWidths.includes(m.width as ModalPolicy['width'])||!['content','viewport'].includes(m.height as string)||!['inset','fullscreen'].includes(m.mobile as string)||!surfaceTones.includes(m.tone as SurfaceTone)||!shadowPresets.includes(m.shadow as ShadowPreset)||typeof m.dividers!=='boolean'||Object.hasOwn(m,'backdropColour')&&!colourRoles.includes(m.backdropColour as ColourRole))return fail();
  return Object.freeze({...(Object.hasOwn(m,'showHeader')?{showHeader:m.showHeader as boolean}:{}),width:m.width as ModalPolicy['width'],height:m.height as ModalPolicy['height'],mobile:m.mobile as ModalPolicy['mobile'],padding:surfaceSpace(m.padding),gap:surfaceSpace(m.gap),gutter:bounded(m.gutter,1,9,true) as SpaceStep,tone:m.tone as SurfaceTone,shadow:m.shadow as ShadowPreset,dividers:m.dividers,backdropOpacity:bounded(m.backdropOpacity,0,80),...surfacePaint(m),...(Object.hasOwn(m,'backdropColour')?{backdropColour:m.backdropColour as ColourRole}:{}),...(Object.hasOwn(m,'backdropToneSteps')?{backdropToneSteps:bounded(m.backdropToneSteps,-25,25,true)}:{})});
 };
 const cursors=(v:unknown):CursorPolicy=>{const n=record(v,Object.keys(cursorChoices));for(const key of Object.keys(cursorChoices) as CursorRole[])if(!(cursorChoices[key] as readonly unknown[]).includes(n[key]))return fail();return Object.freeze({...n}) as CursorPolicy;};
 const cursorAppearance=(v:unknown):CursorAppearances=>{const n=record(v,[],Object.keys(cursorChoices));return Object.freeze(Object.fromEntries(Object.entries(n).map(([key,value])=>{const a=record(value,['size','fill','border','borderWidth','style'],['fillSteps','borderSteps']);if(!colourRoles.includes(a.fill as ColourRole)||!colourRoles.includes(a.border as ColourRole)||!cursorStyles.includes(a.style as CursorAppearance['style']))return fail();const borderWidth=bounded(a.borderWidth,0,4);if(a.style==='outline'&&borderWidth===0)return fail();return [key,Object.freeze({size:bounded(a.size,24,64,true),fill:a.fill as ColourRole,border:a.border as ColourRole,borderWidth,...offsets(a,['fillSteps','borderSteps']),style:a.style as CursorAppearance['style']})];})));};
 const background=(v:unknown):PageBackgroundPolicy=>{const kind=v&&typeof v==='object'?(v as Record<string,unknown>).kind:undefined;
  const base=(b:Record<string,unknown>)=>{if(Object.hasOwn(b,'baseColour')&&!colourRoles.includes(b.baseColour as ColourRole))return fail();return {...(Object.hasOwn(b,'baseColour')?{baseColour:b.baseColour as ColourRole}:{}),...offsets(b,['baseSteps'])};};
  if(kind==='solid'){const b=record(v,['kind'],['baseColour','baseSteps']);return Object.freeze({kind,...base(b)});}
  if(kind!=='gradient'&&kind!=='pattern')return fail();
  const b=record(v,kind==='gradient'?['kind','colour','strength','angle']:['kind','pattern','colour','strength','size'],['colourSteps','baseColour','baseSteps']);
  if(!colourRoles.includes(b.colour as ColourRole))return fail();
  const shared={colour:b.colour as ColourRole,...base(b),...offsets(b,['colourSteps']),strength:bounded(b.strength,0,30)};
  if(kind==='gradient')return Object.freeze({kind,...shared,angle:bounded(b.angle,0,360,true)});
  if(!backgroundPatterns.includes(b.pattern as typeof backgroundPatterns[number]))return fail();
  return Object.freeze({kind,...shared,pattern:b.pattern as typeof backgroundPatterns[number],size:bounded(b.size,16,128,true)});
 };
 const panel=validatePanelPolicy;
 const resizeBar=(v:unknown):ResizeBarPolicy=>{const n=record(v,['thickness','colour','hoverColour'],['appearance','length','radius','track','gap','colourSteps','hoverColourSteps','trackSteps']);if(!colourRoles.includes(n.colour as ColourRole)||!colourRoles.includes(n.hoverColour as ColourRole)||Object.hasOwn(n,'appearance')&&!resizeAppearances.includes(n.appearance as typeof resizeAppearances[number])||Object.hasOwn(n,'track')&&!colourRoles.includes(n.track as ColourRole))return fail();return Object.freeze({thickness:bounded(n.thickness,1,4),colour:n.colour as ColourRole,hoverColour:n.hoverColour as ColourRole,...offsets(n,['colourSteps','hoverColourSteps','trackSteps']),...(Object.hasOwn(n,'appearance')?{appearance:n.appearance as typeof resizeAppearances[number]}:{}),...(Object.hasOwn(n,'length')?{length:bounded(n.length,24,128,true)}:{}),...(Object.hasOwn(n,'radius')?{radius:bounded(n.radius,0,12)}:{}),...(Object.hasOwn(n,'track')?{track:n.track as ColourRole}:{}),...(Object.hasOwn(n,'gap')?{gap:surfaceSpace(n.gap)}:{})});};
 const scrollbarAppearance=(v:unknown):ScrollbarAppearance=>{const a=record(v,['thickness','radius','inset','hover'],['hoverSteps']),thickness=bounded(a.thickness,scrollbarShapeRanges.thickness[0],scrollbarShapeRanges.thickness[1],true),inset=bounded(a.inset,scrollbarShapeRanges.inset[0],scrollbarShapeRanges.inset[1],true);if(thickness-inset*2<scrollbarShapeRanges.minimumThumb||!colourRoles.includes(a.hover as ColourRole))return fail();return Object.freeze({thickness,inset,radius:bounded(a.radius,scrollbarShapeRanges.radius[0],scrollbarShapeRanges.radius[1]),hover:a.hover as ColourRole,...offsets(a,['hoverSteps'])});};
 const scrollbars=(v:unknown):NonNullable<SurfacesPolicy['scrollbars']>=>{const n=record(v,['major','minor'],['tooltip']);return Object.freeze(Object.fromEntries(scrollbarVariants.filter(key=>Object.hasOwn(n,key)).map(key=>{const s=record(n[key],['width','thumb','track'],['appearance','thumbSteps','trackSteps']);if(!['auto','thin'].includes(s.width as string)||!colourRoles.includes(s.thumb as ColourRole)||!colourRoles.includes(s.track as ColourRole))return fail();return [key,Object.freeze({width:s.width as ScrollbarPolicy['width'],thumb:s.thumb as ColourRole,track:s.track as ColourRole,...offsets(s,['thumbSteps','trackSteps']),...(Object.hasOwn(s,'appearance')?{appearance:scrollbarAppearance(s.appearance)}:{})})];})) as NonNullable<SurfacesPolicy['scrollbars']>);};
 const dividerLine=(v:unknown,extra:string[]=[]):DividerLine=>{const d=record(v,['width','style','colour'],['colourMode','shade','colourSteps',...extra]);if(Object.hasOwn(d,'colourMode')&&!['role','surface-shade'].includes(d.colourMode as string))return fail();if(Object.hasOwn(d,'shade')&&!Object.hasOwn(dividerShades,d.shade as string))return fail();return Object.freeze({...line({width:d.width,style:d.style,colour:d.colour,...offsets(d,['colourSteps'])},1),...(Object.hasOwn(d,'colourMode')?{colourMode:d.colourMode as 'role'|'surface-shade'}:{}),...(Object.hasOwn(d,'shade')?{shade:d.shade as DividerShade}:{})});};
 const d=record(p.divider,['width','style','colour'],['strong','effect','depth','spacing','colourMode','shade','colourSteps']);
 if(Object.hasOwn(p,'nestedRadius')&&typeof p.nestedRadius!=='boolean')return fail();
 if(Object.hasOwn(d,'effect')&&!dividerEffects.includes(d.effect as DividerEffect))return fail();
 const spacing=(v:unknown):DividerSpacing=>{const values=record(v,[...dividerVariants]);return Object.freeze(Object.fromEntries(dividerVariants.map(key=>{const s=record(values[key],['before','after']);return [key,Object.freeze({before:surfaceSpace(s.before),after:surfaceSpace(s.after)})];})) as Record<DividerVariant,{before:SpaceValue;after:SpaceValue}>);};
 const divider:SurfaceDivider=Object.freeze({...dividerLine(d,['strong','effect','depth','spacing']),...(Object.hasOwn(d,'strong')?{strong:dividerLine(d.strong)}:{}),...(Object.hasOwn(d,'effect')?{effect:d.effect as DividerEffect}:{}),...(Object.hasOwn(d,'depth')?{depth:bounded(d.depth,0,2)}:{}),...(Object.hasOwn(d,'spacing')?{spacing:spacing(d.spacing)}:{})});
 if(p.schema!=='kanbien.surfaces/v1'||!surfaceTones.includes(c.tone as SurfaceTone)||!shadowPresets.includes(c.shadow as ShadowPreset))return fail();
 const menu=validateMenuPolicy;
 return Object.freeze({schema:'kanbien.surfaces/v1',...(Object.hasOwn(p,'tooltip')?{tooltip:validateTooltipSurfacePolicy(p.tooltip)}:{}),...(Object.hasOwn(p,'panelHeader')?{panelHeader:validatePanelHeaderPolicy(p.panelHeader)}:{}),...(Object.hasOwn(p,'navigation')?{navigation:validateNavigationSurfaces(p.navigation)}:{}),...(Object.hasOwn(p,'menu')?{menu:menu(p.menu)}:{}),radius:bounded(p.radius,0,2),...(Object.hasOwn(p,'nestedRadius')?{nestedRadius:p.nestedRadius as boolean}:{}),...(Object.hasOwn(p,'pageBackground')?{pageBackground:background(p.pageBackground)}:{}),...(Object.hasOwn(p,'cursors')?{cursors:cursors(p.cursors)}:{}),...(Object.hasOwn(p,'cursorAppearance')?{cursorAppearance:cursorAppearance(p.cursorAppearance)}:{}),...(Object.hasOwn(p,'panel')?{panel:panel(p.panel)}:{}),...(Object.hasOwn(p,'sideMenuPanel')?{sideMenuPanel:validateSideMenuPanelPolicy(p.sideMenuPanel)}:{}),...(Object.hasOwn(p,'modal')?{modal:modal(p.modal)}:{}),...(Object.hasOwn(p,'resizeBar')?{resizeBar:resizeBar(p.resizeBar)}:{}),...(Object.hasOwn(p,'scrollbars')?{scrollbars:scrollbars(p.scrollbars)}:{}),border:line(p.border,0),divider,card:Object.freeze({padding:surfaceSpace(c.padding),gap:surfaceSpace(c.gap),tone:c.tone as SurfaceTone,shadow:c.shadow as ShadowPreset,...surfacePaint(c),...cardSizing})});
}
const toneHex=(hex:string,steps=0)=>steps&&/^#[\da-f]{6}$/i.test(hex)?adjustColourTone(hex,steps).hex:hex;
/** Opaque surface relationships. The background stays authored; its ink adapts. */
export function resolveSurfaceColours(policy:{readonly colour?:ColourRole;readonly toneSteps?:number},pair:readonly [ColourRole,ColourRole],colours:Readonly<Record<ColourRole,HexColour>>){
 if(!policy||typeof policy!=='object'||!Array.isArray(pair)||pair.length!==2||pair.some(role=>!colourRoles.includes(role))||Object.hasOwn(policy,'colour')&&!colourRoles.includes(policy.colour!)||Object.hasOwn(policy,'toneSteps')&&(!Number.isInteger(policy.toneSteps)||policy.toneSteps! < -25||policy.toneSteps! > 25))throw new LayoutInputError('surfaces.policy');
 const paint=adjustColourTone(colours[policy.colour??pair[0]],policy.toneSteps??0);
 return Object.freeze({paint,ink:resolveContrastTone(colours[pair[1]],0,[paint.hex],4.5),link:resolveContrastTone(colours['text.link'],0,[paint.hex],4.5),focus:resolveContrastTone(colours['focus.ring'],0,[paint.hex],3)});
}
/** Essential resize handle and hover/focus against their actual opaque track. */
export function resolveResizeColours(raw:ResizeBarPolicy,colours:Readonly<Record<ColourRole,HexColour>>,receiving:readonly string[]=[colours['surface.page']]){
 const policy=validateSurfaces({...defaultSurfacesPolicy,resizeBar:raw}).resizeBar!;
 const track=policy.track?adjustColourTone(colours[policy.track],policy.trackSteps??0):null;
 const adjacent=track?[track.hex]:receiving;
 return Object.freeze({track,line:resolveContrastTone(colours[policy.colour],policy.colourSteps??0,adjacent,3),hover:resolveContrastTone(colours[policy.hoverColour],policy.hoverColourSteps??0,adjacent,3),focus:resolveContrastTone(colours['focus.ring'],0,adjacent,3)});
}
/** Resolve the same relationship for runtime CSS and authoring feedback. */
export function resolveScrollbarColours(raw:ScrollbarPolicy,colours:Readonly<Record<ColourRole,HexColour>>){
 const policy=validateSurfaces({...defaultSurfacesPolicy,scrollbars:{major:raw,minor:raw}}).scrollbars!.major;
 const track=adjustColourTone(colours[policy.track],policy.trackSteps??0);
 const thumb=resolveContrastTone(colours[policy.thumb],policy.thumbSteps??0,[track.hex],3);
 const hover=policy.appearance?resolveContrastTone(colours[policy.appearance.hover],policy.appearance.hoverSteps??0,[track.hex],3):thumb;
 return Object.freeze({track,thumb,hover,scheme:contrastRatio(track.hex,'#000000')>=contrastRatio(track.hex,'#FFFFFF')?'light' as const:'dark' as const});
}
/** Keep authored paired ink where readable; explicit paint edits adapt it if needed. */
export function surfaceColourVariables(policy:{readonly colour?:ColourRole;readonly toneSteps?:number},pair:readonly [ColourRole,ColourRole],colours?:Readonly<Record<ColourRole,HexColour>>){
 if(!Array.isArray(pair)||pair.length!==2||pair.some(role=>!colourRoles.includes(role))||Object.hasOwn(policy,'colour')&&!colourRoles.includes(policy.colour!)||Object.hasOwn(policy,'toneSteps')&&(!Number.isInteger(policy.toneSteps)||policy.toneSteps! < -25||policy.toneSteps! > 25))throw new LayoutInputError('surfaces.policy');
 const role=policy.colour??pair[0],token=(r:ColourRole)=>`var(--ds-colour-${r.replaceAll('.','-')})`;
 if(!colours||[role,pair[1],'text.link','focus.ring'].some(key=>!/^#[\da-f]{6}$/i.test(colours[key as ColourRole]??'')))return {paint:token(role),ink:token(pair[1]),link:token('text.link'),focus:token('focus.ring')};
 const resolved=resolveSurfaceColours(policy,pair,colours),paint=policy.toneSteps?resolved.paint.hex:token(role);
 return {paint,ink:resolved.ink.adjusted?resolved.ink.effective.hex:token(pair[1]),link:resolved.link.adjusted?resolved.link.effective.hex:token('text.link'),focus:resolved.focus.adjusted?resolved.focus.effective.hex:token('focus.ring')};
}
export function cursorArtwork(role:CursorRole,appearance:CursorAppearance,colours:Readonly<Record<ColourRole,HexColour>>):CursorArtwork|null{
 const p=validateSurfaces({...defaultSurfacesPolicy,cursorAppearance:{[role]:appearance}});
 const fill=toneHex(colours[appearance.fill],appearance.fillSteps),border=toneHex(colours[appearance.border],appearance.borderSteps);
 // Invalid missing palette data retains the existing native-cursor fallback.
 if(!/^#[\da-f]{6}$/i.test(fill)||!/^#[\da-f]{6}$/i.test(border))return null;
 const resolved=resolveCursorColours(p.cursorAppearance![role]!,colours);
 return renderCursorArtwork(role,p.cursorAppearance![role]!,resolved.fill.hex,resolved.border?.effective.hex??border);
}
/** Inner stroke contrast is meaningful only when there is an opaque filled body. */
export function resolveCursorColours(appearance:CursorAppearance,colours:Readonly<Record<ColourRole,HexColour>>){
 const a=validateSurfaces({...defaultSurfacesPolicy,cursorAppearance:{pointer:appearance}}).cursorAppearance!.pointer!;
 const fill=adjustColourTone(colours[a.fill],a.fillSteps??0);
 return Object.freeze({fill,border:a.style!=='outline'&&a.borderWidth>0?resolveContrastTone(colours[a.border],a.borderSteps??0,[fill.hex],3):null});
}
export function surfacesVariables(raw:unknown=defaultSurfacesPolicy,colours?:Readonly<Record<ColourRole,HexColour>>):Readonly<Record<string,string>>{
 const p=validateSurfaces(raw),role=(r:ColourRole,steps=0)=>steps&&colours?adjustColourTone(colours[r],steps).hex:`var(--ds-colour-${r.replaceAll('.','-')})`,strong=p.divider.strong??defaultStrongDivider;
 const background=p.pageBackground??pageBackgroundDefaults.solid,base=role(background.baseColour??'surface.page',background.baseSteps);
 let image='none',tile='auto';
 if(background.kind!=='solid'){
  const tint=`color-mix(in oklab,${role(background.colour,background.colourSteps)} ${background.strength}%,${base})`;
  if(background.kind==='gradient')image=`linear-gradient(${background.angle}deg,${tint},${base})`;
  else{tile=background.size+'px '+background.size+'px';image=background.pattern==='dots'?`radial-gradient(circle,${tint} 1px,transparent 1.5px)`:background.pattern==='grid'?`linear-gradient(${tint} 1px,transparent 1px),linear-gradient(90deg,${tint} 1px,transparent 1px)`:`linear-gradient(45deg,transparent calc(50% - .5px),${tint} calc(50% - .5px),${tint} calc(50% + .5px),transparent calc(50% + .5px))`;}
 }
 const paint=(line:DividerLine)=>line.colourMode==='surface-shade'?`color-mix(in oklab,var(--ds-surface-paint,var(--ds-shadow-receiver,var(--ds-colour-surface-page))) ${100*(1-dividerShades[line.shade??'soft'])}%,black)`:role(line.colour,line.colourSteps);
 const resize=p.resizeBar??defaultResizeBarPolicy,scroll=p.scrollbars??defaultScrollbars,resizeResolved=colours?resolveResizeColours(resize,colours):undefined;
 const scrollbarVariables=(key:ScrollbarVariant)=>{
  const s=scroll[key]??defaultScrollbars[key],a=s.appearance,resolved=colours?resolveScrollbarColours(s,colours):undefined;
  const thumb=resolved?.thumb.effective.hex??role(s.thumb,s.thumbSteps),track=resolved?.track.hex??role(s.track,s.trackSteps),hover=resolved?.hover.effective.hex??role(a?.hover??s.thumb,a?a.hoverSteps:s.thumbSteps);
  return [[`--ds-scrollbar-${key}-inset-style`,scrollbarLayoutRecipe.insetStyle],[`--ds-scrollbar-${key}-inset-colour`,scrollbarLayoutRecipe.insetColour],[`--ds-scrollbar-${key}-clip`,scrollbarLayoutRecipe.clip],[`--ds-scrollbar-${key}-forced-colours`,scrollbarLayoutRecipe.forcedColours],[`--ds-scrollbar-${key}-forced-width`,scrollbarLayoutRecipe.forcedWidth],[`--ds-scrollbar-${key}-width`,s.width],[`--ds-scrollbar-${key}-gutter`,scrollbarLayoutRecipe.gutter],[`--ds-scrollbar-${key}-thumb`,thumb],[`--ds-scrollbar-${key}-track`,track],[`--ds-scrollbar-${key}-colours`,thumb+' '+track],[`--ds-scrollbar-${key}-webkit-width`,a?'auto':s.width],[`--ds-scrollbar-${key}-webkit-colours`,a?'auto':thumb+' '+track],[`--ds-scrollbar-${key}-thickness`,a?a.thickness+'px':s.width],[`--ds-scrollbar-${key}-radius`,(a?.radius??0)+'px'],[`--ds-scrollbar-${key}-inset`,(a?.inset??0)+'px'],[`--ds-scrollbar-${key}-hover`,hover],[`--ds-scrollbar-${key}-scheme`,resolved?.scheme??'normal']];
 };
 const page=surfaceColourVariables({...(background.baseColour?{colour:background.baseColour}:{}),...(background.baseSteps?{toneSteps:background.baseSteps}:{})},surfaceToneRoles.page,colours);
 const interaction={'--ds-page-paint':base,'--ds-page-ink':page.ink,'--ds-page-link':page.link,'--ds-page-focus':page.focus,'--ds-page-background-image':image,'--ds-page-background-size':tile,'--ds-resize-line-width':resize.thickness+'px','--ds-resize-colour':resizeResolved?.line.effective.hex??role(resize.colour,resize.colourSteps),'--ds-resize-hover-colour':resizeResolved?.hover.effective.hex??role(resize.hoverColour,resize.hoverColourSteps),'--ds-resize-length':(resize.length??48)+'px','--ds-resize-radius':(resize.radius??12)+'px','--ds-resize-track':resize.track?role(resize.track,resize.trackSteps):'transparent',...Object.fromEntries(scrollbarVariants.flatMap(scrollbarVariables))};
 const space=(step:SpaceValue)=>spacingValueCSS(step),spacing=p.divider.spacing??defaultDividerSpacing;
 const cursorValues=Object.fromEntries((Object.keys(defaultCursors) as CursorRole[]).flatMap(key=>{const native=(p.cursors??defaultCursors)[key],a=p.cursorAppearance?.[key],art=a&&colours?cursorArtwork(key,a,colours):null;return [['--ds-cursor-native-'+key,native],['--ds-cursor-'+key,art?`url("${art.url}") ${art.hotspot.join(' ')}, ${native}`:native]];}));
 const menu=p.menu??defaultSurfaceMenuSpacing;
 const modal=p.modal??defaultModalPolicy,modalPair=surfaceToneRoles[modal.tone];
 const modalPaint=surfaceColourVariables(modal,modalPair,colours);
 const modalValues={'--ds-modal-padding':space(modal.padding),'--ds-modal-gap':space(modal.gap),'--ds-modal-gutter':space(modal.gutter),'--ds-modal-width':`var(--ds-layout-container-${modal.width}-max,${modal.width==='reading'?'48rem':'80rem'})`,'--ds-modal-paint':modalPaint.paint,'--ds-modal-ink':modalPaint.ink,'--ds-modal-link':modalPaint.link,'--ds-modal-focus':modalPaint.focus};
 const dividerSpaces={...interaction,...cursorValues,...modalValues,'--ds-resize-gap':space(resize.gap??0),...Object.fromEntries(dividerVariants.flatMap(variant=>(['before','after'] as const).map(side=>[`--ds-divider-${variant}-space-${side}`,space(spacing[variant][side])])))};
 return Object.freeze({...dividerSpaces,'--ds-menu-padding':space(menu.padding),'--ds-menu-gap':space(menu.gap),'--ds-divider-depth':String(p.divider.depth??1),'--ds-surface-radius':p.radius+'rem','--ds-surface-border-width':p.border.width+'px','--ds-surface-border-style':p.border.style,'--ds-surface-border-colour':role(p.border.colour,p.border.colourSteps),'--ds-divider-width':p.divider.width+'px','--ds-divider-style':p.divider.style,'--ds-divider-colour':paint(p.divider),'--ds-divider-strong-width':strong.width+'px','--ds-divider-strong-style':strong.style,'--ds-divider-strong-colour':paint(strong),'--ds-card-padding':space(p.card.padding),'--ds-card-gap':space(p.card.gap)});
}
export const surfacesFieldGuide={
 colourOffsets:'Optional integer−25..25 steps, each0.04 OKLCH lightness. Colour/steps remain semantic relationships; use resolved colour context for emission. Card/panel/modal colour overrides adapt unreadable paired ink; explicit Surface tone remains an instance override.',
 modal:'Optional native Dialog appearance: reading/wide width, content/viewport height, inset/fullscreen mobile; padding/gap0–9 and gutter1–9 spacing steps with viewport caps. Paired tone, existing shadow class, shared border/radius/dividers; backdrop opacity0–80% and optional palette role (omit for neutral black). No open/task state or raw CSS.',
 cursorAppearance:'Optional per-role generated cursor recipes: size24–64px, palette fill/border, borderWidth0–4px, solid/outline/two-tone; native fallbacks and forced/coarse/preference escapes. No supplied assets.',
 resizeBar:'Visible handle recipe plus gap spacing step0–9 on the controlled edge, outside its24px hit strip; callers reserve gap in their layout.',
 radius:'Inner/standard radius, 0–2rem. With nestedRadius enabled, a Surface marked nested adds its padding and border to this radius; buttons/fields remain independent.',
 border:'Decorative shared edge: 0–4px, solid/dashed/dotted and a validated palette role.',
 divider:'Surface/container/menu classes with separate before/after spacing steps. Subtle/strong lines: 1–4px, style, palette role or surface shade; flat/inset/raised depth with strength0–2. Only surface instances support labels.',
 card:'Padding/gap use explicit steps0–9 or a named shared spacing role; numeric overrides retain precedence. Tone pairs palette foreground/background; elevation references existing shadow presets. Optional heightLimits select the shared minimum/maximum foundation and scrollbar selects major/minor. Omission preserves natural content height.'
} as const;
