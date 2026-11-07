import type { CSSProperties } from "react";
export interface GridMeasurements { left: number; top: number; width: number; height: number; gap: number; }
export function TrackOverlay({ measurements }: { measurements: GridMeasurements }) {
  const style: CSSProperties = {
    left: measurements.left, top: measurements.top,
    width: measurements.width, height: measurements.height, columnGap: measurements.gap,
  };
  return <div className="track-overlay" style={style} aria-hidden="true" data-testid="track-overlay">
    {Array.from({ length: 24 }, (_, i) => <div className="track-overlay-column" key={i}><span>{i + 1}</span></div>)}
  </div>;
}

