import { LayoutInputError } from "../../validation.js";
import { containerPlacements, containerWidths, type PageContainerProps } from "./PageContainer.types.js";
export function PageContainer({ width = "wide", placement = "center", className, children, ...props }: PageContainerProps) {
  if (!(containerWidths as readonly unknown[]).includes(width)) throw new LayoutInputError("layout.width");
  if (!(containerPlacements as readonly unknown[]).includes(placement)) throw new LayoutInputError("layout.placement");
  return <div {...props} className={["ds-page-shell", className].filter(Boolean).join(" ")} data-width={width} data-placement={placement}>
    <div className="ds-page-content">{children}</div>
  </div>;
}

