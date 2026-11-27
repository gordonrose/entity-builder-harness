import { useEffect, useState } from "react";
import {brandProfiles,bundledFontFamilies,type BrandTypographySelection} from "@kanbien/design-catalogue";


type Status = "system" | "loading" | "ready" | "failed" | "unsupported";
interface Observation { key: string; status: Status }
export interface FontRequest { family: string; label: string; weight: number; style: "normal" | "italic" }
export function useFontLoadingStatus(requested: readonly FontRequest[]): Status {
  const key = JSON.stringify(requested.filter((request,index)=>requested.findIndex(other=>other.family===request.family&&other.weight===request.weight&&other.style===request.style)===index));
  const [observation, setObservation] = useState<Observation>();
  useEffect(() => {
    let current = true;
    const active = JSON.parse(key) as FontRequest[];
    if (active.length === 0) {
      setObservation({key, status:"system"});
      return () => { current = false; };
    }
    setObservation({key, status:"loading"});
    if (!("fonts" in document) || typeof document.fonts.load !== "function") {
      setObservation({key, status:"unsupported"});
      return () => { current = false; };
    }
    void Promise.all(active.map(async request => {
      const faces = await document.fonts.load(`${request.style} ${request.weight} 16px ${JSON.stringify(request.family)}`, "Typography Aa 0123456789");
      if (faces.length === 0 || !faces.some(face =>
        face.family.replace(/^["']|["']$/g, "") === request.family && face.style === request.style && face.status === "loaded" &&
        (() => {
          const weights = face.weight.split(/\s+/).map(Number);
          return request.weight >= weights[0]! && request.weight <= weights[weights.length - 1]!;
        })()))
        throw new Error("font-face-unavailable");
    })).then(() => { if (current) setObservation({key, status:"ready"}); },
      () => { if (current) setObservation({key, status:"failed"}); });
    return () => { current = false; };
  }, [key]);
  return observation?.key === key ? observation.status : requested.length ? "loading" : "system";
}
export function FontLoadingStatus({ selection, requests: observed, testId = "font-loading-status" }: {
  selection?: BrandTypographySelection | undefined; requests?: readonly FontRequest[]; testId?: string;
}) {
  const profile = brandProfiles.find(profile => profile.id === selection?.profile);
  const pairing = profile?.pairings.find(pairing => pairing.id === selection?.pairing);
  const requests: { family: string; label: string; weight: number; style: "normal" | "italic" }[] = [];
  if (pairing && profile) {
    for (const role of ["banner"] as const) {
      const font=bundledFontFamilies.find(font=>font.id===pairing[role]);
      if(font) requests.push({family:font.family,label:font.label,weight:pairing.bannerWeight,style:"normal"});
    }
    const heading = bundledFontFamilies.find(font => font.id === pairing.heading);
    const body = bundledFontFamilies.find(font => font.id === pairing.body);
    if (heading) requests.push({ family: heading.family, label: heading.label, weight: profile.headingWeight, style: "normal" });
    if (body) {
      requests.push({ family: body.family, label: body.label, weight: 400, style: "normal" });
      if (profile.quoteStyle === "italic") requests.push({ family: body.family, label: body.label, weight: 400, style: "italic" });
    }
  }
  const requested = observed ?? requests;
  const status = useFontLoadingStatus(requested);
  const labels = [...new Set(requested.map(request => request.label))].join(" / ");
  const message = status === "system" ? "System fonts selected — physical availability depends on this device." :
    status === "loading" ? `Loading bundled fonts — ${labels}. System fallbacks remain available.` :
    status === "ready" ? `Fonts ready — ${labels}. Bundled Latin faces loaded.` :
    status === "unsupported" ? "Font loading cannot be inspected in this browser; configured fallbacks remain available." :
    "A bundled font could not load. The specimen uses available fallback faces; reload to retry.";
  return <p className="font-loading-status" role="status" aria-live="polite" aria-atomic="true"
    data-testid={testId} data-font-load-state={status}>{observed ? "This style: " : "Base selection: "}{message}</p>;
}
