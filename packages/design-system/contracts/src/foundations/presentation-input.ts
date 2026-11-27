import {validationIssue,type ValidationIssue} from '@kanbien/core/validation';
import {LayoutInputError} from './errors';
import {spacingRoles,spaceMultipliers,type SpaceValue} from './spacing';

/** Safe field feedback for shared presentation contracts; never includes supplied values. */
export class PresentationPolicyError extends LayoutInputError{
 readonly issues:readonly ValidationIssue[];
 constructor(path:readonly string[],reason:string,message:string){super('surfaces.policy');this.issues=Object.freeze([validationIssue({path,code:'design.presentation.'+reason,messageKey:'design.presentation.'+reason,defaultMessage:message})]);}
}
export function presentationReject(path:readonly string[],reason:string,message:string):never{throw new PresentationPolicyError(path,reason,message);}
export function presentationRecord(raw:unknown,required:readonly string[],optional:readonly string[]=[],path:readonly string[]=[]):Record<string,unknown>{
 if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return presentationReject(path,'object','Expected presentation settings as an object.');
 const value=raw as Record<string,unknown>;
 if(Object.keys(value).some(key=>!required.includes(key)&&!optional.includes(key)))return presentationReject(path,'unknown-field','Only declared settings may be changed.');
 for(const key of required)if(!Object.hasOwn(value,key))return presentationReject([...path,key],'required','This setting is required.');
 return value;
}
export function presentationChoice<T extends string|boolean>(raw:unknown,choices:readonly T[],path:readonly string[]):T{
 if(!choices.includes(raw as T))return presentationReject(path,'choice','Choose one of the supported values.');return raw as T;
}
export function presentationNumber(raw:unknown,minimum:number,maximum:number,path:readonly string[],integer=false):number{
 if(typeof raw!=='number'||!Number.isFinite(raw)||raw<minimum||raw>maximum||integer&&!Number.isInteger(raw))return presentationReject(path,'range','Choose a finite value within the declared range.');return raw;
}
export function presentationSpace(raw:unknown,path:readonly string[]):SpaceValue{
 if(typeof raw==='string'&&(spacingRoles as readonly string[]).includes(raw)||typeof raw==='number'&&Number.isInteger(raw)&&raw>=0&&raw<spaceMultipliers.length)return raw as SpaceValue;
 return presentationReject(path,'spacing','Choose a shared spacing role or scale step.');
}
