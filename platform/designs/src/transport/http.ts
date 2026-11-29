import {definePlatformApp,platformAppId,platformRouteName,platformCapabilityName,platformObservabilityProfileName} from '@kanbien/platform-contracts';
import type {PublishedDesignSource} from '../contract/published-source';
import {loadPublishedDesign} from '../domain/load-published-design';
import {loadPublishedDesignSystem} from '../domain/load-published-design-system';
import {platformDesignDiagnosticCatalog} from '../contract/errors';
import type {Permission} from '@kanbien/core/authz';
export const publishedDesignReadPermission='published-designs.design:read' as Permission;
export function createPublishedDesignApp(source:PublishedDesignSource){
 const id=platformAppId('published-designs'),name=platformRouteName('published-designs.read');if(!id.ok||!name.ok)throw new TypeError('design.registration');
 return definePlatformApp({id:id.value,name:'Published designs',mount(registry){
  const catalog=registry.registerDiagnosticCatalog(platformDesignDiagnosticCatalog);if(!catalog.ok)throw catalog.error;
  const permission=registry.registerPermission({permission:publishedDesignReadPermission,description:'Read published design settings.'});if(!permission.ok)throw permission.error;
  const profile=platformObservabilityProfileName('published-designs.read'),capability=platformCapabilityName('published-designs.design');if(!profile.ok||!capability.ok)throw new TypeError('design.registration');
  const registered=registry.registerObservabilityProfile({name:profile.value,capability:capability.value,action:'read',signals:['operational_log'],logFieldNames:['capability','action','outcome','error_class'],errorClasses:['published_design_rejected']});if(!registered.ok)throw registered.error;
  const registration=registry.registerRoute({name:name.value,method:'GET',path:'/designs/published/:scope/:designId/:version',auth:{kind:'authenticated',permissions:[publishedDesignReadPermission]},observability:{kind:'profile',profile:profile.value},handler:{async handle(request){
   const result=await loadPublishedDesign({scope:request.params.scope!,designId:request.params.designId!,version:Number(request.params.version)},source);
   return result.ok?{status:200,body:result.value.design,headers:{'cache-control':'no-store'}}:{status:result.error.code==='PUBLISHED_DESIGN_MISSING'?404:422,body:{error:{code:result.error.code,defaultMessage:result.error.defaultMessage}},headers:{'cache-control':'no-store'},observability:{errorClass:'published_design_rejected',...(result.error.diagnosticRecord?{diagnosticRecord:result.error.diagnosticRecord}:{})}};
  }}});if(!registration.ok)throw registration.error;
  if(source.readSystem){const route=platformRouteName('published-designs.read-system');if(!route.ok)throw route.error;const read=source.readSystem;
   const registered=registry.registerRoute({name:route.value,method:'GET',path:'/designs/systems/:designSystemId/:version',auth:{kind:'authenticated',permissions:[publishedDesignReadPermission]},observability:{kind:'profile',profile:profile.value},handler:{async handle(request){
    const result=await loadPublishedDesignSystem({designSystemId:request.params.designSystemId!,version:Number(request.params.version)},read);
    return result.ok?{status:200,body:result.value,headers:{'cache-control':'no-store'}}:{status:result.error.code==='PUBLISHED_DESIGN_MISSING'?404:422,body:{error:{code:result.error.code,defaultMessage:result.error.defaultMessage}},observability:{errorClass:'published_design_rejected',...(result.error.diagnosticRecord?{diagnosticRecord:result.error.diagnosticRecord}:{})}};
   }}});if(!registered.ok)throw registered.error;
  }
 }});
}
