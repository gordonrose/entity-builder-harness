import { Children } from "react";
import { compositions, isComposition } from "../../06.patterns/layout/compositions.js";
import { LayoutInputError } from "../../validation.js";
import type { GridProps } from "./Grid.types.js";
export function Grid({ composition, className, children, ...props }: GridProps) {
  if (composition !== undefined) {
    if (!isComposition(composition)) throw new LayoutInputError("layout.composition");
    const expected = compositions.find(item => item.id === composition)!.columns;
    if (Children.toArray(children).length !== expected) throw new LayoutInputError("layout.child-count");
  }
  return <div className="ds-grid-frame">
    <div {...props} className={["ds-grid", className].filter(Boolean).join(" ")} data-ds-grid="" data-composition={composition}>{children}</div>
  </div>;
}

