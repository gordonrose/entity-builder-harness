import type { HTMLAttributes } from "react";
export const containerWidths = ["reading", "wide", "full"] as const;
export const containerPlacements = ["center", "start"] as const;
export type ContainerWidth = typeof containerWidths[number];
export type ContainerPlacement = typeof containerPlacements[number];
export interface PageContainerProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  width?: ContainerWidth;
  placement?: ContainerPlacement;
}

