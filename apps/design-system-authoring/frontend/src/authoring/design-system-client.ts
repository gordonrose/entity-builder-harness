import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
import type {DesignSettings} from '@kanbien/design-system-contracts/design-system';
export interface SavedSystem{designSystemId:string;revision:number;settings:DesignSettings|null}
export async function systemRequest(path:string,method='GET',body?:unknown){
 const response=await fetch('/authoring/design-systems'+path,{method,cache:'no-store',headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const value=await response.json();
 if(!response.ok)throw new SystemRequestError(response.status===409?'The design system changed elsewhere. Your changes are retained; reload the saved system before merging them.':response.status===422?'Some design settings are not allowed. Your changes are retained.':response.status===403?'You cannot update this design system. Your changes are retained.':'The operation did not complete. Your changes are retained; check saved state before trying again.');
 return value;
}
export class SystemRequestError extends Error{}
export function savedSystem(raw:unknown,id:string):SavedSystem{
 const v=raw as SavedSystem;if(!v||v.designSystemId!==id||!Number.isSafeInteger(v.revision)||v.revision<0)throw new Error('design-system.response');
 return {...v,settings:v.settings===null?null:validateDesignSettings(v.settings)};
}
