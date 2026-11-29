import {defaultDesignScopeOptions} from '@kanbien/design-system-contracts/design/registry';
import {createContext,useContext,useMemo,useRef,type HTMLAttributes,type ReactNode,type CSSProperties} from "react";
import {useDesignSettings} from './DesignSettingsScope.js';
import {settingsVariables} from '../settings.js';
import {layoutPrimitivesVariables} from '../layout-primitives.js';
import {LayoutPrimitivesContext} from './layoutPrimitivesContext.js';
import {defineDesignRegistry,type DesignRegistry} from "../registry.js";
import {LayoutInputError} from "../validation.js";
const RegistryContext=createContext<DesignRegistry|undefined>(undefined);
const SelectionContext=createContext<{registry:DesignRegistry;design:string}|undefined>(undefined);
// One local template edit must not discard unrelated imported templates.
function unchangedEntries<T>(imported:Readonly<Record<string,T>>,local:Readonly<Record<string,T>>,baseline:Readonly<Record<string,T>>){
  return Object.fromEntries(Object.entries(imported).filter(([key])=>JSON.stringify(local[key])===JSON.stringify(baseline[key])));
}
export function useSelectedDesign(){return useContext(SelectionContext);}
export function useDesignRegistry(){return useContext(RegistryContext);}
export function DesignRegistryProvider({registry,children}:{registry:DesignRegistry;children:ReactNode}) {
  const checked=useMemo(()=>defineDesignRegistry(registry),[registry]);
  return <RegistryContext.Provider value={checked}>{children}</RegistryContext.Provider>;
}
export type DesignProviderProps=Omit<HTMLAttributes<HTMLDivElement>,"style">&{readonly registry?:DesignRegistry;readonly design?:string;readonly settingsTypography?:boolean};
/** Set precompiled product/design scope; components never select fonts or resolve tokens. */
export function DesignProvider({registry,design,className,settingsTypography=defaultDesignScopeOptions.settingsTypography,...props}:DesignProviderProps) {
  if(Object.hasOwn(props,"style"))throw new LayoutInputError("design.registry");
  const inherited=useContext(RegistryContext),selected=registry??inherited;
  const checked=useMemo(()=>selected?defineDesignRegistry(selected):undefined,[selected]);
  if(!checked)throw new LayoutInputError("design.registry");
  const id=design??checked.defaultDesign;
  const imported=useDesignSettings();
  const layoutPrimitives=useContext(LayoutPrimitivesContext)??imported?.settings.layoutPrimitives;
  const version=imported?imported.settings.id+':'+imported.revision:'',option=checked.designs.find(d=>d.id===id);
  const maps={regions:option?.regions??{},shells:option?.shells??{}};
  const initial=useRef({version,...maps});if(initial.current.version!==version)initial.current={version,...maps};
  const variables=useMemo(()=>({...imported?Object.fromEntries(Object.entries(settingsVariables(imported.settings,imported.fonts)).filter(([key])=>settingsTypography||!key.startsWith('--ds-typography-'))):{},...(layoutPrimitives?layoutPrimitivesVariables(layoutPrimitives):{})}),[imported,settingsTypography,layoutPrimitives]);
  const effective=useMemo(()=>imported?defineDesignRegistry({schema:'kanbien.runtime-design-registry/v3',productId:checked.productId,defaultDesign:checked.defaultDesign,designs:checked.designs.map(d=>({...d,regions:{...d.regions,...(d.id===id?unchangedEntries(imported.settings.regions,d.regions??{},initial.current.regions):{})},shells:{...d.shells,...(d.id===id?unchangedEntries(imported.settings.shells,d.shells??{},initial.current.shells):{})}}))}):checked,[checked,imported,id]);
  const selection=useMemo(()=>({registry:effective,design:id}),[effective,id]);
  if(!checked.designs.some(option=>option.id===id))throw new LayoutInputError("design.unsupported");
  return <RegistryContext.Provider value={effective}><SelectionContext.Provider value={selection}><div {...props} style={variables as CSSProperties}
    className={["ds-design",className].filter(Boolean).join(" ")}
    data-ds-product={checked.productId} data-ds-design={id} data-ds-regions={JSON.stringify(effective.designs.find(d=>d.id===id)?.regions??{})} data-ds-shells={JSON.stringify(effective.designs.find(d=>d.id===id)?.shells??{})} data-ds-brand-identity={undefined}/></SelectionContext.Provider></RegistryContext.Provider>;
}
