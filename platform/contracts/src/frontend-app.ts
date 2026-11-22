/** Browser-safe metadata only. A frontend is not a server PlatformApp mount. */
export interface FrontendAppManifest {
 readonly schema:"kanbien.frontend-app/v1";
 readonly kind:"browser";
 readonly appId:string;
 readonly packageName:string;
 readonly displayName:string;
 readonly browserModule:string;
}
export interface ProductFrontend {readonly productId:string;readonly app:FrontendAppManifest;readonly entryModule:string}
export class FrontendCompositionError extends TypeError {constructor(){super("frontend.registration");this.name="FrontendCompositionError";}}
const record=(v:unknown):v is Record<string,unknown>=>typeof v==="object"&&v!==null&&!Array.isArray(v)&&[Object.prototype,null].includes(Object.getPrototypeOf(v));
const id=(v:unknown):v is string=>typeof v==="string"&&v.length<=64&&/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(v);
const keys=(v:Record<string,unknown>,names:readonly string[])=>Object.keys(v).length===names.length&&Object.keys(v).every(k=>names.includes(k));
export function defineFrontendApp<const T extends FrontendAppManifest>(raw:T):T;
export function defineFrontendApp(raw:unknown):FrontendAppManifest;
export function defineFrontendApp(raw:unknown):FrontendAppManifest {
 if(!record(raw)||!keys(raw,["schema","kind","appId","packageName","displayName","browserModule"])||raw.schema!=="kanbien.frontend-app/v1"||raw.kind!=="browser"||!id(raw.appId)||
  typeof raw.packageName!=="string"||!/^@kanbien\/[a-z][a-z0-9-]{0,63}$/.test(raw.packageName)||raw.browserModule!==raw.packageName+"/browser"||
  typeof raw.displayName!=="string"||!raw.displayName||raw.displayName.trim()!==raw.displayName||raw.displayName.length>80||/[<>\x00-\x1f]/.test(raw.displayName))throw new FrontendCompositionError();
 return Object.freeze({...raw}) as unknown as FrontendAppManifest;
}
export function defineProductFrontend(raw:unknown):ProductFrontend {
 if(!record(raw)||!keys(raw,["productId","app","entryModule"])||!id(raw.productId)||typeof raw.entryModule!=="string"||
  ![`@kanbien/product-${raw.productId}`,`@kanbien/product-${raw.productId}-frontend`].includes(raw.entryModule.split("/").slice(0,2).join("/"))||!/^[a-z][a-z0-9-]*$/.test(raw.entryModule.split("/")[2]??"")||raw.entryModule.split("/").length!==3)throw new FrontendCompositionError();
 return Object.freeze({productId:raw.productId,app:defineFrontendApp(raw.app),entryModule:raw.entryModule});
}
export const frontendFieldGuide={
 manifest:"kanbien.frontend-app/v1, kind browser, bounded IDs/label and a public <package>/browser export; no server mount/jobs/config secrets.",
 registration:"Exact productId/app/entryModule; product entry must be @kanbien/product-<productId>/<public-export> or its -frontend package, never another product, a URL or private source path.",
 meaning:"Local browser composition metadata only, not a deployed route, hosting declaration or backend PlatformApp.",
} as const;
