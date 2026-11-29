import {useEffect,useState,type ReactNode} from 'react';
import {DesignProvider,DesignSettingsScope,SurfacesScope,ShadowScope,ActionsScope,FieldsScope,LayoutPrimitivesScope,defineDesignRegistry} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {loadPublishedDesignSystem} from '@kanbien/platform-designs';
import type {DesignSystemSelection} from '@kanbien/design-system-contracts/design-system';
import type {DesignSettings} from '@kanbien/design-system';
type PublishedResult=Awaited<ReturnType<typeof loadPublishedDesignSystem>>;
export interface PublishedDesignSystemRootProps{selection:DesignSystemSelection;children:ReactNode;onReady?:(settings:DesignSettings)=>void;onError?:(error:Extract<PublishedResult,{ok:false}>['error'])=>void}
export function PublishedDesignSystemRoot({selection,children,onReady,onError}:PublishedDesignSystemRootProps){
 const identity=JSON.stringify(selection),[state,setState]=useState<{identity:string;result:Awaited<ReturnType<typeof loadPublishedDesignSystem>>|null}>({identity,result:null});
 useEffect(()=>{let active=true;const controller=new AbortController();void loadPublishedDesignSystem(selection,async s=>{const r=await fetch('/designs/systems/'+encodeURIComponent(s.designSystemId)+'/'+s.version,{signal:controller.signal,cache:'no-store'});if(r.status===404)return null;if(!r.ok)throw Error('design.read');return r.json();}).then(result=>{if(active)setState({identity,result});});return()=>{active=false;controller.abort();};},[identity]);
 useEffect(()=>{if(state.identity!==identity||!state.result)return;if(state.result.ok)onReady?.(state.result.value.settings);else onError?.(state.result.error);},[identity,state,onReady,onError]);
 if(state.identity!==identity||!state.result)return <p role="status">Loading published design system…</p>;
 if(!state.result.ok)return <p role="alert">{state.result.error.defaultMessage}</p>;
 const settings=state.result.value.settings,registry=defineDesignRegistry({schema:'kanbien.runtime-design-registry/v3',productId:settings.source.productId,defaultDesign:selection.designSystemId,designs:[{id:selection.designSystemId,label:settings.name,regions:settings.regions,shells:settings.shells}]});
 return <DesignSettingsScope settings={settings} revision={selection.version} origin="product"><DesignProvider registry={registry} design={selection.designSystemId} data-published-design-system={selection.designSystemId} data-published-version={selection.version}>
  <ColourScope definition={settings.colours!} settings="local"><LayoutPrimitivesScope {...(settings.layoutPrimitives?{policy:settings.layoutPrimitives}:{})}><SurfacesScope {...(settings.surfaces?{policy:settings.surfaces}:{})}><ShadowScope policy={settings.shadows} settings="local"><ActionsScope policy={settings.actions} settings="local"><FieldsScope {...(settings.fields?{policy:settings.fields}:{})}>{children}</FieldsScope></ActionsScope></ShadowScope></SurfacesScope></LayoutPrimitivesScope></ColourScope>
 </DesignProvider></DesignSettingsScope>;
}
