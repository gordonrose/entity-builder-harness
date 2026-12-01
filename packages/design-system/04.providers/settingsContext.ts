import {createContext,useContext,useRef} from 'react';
import type {DesignSettings} from '../contracts.js';

// Keep consumers independent of validation, registries and archive machinery.
export const SettingsContext=createContext<{settings:DesignSettings;fonts:Readonly<Record<string,string>>;revision:number;origin:'product'|'preset'}|null>(null);
/** Identity exists even for a null settings boundary, so inherited controls cannot leak across it. */
export const SettingsBoundaryContext=createContext<object|undefined>(undefined);
export const useDesignSettings=()=>useContext(SettingsContext);

/** Explicit local policy changes win after the initial imported baseline. */
export function useSettingsPolicy<K extends 'actions'|'shadows'|'page'|'colours'|'fields'>(kind:K,local:DesignSettings[K]):DesignSettings[K]{
 const scope=useDesignSettings(),id=scope?scope.settings.id+':'+scope.revision:undefined;
 const initial=useRef({id,serialized:JSON.stringify(local)});
 if(initial.current.id!==id)initial.current={id,serialized:JSON.stringify(local)};
 return scope&&JSON.stringify(local)===initial.current.serialized?(scope.settings[kind]??local):local;
}
