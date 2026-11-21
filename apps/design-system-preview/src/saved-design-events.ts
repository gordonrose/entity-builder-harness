import {useEffect,useState} from 'react';
import type {useDesignSettings} from '@kanbien/design-system';
const savedEvent='kanbien-preview-design-saved';
export function previewSaveScope(settings:ReturnType<typeof useDesignSettings>){
 return settings?.origin==='preset'?settings.settings.id+':'+settings.revision:'product';
}
export function notifySavedDesign(){if(typeof window!=='undefined')window.dispatchEvent(new Event(savedEvent));}
export function useSavedDesignRevision(){
 const [revision,setRevision]=useState(0);
 useEffect(()=>{const refresh=()=>setRevision(n=>n+1);window.addEventListener(savedEvent,refresh);return()=>window.removeEventListener(savedEvent,refresh);},[]);
 return revision;
}
