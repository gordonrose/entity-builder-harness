import {containerWidths,containerPlacements,compositions,isComposition,type Composition,type ContainerWidth,type ContainerPlacement} from "@kanbien/design-system";
import {designOptions,isDesignId,type DesignId} from "@kanbien/design-catalogue/selection";
import type {BrandTypographySelection} from "@kanbien/design-catalogue";
import type {ReactNode} from "react";

import type { RolePairings } from "./TypographyRolePreview";

export interface PreviewSettings {
  design: DesignId; composition: Composition; width: ContainerWidth;
  placement: ContainerPlacement; available: number; overlay: boolean;
  enlarged: boolean; longContent: boolean; compare: boolean; direction: "ltr" | "rtl";
  typography?: BrandTypographySelection | undefined;
  rolePairings?: RolePairings;
}
export function PreviewControls({ settings, change, children, showDesignSelection=true }: {
  settings: PreviewSettings; change: (patch: Partial<PreviewSettings>) => void; children?:ReactNode;showDesignSelection?:boolean;
}) {
  return <form className="preview-controls" onSubmit={event => event.preventDefault()} aria-label="Layout controls">
    {showDesignSelection&&<label><span id="design-label">Design system</span><select aria-labelledby="design-label" value={settings.design} onChange={event => {
      if (isDesignId(event.target.value)) change({ design: event.target.value });
    }}>{designOptions.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}</select></label>}
    <label><span id="width-label">Page width</span><select aria-labelledby="width-label" value={settings.width} onChange={event => {
      const value = containerWidths.find(width => width === event.target.value);
      if (value) change({ width: value });
    }}>{containerWidths.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
    <label><span id="composition-label">Composition</span><select aria-labelledby="composition-label" value={settings.composition} onChange={event => {
      if (isComposition(event.target.value)) change({ composition: event.target.value });
    }}>{compositions.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}</select></label>
    <label><span id="placement-label">Container placement</span><select aria-labelledby="placement-label" value={settings.placement} onChange={event => {
      const value = containerPlacements.find(placement => placement === event.target.value);
      if (value) change({ placement: value });
    }}>{containerPlacements.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
    <label><span id="direction-label">Direction</span><select aria-labelledby="direction-label" value={settings.direction} onChange={event => {
      if (event.target.value === "ltr" || event.target.value === "rtl") change({ direction: event.target.value });
    }}><option value="ltr">Left to right</option><option value="rtl">Right to left</option></select></label>
    <label className="width-control">Specimen maximum width <output>{settings.available}px</output>
      <input aria-label="Specimen maximum width" type="range" min="240" max="1920" step="1" value={settings.available} onChange={event => {
        const value = Number(event.target.value);
        if (Number.isInteger(value) && value >= 240 && value <= 1920) change({ available: value });
      }} />
    </label>
    {children}
    <div className="toggle-controls">
      {([
        ["overlay", "Show 24-track overlay"], ["compare", "Compare designs"],
        ["longContent", "Long-content stress"], ["enlarged", "Enlarge specimen text"],
      ] as const).map(([key, label]) => <label key={key}><input type="checkbox" checked={settings[key]} onChange={event => change({ [key]: event.target.checked })} />{label}</label>)}
    </div>
  </form>;
}

