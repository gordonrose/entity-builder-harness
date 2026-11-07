import {createContext,useContext,useMemo,type HTMLAttributes,type ReactNode} from "react";
import {defineDesignRegistry,type DesignRegistry} from "../registry.js";
import {LayoutInputError} from "../validation.js";
const RegistryContext=createContext<DesignRegistry|undefined>(undefined);
export function useDesignRegistry(){return useContext(RegistryContext);}
export function DesignRegistryProvider({registry,children}:{registry:DesignRegistry;children:ReactNode}) {
  const checked=useMemo(()=>defineDesignRegistry(registry),[registry]);
  return <RegistryContext.Provider value={checked}>{children}</RegistryContext.Provider>;
}
export type DesignProviderProps=Omit<HTMLAttributes<HTMLDivElement>,"style">&{readonly registry?:DesignRegistry;readonly design?:string};
/** Set precompiled product/design scope; components never select fonts or resolve tokens. */
export function DesignProvider({registry,design,className,...props}:DesignProviderProps) {
  if(Object.hasOwn(props,"style"))throw new LayoutInputError("design.registry");
  const inherited=useContext(RegistryContext),selected=registry??inherited;
  const checked=useMemo(()=>selected?defineDesignRegistry(selected):undefined,[selected]);
  if(!checked)throw new LayoutInputError("design.registry");
  const id=design??checked.defaultDesign;
  if(!checked.designs.some(option=>option.id===id))throw new LayoutInputError("design.unsupported");
  return <RegistryContext.Provider value={checked}><div {...props}
    className={["ds-design",className].filter(Boolean).join(" ")}
    data-ds-product={checked.productId} data-ds-design={id} data-ds-brand-identity={undefined}/></RegistryContext.Provider>;
}
