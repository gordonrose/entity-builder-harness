import type { CSSProperties } from "react";
import { LayoutInputError } from "../../validation.js";
import type { GridItemProps } from "./Grid.types.js";
import {splitLayoutProps,layoutComponentDefaults} from '../../layout-primitives.js';
export function GridItem({ span = layoutComponentDefaults.gridSpan, className, ...props }: GridItemProps) {
  if (typeof span!=='object'&&(!Number.isInteger(span) || span < 1 || span > 24)) throw new LayoutInputError("layout.span");
  const {dom,variables,names}=splitLayoutProps({...props,...(typeof span==='object'?{span}:{})} as Record<string,unknown>);
  return <div {...dom} className={["ds-grid-item",'ds-layout-props', className].filter(Boolean).join(" ")} data-ds-layout={names}
    data-ds-grid-item="" data-span={typeof span==='number'?span:undefined} style={{...variables,"--ds-item-span":typeof span==='number'?span:layoutComponentDefaults.gridSpan} as CSSProperties} />;
}

