import type { CSSProperties } from "react";
import { LayoutInputError } from "../../validation.js";
import type { GridItemProps } from "./Grid.types.js";
export function GridItem({ span = 24, className, ...props }: GridItemProps) {
  if (!Number.isInteger(span) || span < 1 || span > 24) throw new LayoutInputError("layout.span");
  return <div {...props} className={["ds-grid-item", className].filter(Boolean).join(" ")}
    data-ds-grid-item="" data-span={span} style={{ "--ds-item-span": span } as CSSProperties} />;
}

