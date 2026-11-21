import {useEffect,useMemo,useRef,useState} from 'react';
import {defaultActionPolicy,useDesignSettings,type ActionPolicy} from '@kanbien/design-system';
import {browserSession} from '../colour-session';
import {actionSessionKey,loadSessionActions,saveSessionActions} from '../action-session';

/** Explicit saves are shared by design, not by ephemeral React specimen IDs. */
export function usePreviewActions(product:string,design:string){
  const imported=useDesignSettings();
  const key=actionSessionKey(product,design,imported?.origin==='preset'?imported.settings.id:'product');
  const identity=key+':'+(imported?.revision??0);
  const restored=useMemo(()=>loadSessionActions(browserSession(),key),[identity]);
  const [saved,setSaved]=useState(()=>({identity,...restored}));
  const current=saved.identity===identity?saved:{identity,...restored};
  const policy=current.value??imported?.settings.actions??defaultActionPolicy;
  const activation=useRef({id:imported?.settings.id,revision:imported?.revision});
  useEffect(()=>{
    const previous=activation.current;
    activation.current={id:imported?.settings.id,revision:imported?.revision};
    // An explicit reset/replacement of this imported preset restores its baseline.
    // Normal navigation/reload and switching between preset IDs retain their saves.
    if(imported?.origin==='preset'&&previous.id===imported.settings.id&&previous.revision!==imported.revision){
      try{const value=saveSessionActions(browserSession(),key,imported.settings.actions);setSaved({identity,value,notice:''});}
      catch{setSaved({...current,notice:'Saved action settings could not be reset to the imported preset. The previous save is unchanged.'});}
    }
  },[identity]);
  const save=(value:ActionPolicy)=>{
    try{
      const next=saveSessionActions(browserSession(),key,value);
      setSaved({identity,value:next,notice:'Action style saved to this design for this tab session.'});
      return next;
    }catch{
      setSaved({...current,notice:'Action settings could not be saved. Your live draft remains; the previous saved version is unchanged.'});
      return null;
    }
  };
  return {policy,save,notice:current.notice,identity};
}
