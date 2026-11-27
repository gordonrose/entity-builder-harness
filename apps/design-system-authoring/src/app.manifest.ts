import type {Permission} from '@kanbien/core/authz';
export const designAuthoringPermissions={read:'design-system-authoring.design:read' as Permission,save:'design-system-authoring.design:save' as Permission,publish:'design-system-authoring.design:publish' as Permission} as const;
export const designAuthoringAppManifest={appId:'design-system-authoring',packageName:'@kanbien/app-design-system-authoring',displayName:'Design authoring',routeBasePath:'/authoring',permissions:Object.values(designAuthoringPermissions),jobs:[],healthChecks:[],requiredConfig:[]} as const;
