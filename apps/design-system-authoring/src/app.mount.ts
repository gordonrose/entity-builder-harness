import {definePlatformApp,platformAppId,platformRouteName,platformCapabilityName,platformObservabilityProfileName} from '@kanbien/platform-contracts';
import {designAuthoringPermissions} from './app.manifest';
import {designAuthoringDiagnosticCatalog} from '../features/design-authoring/contract/diagnostics';
import {handleDesignAuthoring,handleDesignSystems} from '../features/design-authoring/transport/http';
import type {DesignAuthoringDependencies} from '../features/design-authoring/domain/services/dependencies';
function checked<T>(result:{ok:true;value:T}|{ok:false;error:unknown}):T{if(!result.ok)throw result.error;return result.value;}
export function createDesignAuthoringApp(deps:DesignAuthoringDependencies){return definePlatformApp({id:checked(platformAppId('design-system-authoring')),name:'Design authoring',mount(registry){
 checked(registry.registerDiagnosticCatalog(designAuthoringDiagnosticCatalog));
 for(const [operation,permission]of Object.entries(designAuthoringPermissions))checked(registry.registerPermission({permission,description:'Design authoring '+operation+'.'}));
 for(const [operation,method,path,permission,action]of [
  ['discover','GET','/authoring/capabilities/surface.side-panel',designAuthoringPermissions.read,'list'],
  ['load','GET','/authoring/configurations/:scope/:designId',designAuthoringPermissions.read,'read'],
  ['validate','POST','/authoring/configurations/validate',designAuthoringPermissions.save,'verify'],
  ['save','PUT','/authoring/configurations',designAuthoringPermissions.save,'update'],
  ['publish','POST','/authoring/publications',designAuthoringPermissions.publish,'publish'],
 ] as const){
  const profile=checked(platformObservabilityProfileName('design-system-authoring.'+operation));
  checked(registry.registerObservabilityProfile({name:profile,capability:checked(platformCapabilityName('design-system-authoring.configuration')),action,signals:['operational_log'],logFieldNames:['capability','action','outcome','error_class'],errorClasses:['design_authoring_rejected']}));
  checked(registry.registerRoute({name:checked(platformRouteName('design-system-authoring.'+operation)),method,path,auth:{kind:'authenticated',permissions:[permission]},observability:{kind:'profile',profile},handler:{handle:(request,context)=>handleDesignAuthoring(operation,request,context,deps)}}));
 }
 for(const [operation,method,path,permission,action]of [
  ['list','GET','/authoring/design-systems',designAuthoringPermissions.read,'list'],
  ['load','GET','/authoring/design-systems/:designSystemId',designAuthoringPermissions.read,'read'],
  ['save','PUT','/authoring/design-systems/:designSystemId',designAuthoringPermissions.save,'update'],
  ['publish','POST','/authoring/design-systems/:designSystemId/publications',designAuthoringPermissions.publish,'publish'],
 ] as const){
  const profile=checked(platformObservabilityProfileName('design-system-authoring.systems-'+operation));
  checked(registry.registerObservabilityProfile({name:profile,capability:checked(platformCapabilityName('design-system-authoring.configuration')),action,signals:['operational_log'],logFieldNames:['capability','action','outcome','error_class'],errorClasses:['design_authoring_rejected']}));
  checked(registry.registerRoute({name:checked(platformRouteName('design-system-authoring.systems-'+operation)),method,path,auth:{kind:'authenticated',permissions:[permission]},observability:{kind:'profile',profile},handler:{handle:(request,context)=>handleDesignSystems(operation,request,context,deps)}}));
 }
}});}
