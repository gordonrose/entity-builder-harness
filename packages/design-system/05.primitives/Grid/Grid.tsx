import { Children,type CSSProperties } from "react";
import {splitLayoutProps} from '../../layout-primitives.js';
import { compositions, isComposition } from "../../06.patterns/layout/compositions.js";
import { LayoutInputError } from "../../validation.js";
import type { GridProps } from "./Grid.types.js";
export function Grid({ composition, className, children, ...props }: GridProps) {
  if (composition !== undefined) {
    if(props.columns!==undefined)throw new LayoutInputError('layout.primitives');
    if (!isComposition(composition)) throw new LayoutInputError("layout.composition");
    const expected = compositions.find(item => item.id === composition)!.columns;
    if (Children.toArray(children).length !== expected) throw new LayoutInputError("layout.child-count");
  }
  const {dom,variables,names}=splitLayoutProps(props as Record<string,unknown>);
  return <div className="ds-grid-frame">
    <div {...dom} className={["ds-grid",'ds-layout-props', className].filter(Boolean).join(" ")} data-ds-layout={names} style={variables as CSSProperties} data-ds-grid="" data-composition={composition}>{children}</div>
  </div>;
}

