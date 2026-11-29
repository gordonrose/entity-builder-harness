import {shellPanelWidths,type SpaceValue,type ColourRole} from '../../foundations';
import {defaultPanelWidthLimits,type PanelWidthLimits} from './width-limits';
import {defaultHeightLimits,type HeightLimits} from '../../design/region-sizing';
export const defaultSidePanelPolicy:SidePanelPolicy=Object.freeze({width:'third',widthLimits:defaultPanelWidthLimits,heightLimits:defaultHeightLimits,side:'end',mode:'docked',padding:'surfaceInset',gap:'contentGap',tone:'raised'});
export const surfaceTones=['page','section','raised','primary','secondary','accent'] as const;
export type SurfaceTone=typeof surfaceTones[number];
export const panelHeights=['content','parent','viewport'] as const;
export const mobilePanelModes=['top-push','side-overlay','fullscreen-overlay'] as const;
export const panelSides=Object.freeze(['start','end'] as const);
export const panelModes=Object.freeze(['docked','overlay-nonmodal','overlay'] as const);
export const mobilePanelHeights=Object.freeze(['content','viewport'] as const);
export const mobilePanelWidthPercentRange=Object.freeze({minimum:50,maximum:100});
export interface SidePanelPolicy{readonly showHeader?:boolean;readonly width:typeof shellPanelWidths[number];readonly widthLimits?:PanelWidthLimits;readonly heightLimits?:HeightLimits;readonly side:'start'|'end';readonly mode:'docked'|'overlay-nonmodal'|'overlay';readonly padding:SpaceValue;readonly gap:SpaceValue;readonly tone:SurfaceTone;readonly colour?:ColourRole;readonly toneSteps?:number;/** Stored legacy height only; new editors write heightLimits. */readonly height?:typeof panelHeights[number];readonly mobile?:{readonly mode:typeof mobilePanelModes[number];readonly height?:'content'|'viewport';readonly widthPercent?:number}}
