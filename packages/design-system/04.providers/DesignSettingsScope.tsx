import {useMemo,useRef,type ReactNode} from 'react';
import {validateSettingsAppearance,type DesignSettings} from '../settings.js';
import {SettingsContext,SettingsBoundaryContext} from './settingsContext.js';
export {useDesignSettings} from './settingsContext.js';
export function DesignSettingsScope({settings,fonts={},revision=0,origin='preset',children}:{settings:DesignSettings|null;fonts?:Readonly<Record<string,string>>;revision?:number;origin?:'product'|'preset';children:ReactNode}){
  const boundary=useRef({}).current;
  const value=useMemo(()=>settings?{settings:validateSettingsAppearance(settings),fonts,revision,origin}:null,[settings,fonts,revision,origin]);
  return <SettingsBoundaryContext.Provider value={boundary}><SettingsContext.Provider value={value}>{children}</SettingsContext.Provider></SettingsBoundaryContext.Provider>;
}
