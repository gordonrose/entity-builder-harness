import {presentationRecord,presentationChoice,presentationNumber,presentationReject} from './presentation-input';
export const motionDurations=Object.freeze(['instant','short','standard','long'] as const);
export const motionEasings=Object.freeze(['ease','ease-out','linear'] as const);
export const motionDurationRange=Object.freeze({minimum:0,maximum:1000});
export interface MotionPolicy{readonly durations:Readonly<Record<typeof motionDurations[number],number>>}
export interface MotionSelection{readonly enabled:boolean;readonly duration:typeof motionDurations[number];readonly easing:typeof motionEasings[number]}
export const defaultMotionPolicy:MotionPolicy=Object.freeze({durations:Object.freeze({instant:0,short:120,standard:200,long:300})});
export const defaultMotionSelection:MotionSelection=Object.freeze({enabled:true,duration:'standard',easing:'ease-out'});
export function validateMotionPolicy(raw:unknown):MotionPolicy{
 const p=presentationRecord(raw,['durations']),d=presentationRecord(p.durations,motionDurations,[],['durations']);
 const durations=Object.fromEntries(motionDurations.map(key=>[key,presentationNumber(d[key],motionDurationRange.minimum,motionDurationRange.maximum,['durations',key],true)])) as Record<typeof motionDurations[number],number>;
 if(durations.instant!==0)return presentationReject(['durations','instant'],'instant','Instant motion must have zero duration.');
 return Object.freeze({durations:Object.freeze(durations)});
}
export function validateMotionSelection(raw:unknown,path:readonly string[]=[]):MotionSelection{
 const p=presentationRecord(raw,['enabled','duration','easing'],[],path);
 return Object.freeze({enabled:presentationChoice(p.enabled,[true,false],[...path,'enabled']),duration:presentationChoice(p.duration,motionDurations,[...path,'duration']),easing:presentationChoice(p.easing,motionEasings,[...path,'easing'])});
}
export function motionVariables(selection:MotionSelection,policy:MotionPolicy,reduced:boolean){
 const duration=selection.enabled&&!reduced?policy.durations[selection.duration]:defaultMotionPolicy.durations.instant;
 return {'--ds-presentation-transition':['background-color','border-radius','padding-block','padding-inline','box-shadow','inline-size','max-inline-size','left','right','top','bottom'].map(property=>`${property} ${duration}ms ${selection.easing}`).join(',')};
}
