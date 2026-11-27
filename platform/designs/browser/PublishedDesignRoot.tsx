import {useEffect,useState,type ReactNode} from 'react';
import {DesignProvider,SurfacesScope,defaultSurfacesPolicy} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import type {DesignSelection} from '@kanbien/design-system-contracts';
import {loadPublishedDesign} from '@kanbien/platform-designs';
import type {PublishedDesignFoundation} from './foundation';
export function PublishedDesignRoot({selection,foundation,children}:{readonly selection:DesignSelection;readonly foundation:PublishedDesignFoundation;readonly children:ReactNode}){
 const identity=JSON.stringify(selection);
 const [state,setState]=useState<{identity:string;value:Awaited<ReturnType<typeof loadPublishedDesign>>|null}>({identity,value:null});
 useEffect(()=>{let active=true;const controller=new AbortController();
  void loadPublishedDesign(selection,{async read(s){const response=await fetch('/designs/published/'+encodeURIComponent(s.scope)+'/'+encodeURIComponent(s.designId)+'/'+s.version,{signal:controller.signal,cache:'no-store'});if(response.status===404)return null;if(!response.ok)throw new Error('design.read');return response.json();}}).then(value=>{if(active)setState({identity,value});});
  return()=>{active=false;controller.abort();};
 },[identity]);
 if(state.identity!==identity||state.value===null)return <p role="status">Loading published design…</p>;
 if(!state.value.ok)return <p role="alert">{state.value.error.defaultMessage}</p>;
 return <DesignProvider registry={foundation.registry} design={foundation.design}><ColourScope definition={foundation.colours} settings="local">
  <SurfacesScope policy={{...defaultSurfacesPolicy,panel:state.value.value.panel}} data-published-design={selection.designId} data-published-version={selection.version}>{children}</SurfacesScope>
 </ColourScope></DesignProvider>;
}
