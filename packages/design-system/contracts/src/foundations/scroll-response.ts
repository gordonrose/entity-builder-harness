import {presentationRecord,presentationChoice,presentationSpace,presentationNumber} from './presentation-input';
import type {SpaceValue} from './spacing';
export const scrollTriggerKinds=Object.freeze(['distance','initial-bar-passed','viewport-edge'] as const);
export type ScrollTrigger={readonly kind:'distance';readonly distance:SpaceValue}|{readonly kind:'initial-bar-passed'|'viewport-edge'};
export const defaultScrollTrigger=Object.freeze({kind:'distance',distance:'surfaceInset'} as const);
export interface ScrollResponsePolicy{readonly enabled:boolean;readonly trigger:ScrollTrigger}
export function validateScrollResponse(raw:unknown,path:readonly string[]=[]):ScrollResponsePolicy{
 const p=presentationRecord(raw,['enabled','trigger'],[],path),t=presentationRecord(p.trigger,['kind'],['distance'],[...path,'trigger']),kind=presentationChoice(t.kind,scrollTriggerKinds,[...path,'trigger','kind']);
 presentationRecord(t,kind==='distance'?['kind','distance']:['kind'],[],[...path,'trigger']);
 return Object.freeze({enabled:presentationChoice(p.enabled,[true,false],[...path,'enabled']),trigger:kind==='distance'?Object.freeze({kind,distance:presentationSpace(t.distance,[...path,'trigger','distance'])}):Object.freeze({kind})});
}
export interface ScrollResponseMeasurements{readonly offset:number;readonly edgeOffset:number;readonly distance:number;readonly initialTop:number;readonly initialBottom:number;readonly viewportTop:number;readonly viewportBottom:number}
/** Original content-coordinate edges do not move when the visible bar shrinks. */
export function resolveScrollResponse(p:ScrollResponsePolicy,edge:'top'|'bottom',m:ScrollResponseMeasurements){
 for(const [key,value]of Object.entries(m))presentationNumber(value,-Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER,[key]);
 const edgeThreshold=edge==='top'?m.initialTop-m.viewportTop:m.initialBottom-m.viewportBottom;
 const passedThreshold=edge==='top'?m.initialBottom-m.viewportTop:m.initialTop-m.viewportBottom;
 const threshold=p.trigger.kind==='distance'?m.distance:p.trigger.kind==='viewport-edge'?edgeThreshold:passedThreshold;
 const travel=p.trigger.kind==='distance'?m.offset:m.edgeOffset,atViewportEdge=m.edgeOffset>=Math.max(0,edgeThreshold);
 return Object.freeze({changed:p.enabled&&(p.trigger.kind==='viewport-edge'?atViewportEdge:travel>=Math.max(0,threshold)),atViewportEdge});
}
