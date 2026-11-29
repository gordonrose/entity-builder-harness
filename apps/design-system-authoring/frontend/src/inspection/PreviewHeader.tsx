import { useId, useState, type ReactNode } from "react";
import { PreviewNavigation } from "./PreviewNavigation";

export function PreviewHeader({ children }: { children: ReactNode }) {
  const [minimized, setMinimized] = useState(false);
  const controlsId = useId();
  return <header className="preview-sticky-header" aria-label="Typography preview controls">
    <div className="preview-toolbar">
      <div><h1>Kanbien / Typography</h1><span>80 families · 625 voices · local experiments only</span></div>
      <button type="button" aria-expanded={!minimized} aria-controls={controlsId}
        onClick={() => setMinimized(value => !value)}>{minimized ? "Expand controls" : "Minimize controls"}</button>
    </div>
    <div id={controlsId} className="preview-header-controls" hidden={minimized}>{children}</div>
    <PreviewNavigation />
  </header>;
}
