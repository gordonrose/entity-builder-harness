import {createContext,useContext,useMemo,type CSSProperties,type HTMLAttributes} from "react";
import {useSelectedDesign} from "../../04.providers/DesignProvider.js";
import {defineRuntimePageLayout,pageLayoutVariables,pageSectionDefaults,type RuntimePageLayoutDefinition,type PageLayoutPolicy} from "../../page-layout.js";
import {PageContainer} from "../../07.components/PageContainer/PageContainer.js";
import {LayoutInputError} from "../../validation.js";
import {useSettingsPolicy} from '../../04.providers/settingsContext.js';
const PageContext=createContext<{policy:PageLayoutPolicy;composition:"story"|undefined}|undefined>(undefined);
type Attributes=Omit<HTMLAttributes<HTMLElement>,"style">;
export function PageLayoutScope({definition,composition,className,...props}:Attributes&{definition:RuntimePageLayoutDefinition;composition?:"story"|undefined}){
 const selected=useSelectedDesign(),local=useMemo(()=>defineRuntimePageLayout(definition),[definition]);
 const policy=useSettingsPolicy('page',local.policy)??local.policy,checked={...local,policy};
 if((composition!==undefined&&composition!=="story")||Object.hasOwn(props,"style")||!selected||selected.registry.productId!==checked.productId||selected.design!==checked.designId)throw new LayoutInputError("layout.page");
 return <PageContext.Provider value={{policy:checked.policy,composition}}><div {...props} data-ds-page-policy={JSON.stringify(checked.policy)} className={["ds-page-layout",className].filter(Boolean).join(" ")} style={pageLayoutVariables(checked.policy) as CSSProperties} data-page-composition={composition} data-ds-layout-direction={checked.direction} data-ds-layout-variant={checked.variant}/></PageContext.Provider>;
}
export function PageSection({variant=pageSectionDefaults.variant,width=pageSectionDefaults.width,textAlign,className,children,...props}:Attributes&{variant?:"hero"|"intro"|"section"|"closing";width?:"reading"|"wide";textAlign?:"start"|"center"|"end"|"left"|"right"|undefined}){
 const context=useContext(PageContext);if(!context||Object.hasOwn(props,"style")||!["hero","intro","section","closing"].includes(variant)||!["reading","wide"].includes(width)||(textAlign!==undefined&&!["start","center","end","left","right"].includes(textAlign)))throw new LayoutInputError("layout.page");
 return <section {...props} data-page-section={variant} data-page-text-align={textAlign??(variant==="hero"?pageSectionDefaults.heroAlignment:undefined)} className={["ds-page-section",className].filter(Boolean).join(" ")}><PageContainer width={context.composition==="story"?pageSectionDefaults.storyWidth:width} placement={context.policy.placement}><div className="ds-page-section-content" data-page-width={width}>{children}</div></PageContainer></section>;
}
export function PageCard({className,...props}:Attributes){if(!useContext(PageContext)||Object.hasOwn(props,"style"))throw new LayoutInputError("layout.page");return <article {...props} className={["ds-page-card",className].filter(Boolean).join(" ")}/>;}
