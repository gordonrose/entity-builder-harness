import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {PageContainer,Grid,GridItem,compositions,type Composition,type ContainerWidth,type ContainerPlacement} from "@kanbien/design-system";
import {DesignProvider} from "@kanbien/design-catalogue/rendering";
import type {DesignId} from "@kanbien/design-catalogue/selection";
import type {BrandTypographySelection} from "@kanbien/design-catalogue";

import { TrackOverlay, type GridMeasurements } from "../inspection/TrackOverlay";

interface Props {
  design: DesignId; composition: Composition; width: ContainerWidth;
  placement: ContainerPlacement; available: number; overlay: boolean;
  enlarged: boolean; longContent: boolean; testId?: string;
  renderContent?: () => ReactNode;
  stressContent?: ReactNode;
  typography?: BrandTypographySelection | undefined;
  heightMode?: "auto"|"minimum"|"fixed";
  availableHeight?: number;
}
export function LayoutSpecimen({
  design, typography, composition, width, placement, available, overlay, enlarged, longContent, testId = "primary-specimen", renderContent, stressContent, heightMode="auto", availableHeight=480,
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
      const next = { left: box.left - origin.left + element.scrollLeft, top: box.top - origin.top + element.scrollTop, width: box.width, height: box.height,
        gap: Number.parseFloat(getComputedStyle(grid).columnGap) };
      setMeasurements(previous => previous && Object.keys(next).every(key =>
        Math.abs(previous[key as keyof GridMeasurements] - next[key as keyof GridMeasurements]) < 0.01) ? previous : next);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [design, typography, composition, width, placement, available, enlarged, longContent, heightMode, availableHeight]);
  return <div className="specimen-assembly">
    <div ref={host} className="specimen-frame ds-scrollbar--major" data-testid={testId} data-height-mode={heightMode}
      role={heightMode==="fixed"?"region":undefined} tabIndex={heightMode==="fixed"?0:undefined}
      aria-label={heightMode==="fixed"?(testId==="primary-specimen"?"Scrollable layout specimen":"Scrollable comparison specimen"):undefined}
      style={{ "--preview-width": `${available}px`,...(heightMode!=="auto"?{"--preview-height":`${availableHeight}px`}:{}) } as CSSProperties}>
      <DesignProvider design={design} typography={typography}>
        <PageContainer width={width} placement={placement}>
          <Grid composition={composition}>
            {Array.from({ length: count }, (_, index) => <GridItem key={index}
              className={renderContent ? (enlarged ? "typography-cell enlarged" : "typography-cell") : enlarged ? "specimen-cell enlarged" : "specimen-cell"}>
              {renderContent ? renderContent() : <>
              <span className="cell-number">{String(index + 1).padStart(2, "0")}</span>
              <span>Content region</span>
              {longContent && <span className="long-content">A deliberately long label that should wrap within this region. {"unbroken".repeat(16)}</span>}
              {longContent && stressContent}
              </>}
            </GridItem>)}
          </Grid>
        </PageContainer>
      </DesignProvider>
      {overlay && measurements && <TrackOverlay measurements={measurements} />}
    </div>
    <output className="specimen-measurements" data-testid={`${testId}-measurements`}>
      {measurements ? `${Math.round(measurements.width)}px content · ${measurements.gap.toFixed(1)}px effective gap · 24 tracks${heightMode!=="auto"?` · ${availableHeight}px ${heightMode} height`:""}` : "Measuring layout…"}
    </output>
  </div>;
}

