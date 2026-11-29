import {type CSSProperties} from "react";
import {useSelectedDesign} from "../../04.providers/DesignProvider.js";
import {regionSizingVariables,regionId} from "../../region-sizing.js";
import {LayoutInputError} from "../../validation.js";
import type {LayoutRegionProps} from "./LayoutRegion.types.js";
export function LayoutRegion({region,as:Tag="div",className,...props}:LayoutRegionProps){
 const selected=useSelectedDesign(),regions=selected?.registry.designs.find(d=>d.id===selected.design)?.regions;
 const policy=regions&&Object.hasOwn(regions,region)?regions[region]:undefined;
 if(!regionId(region)||!policy||Object.hasOwn(props,"style")||!["div","section","header","aside"].includes(Tag)||(props.tabIndex!==undefined&&![0,-1].includes(props.tabIndex)))throw new LayoutInputError("layout.region");
 const scrolling=["fixed","fill-parent","bounded"].includes(policy.mode);
 if(scrolling&&!(props["aria-label"]?.trim()||props["aria-labelledby"]?.trim()))throw new LayoutInputError("layout.region");
 return <Tag {...props} className={["ds-region",className].filter(Boolean).join(" ")}
  role={scrolling?(props.role??"region"):props.role} tabIndex={props.tabIndex??(scrolling?0:undefined)}
  data-ds-region={region} data-ds-region-mode={policy.mode} style={regionSizingVariables(policy) as CSSProperties}/>;
}
