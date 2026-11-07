import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {PageContainer,Grid,GridItem,compositions,type Composition,type ContainerWidth,type ContainerPlacement} from "@kanbien/design-system";
import {DesignProvider,type DesignId,type BrandTypographySelection} from "@kanbien/design-catalogue";

import { TrackOverlay, type GridMeasurements } from "../inspection/TrackOverlay";

interface Props {
  design: DesignId; composition: Composition; width: ContainerWidth;
  placement: ContainerPlacement; available: number; overlay: boolean;
  enlarged: boolean; longContent: boolean; testId?: string;
  renderContent?: () => ReactNode;
  typography?: BrandTypographySelection | undefined;
}
export function LayoutSpecimen({
  design, typography, composition, width, placement, available, overlay, enlarged, longContent, testId = "primary-specimen", renderContent,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [measurements, setMeasurements] = useState<GridMeasurements | null>(null);
  const count = compositions.find(item => item.id === composition)!.columns;
  useLayoutEffect(() => {
    const element = host.current;
    const grid = element?.querySelector<HTMLElement>("[data-ds-grid]");
    if (!element || !grid) return;
    function measure() {
      if (!element || !grid) return;
      const box = grid.getBoundingClientRect();
      const origin = element.getBoundingClientRect();
      const next = { left: box.left - origin.left, top: box.top - origin.top, width: box.width, height: box.height,
        gap: Number.parseFloat(getComputedStyle(grid).columnGap) };
      setMeasurements(previous => previous && Object.keys(next).every(key =>
        Math.abs(previous[key as keyof GridMeasurements] - next[key as keyof GridMeasurements]) < 0.01) ? previous : next);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [design, typography, composition, width, placement, available, enlarged, longContent]);
  return <div className="specimen-assembly">
    <div ref={host} className="specimen-frame" data-testid={testId}
      style={{ "--preview-width": `${available}px` } as CSSProperties}>
      <DesignProvider design={design} typography={typography}>
        <PageContainer width={width} placement={placement}>
          <Grid composition={composition} aria-label="Layout specimen">
            {Array.from({ length: count }, (_, index) => <GridItem key={index}
              className={renderContent ? (enlarged ? "typography-cell enlarged" : "typography-cell") : enlarged ? "specimen-cell enlarged" : "specimen-cell"}>
              {renderContent ? renderContent() : <>
              <span className="cell-number">{String(index + 1).padStart(2, "0")}</span>
              <span>Content region</span>
              {longContent && <span className="long-content">A deliberately long label that should wrap within this region. {"unbroken".repeat(16)}</span>}
              </>}
            </GridItem>)}
          </Grid>
        </PageContainer>
      </DesignProvider>
      {overlay && measurements && <TrackOverlay measurements={measurements} />}
    </div>
    <output className="specimen-measurements" data-testid={`${testId}-measurements`}>
      {measurements ? `${Math.round(measurements.width)}px content · ${measurements.gap.toFixed(1)}px effective gap · 24 tracks` : "Measuring layout…"}
    </output>
  </div>;
}

