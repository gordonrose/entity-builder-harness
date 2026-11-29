import type {PlatformRequest,PlatformRequestContext,PlatformResponse} from '@kanbien/platform-contracts';
import type {DesignAuthoringDependencies} from '../domain/services/dependencies';
import {discoverCapability} from '../domain/services/discover-capability';
import {loadConfiguration} from '../domain/services/load-configuration';
import {validateConfiguration} from '../domain/services/validate-configuration';
import {saveConfiguration} from '../domain/services/save-configuration';
import {publishDesign} from '../domain/services/publish-design';
import type {AuthoringError} from '../contract/errors';
import {ok,err} from '@kanbien/core/shared';
import {authoringError} from '../contract/errors';
import {loadDesignSystem} from '../domain/services/load-design-system';
import {saveDesignSystem} from '../domain/services/save-design-system';
import {publishDesignSystem} from '../domain/services/publish-design-system';
function response(result:{ok:true;value:unknown}|{ok:false;error:AuthoringError}):PlatformResponse{
 if(result.ok)return {status:200,body:result.value,headers:{'cache-control':'no-store'}};
 const error=result.error;
 return {status:error.reason==='forbidden'?403:error.reason==='conflict'?409:error.reason==='missing'?404:error.reason==='invalid'?422:503,body:{error:{code:error.code,defaultMessage:error.defaultMessage,...(error.issues?{issues:error.issues}:{})}},observability:{errorClass:'design_authoring_rejected',...(error.diagnosticRecord?{diagnosticRecord:error.diagnosticRecord}:{})}};
}
export async function handleDesignSystems(operation:'list'|'load'|'save'|'publish',request:PlatformRequest,context:PlatformRequestContext,deps:DesignAuthoringDependencies):Promise<PlatformResponse>{
 const actor=context.principal?{id:String(context.principal.id)}:undefined;
 if(operation==='list')return response(actor&&deps.designSystems?ok(deps.designSystems.definitions.filter(d=>deps.authorize(actor,{scope:'design-system',designId:d.id},'read')).map(({id,label})=>({id,label}))):err(authoringError('forbidden')));
 return response(await (operation==='load'?loadDesignSystem(request.params.designSystemId,actor,deps):operation==='save'?saveDesignSystem(request.params.designSystemId,request.body,actor,deps):publishDesignSystem(request.params.designSystemId,request.body,actor,deps)));
}
export async function handleDesignAuthoring(operation:'discover'|'load'|'validate'|'save'|'publish',request:PlatformRequest,context:PlatformRequestContext,deps:DesignAuthoringDependencies):Promise<PlatformResponse>{
 const actor=context.principal?{id:String(context.principal.id)}:undefined;
 if(operation==='discover')return actor?{status:200,body:discoverCapability(actor,deps)}:{status:403,body:{error:{code:'DESIGN_AUTHORING_FORBIDDEN',defaultMessage:'Authentication is required.'}}};
 const raw=operation==='load'?{scope:request.params.scope,designId:request.params.designId}:request.body;
 const result=await (operation==='load'?loadConfiguration(raw,actor,deps):operation==='validate'?validateConfiguration(raw,actor,deps):operation==='save'?saveConfiguration(raw,actor,deps):publishDesign(raw,actor,deps));
 return response(result);
}
