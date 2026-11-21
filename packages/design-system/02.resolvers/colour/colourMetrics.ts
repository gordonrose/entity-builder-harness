import {ColourInputError, hexColour} from "../../01.tokens/schema/colour.schema.js";
import {linearChannels, relativeLuminance, rgb, toOklch} from "./convertColour.js";

export interface ColourMetrics {
  readonly srgb: {readonly r: number; readonly g: number; readonly b: number};
  readonly oklch: {readonly l: number; readonly c: number; readonly h: number | null};
  readonly hwb: {readonly h: number | null; readonly w: number; readonly b: number};
  readonly hsl: {readonly h: number | null; readonly s: number; readonly l: number};
  readonly relativeChroma: number;
  readonly maxChroma: number;
  readonly luminance: number;
}

// Numerical constants, not perceptual classification thresholds. The largest
// sRGB OKLCH chroma is below .5; bisection error is <= .5 / 2**32.
export const colourMetricPrecision = Object.freeze({achromaticChroma: 1e-7, gamutTolerance: 1e-7, chromaUpperBound: .5, iterations: 32});
/** Existing direction-selection neutrality boundary, not a universal perception law. */
export const meaningfulColourChroma = .015;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** Constant-L/h intersection with the sRGB cube; no HEX quantisation/clipping. */
export function maximumSrgbChroma(l: number, h: number): number {
  if (!Number.isFinite(l) || l < 0 || l > 1 || !Number.isFinite(h)) throw new ColourInputError();
  if (l === 0 || l === 1) return 0;
  let low = 0, high: number = colourMetricPrecision.chromaUpperBound;
  for (let i = 0; i < colourMetricPrecision.iterations; i++) {
    const c = (low + high) / 2;
    const fits = linearChannels({l, c, h}).every(v => v >= -colourMetricPrecision.gamutTolerance && v <= 1 + colourMetricPrecision.gamutTolerance);
    if (fits) low = c; else high = c;
  }
  return low;
}

/** Six-digit sRGB only, following the existing public HEX contract. Full precision. */
export function convertColourMetrics(raw: string): ColourMetrics {
  const hex = hexColour(raw);
  const [r, g, b] = rgb(hex), min = Math.min(r, g, b), max = Math.max(r, g, b), delta = max - min;
  const l = (min + max) / 2;
  let h: number | null = null;
  if (delta > 0) {
    const sector = max === r ? (g - b) / delta : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
    h = ((sector * 60) % 360 + 360) % 360;
  }
  const original = toOklch(hex);
  // Equal channels are mathematically achromatic; suppress matrix round-off.
  const achromatic = delta === 0 || original.c <= colourMetricPrecision.achromaticChroma;
  const oklch = Object.freeze({l: clamp(original.l), c: achromatic ? 0 : original.c, h: achromatic ? null : original.h});
  const maxChroma = oklch.h === null ? 0 : maximumSrgbChroma(oklch.l, oklch.h);
  return Object.freeze({srgb: Object.freeze({r, g, b}), oklch,
    hwb: Object.freeze({h, w: min * 100, b: (1 - max) * 100}),
    hsl: Object.freeze({h, s: delta === 0 ? 0 : clamp(delta / (1 - Math.abs(2 * l - 1))), l}),
    maxChroma, relativeChroma: maxChroma === 0 ? 0 : clamp(oklch.c / maxChroma), luminance: relativeLuminance(hex)});
}
