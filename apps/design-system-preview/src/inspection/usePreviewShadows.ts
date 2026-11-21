import {useEffect,useState} from 'react';
import {defaultShadowPolicy,validateShadows,useDesignSettings,type ShadowPolicy} from '@kanbien/design-system';

/** Session draft shared by the two preview pages; product source files are untouched. */
export function usePreviewShadows(product:string,design:string){
  const imported=useDesignSettings();
  const key=`kanbien.preview-shadows/v1:${encodeURIComponent(product)}:${encodeURIComponent(design)}`+(imported?.origin==='preset'?':'+imported.settings.id+':'+imported.revision:'');
  const read=()=>{
    try{const raw=window.sessionStorage.getItem(key);if(raw&&raw.length>2048)throw Error('Invalid shadow settings');return {policy:raw?validateShadows(JSON.parse(raw)):imported?.settings.shadows??defaultShadowPolicy,notice:''};}
    catch{return {policy:imported?.settings.shadows??defaultShadowPolicy,notice:'Shadow settings could not be restored. The design baseline is retained.'};}
  };
  const [snapshot,setSnapshot]=useState(()=>({key,...read()}));
  const current=snapshot.key===key?snapshot:{key,...read()};
  useEffect(()=>{
    const refresh=()=>setSnapshot({key,...read()});
    refresh();window.addEventListener('preview-shadow-policy',refresh);
    return ()=>window.removeEventListener('preview-shadow-policy',refresh);
  },[key]);
  const setPolicy=(raw:ShadowPolicy)=>{
    const policy=validateShadows(raw);
    try{window.sessionStorage.setItem(key,JSON.stringify(policy));setSnapshot({key,policy,notice:''});window.dispatchEvent(new Event('preview-shadow-policy'));return policy;}
    catch{setSnapshot({...current,notice:'Shadow settings could not be saved. The previous save is unchanged; keep your draft.'});return null;}
  };
  return {policy:current.policy,setPolicy,notice:current.notice};
}
