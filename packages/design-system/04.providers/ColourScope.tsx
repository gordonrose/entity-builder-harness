import {useMemo,type HTMLAttributes,type CSSProperties} from "react";
import {useSettingsPolicy} from './settingsContext.js';
import {resolveRuntimeColours} from '../colour/runtime.js';
import {ColourContext} from './colourContext.js';
import {defineRuntimeColour,resolveColours,ColourInputError,type RuntimeColourDefinition,type RuntimeColourwayDefinition,defineRuntimeColourway,resolveColourway,type HexColour,type ColourTheme} from "../colour/index.js";
export type ColourScopeProps=Omit<HTMLAttributes<HTMLDivElement>,"style">&{readonly definition:RuntimeColourDefinition|RuntimeColourwayDefinition;readonly primary?:HexColour;readonly theme?:ColourTheme;readonly settings?:'local'|undefined};
/** Production-safe opt-in: supplied selected policy + validated primary, never arbitrary CSS. */
export function ColourScope({definition,primary,theme,className,settings,...props}:ColourScopeProps) {
 if(Object.hasOwn(props,"style"))throw new ColourInputError();
 const inherited=useSettingsPolicy('colours',definition),effective=(settings==='local'?definition:inherited)??definition;
 const checked=useMemo(()=>effective?.schema==="kanbien.runtime-colourway/v1"?defineRuntimeColourway(effective):defineRuntimeColour(effective),[effective]);
 const result=useMemo(()=>resolveRuntimeColours(checked,theme,primary),[checked,primary,theme]);
 return <ColourContext.Provider value={result.roles}><div {...props} data-ds-colour-definition={JSON.stringify({...checked,selection:{...checked.selection,theme:result.selection.theme,...(checked.schema!=='kanbien.runtime-colourway/v1'&&primary!==undefined?{primary}:{})}})} className={["ds-colour",className].filter(Boolean).join(" ")}
  style={result.variables as CSSProperties} data-ds-colour-recipe={checked.recipe} data-ds-colour-primary={result.resolved.primary}
  data-ds-colour-requested-primary={result.requested.primary} data-ds-colour-theme={result.selection.theme} data-ds-colour-family={checked.schema==="kanbien.runtime-colourway/v1"?checked.colourway.id:result.mapping?.family.id}/></ColourContext.Provider>;
}
