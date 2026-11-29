import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {type TypographyRole} from "@kanbien/design-system";
import {brandProfiles,bundledFontFamilies,DesignProvider,type BrandTypographySelection} from "@kanbien/design-catalogue";

import { FontLoadingStatus, type FontRequest } from "./FontLoadingStatus";
import type { PreviewSettings } from "./PreviewControls";

export type RolePairings = Partial<Record<TypographyRole, BrandTypographySelection>>;
export type SwitchRole = (role: TypographyRole, selection: BrandTypographySelection | undefined) => void;
const neutral = brandProfiles.find(profile => profile.id === "voice-2222")!;
type Pairing = typeof neutral.pairings[number];
function familyFor(pairing: Pairing, role: TypographyRole): string | undefined {
  if (role === "code" || role === "eyebrow") return undefined;
  if (role === "banner") return pairing.banner;
  return role === "title" || role.startsWith("heading-") ? pairing.heading : pairing.body;
}
function alternatives(selection: BrandTypographySelection | undefined, role: TypographyRole) {
  const profile = brandProfiles.find(profile => profile.id === selection?.profile) ?? neutral;
  const current = profile.pairings.find(pair => pair.id === selection?.pairing);
  const seen = new Set<string>();
  if (current) {
    const family = familyFor(current, role);
    if (!family) return [];
    seen.add(family);
  } else if (role === "code" || role === "eyebrow") return [];
  const result: (BrandTypographySelection | undefined)[] = [undefined];
  for (const pair of profile.pairings.filter(pair => pair.recommended)) {
    const family = familyFor(pair, role);
    if (!family || seen.has(family)) continue;
    seen.add(family);
    result.push({ profile: profile.id, pairing: pair.id, preset: selection?.preset ?? profile.defaultPreset } as BrandTypographySelection);
  }
  return result;
}
interface Metrics { family: string; size: string; weight: string; style: string }
export function TypographyRolePreview({ role, label, settings, change, children, observationId = role }: {
  role: TypographyRole; label: string; settings: PreviewSettings; change: SwitchRole;
  children: ReactNode; observationId?: string;
}) {
  const sample = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<Metrics>();
  const selected = settings.rolePairings?.[role];
  const choices = alternatives(settings.typography, role);
  const currentIndex = selected ? choices.findIndex(choice => choice?.pairing === selected.pairing) : 0;
  useLayoutEffect(() => {
    const host = sample.current;
    const element = host?.querySelector<HTMLElement>('[data-typography-role="' + role + '"]');
    if (!element) return;
    let active = true;
    function measure() {
      if (!active || !element) return;
      const css = getComputedStyle(element);
      const next = { family: css.fontFamily, size: css.fontSize, weight: css.fontWeight, style: css.fontStyle };
      setMetrics(previous => previous && Object.keys(next).every(key =>
        previous[key as keyof Metrics] === next[key as keyof Metrics]) ? previous : next);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    if ("fonts" in document) void document.fonts.ready.then(measure, () => {});
    return () => { active = false; observer.disconnect(); window.removeEventListener("resize", measure); };
  }, [settings, role]);
  const primary = metrics?.family.split(",")[0]?.trim().replace(/^["']|["']$/g, "") ?? "";
  const font = bundledFontFamilies.find(font => font.family === primary);
  const requests: FontRequest[] = font && metrics ? [{
    family: font.family, label: font.label, weight: Number(metrics.weight),
    style: metrics.style === "italic" ? "italic" : "normal",
  }] : [];
  return <div className="typography-role-example" data-preview-role={role}>
    <div className="typography-example-heading">
      <div><span className="typography-label">{label}</span>
        <span className="typography-font-details" data-testid={observationId + "-font-details"}
          title={metrics?.family}>{metrics ? primary + " · " + metrics.size : "Measuring font…"}</span>
      </div>
      <button type="button" className="typography-switch" aria-label={"Switch " + label.toLowerCase() + " font"}
        disabled={choices.length < 2} title={choices.length < 2 ? "This role has no alternate font in this profile." : "Cycle approved fonts for this style only"}
        onClick={() => { if (choices.length > 1) change(role, choices[(currentIndex + 1) % choices.length]); }}>Switch</button>
    </div>
    <div ref={sample} className="typography-example-content">
      {selected ? <DesignProvider design={settings.design} typography={selected}>{children}</DesignProvider> : children}
    </div>
    {selected && <FontLoadingStatus requests={requests} testId={observationId + "-font-loading-status"} />}
  </div>;
}
