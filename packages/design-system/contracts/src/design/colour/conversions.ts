import {ColourInputError, rgb, linearColourChannel as linear} from './values.js';
export {rgb,relativeLuminance,contrastRatio} from './values.js';
import type {HexColour} from "../01.tokens/colour-roles.js";
export interface Oklch { readonly l: number; readonly c: number; readonly h: number }
const gamma = (v: number) => v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055;
export function toOklch(hex: string): Oklch {
  const [r, g, b] = rgb(hex).map(linear) as [number, number, number];
  const l = Math.cbrt(.4122214708*r + .5363325363*g + .0514459929*b);
  const m = Math.cbrt(.2119034982*r + .6806995451*g + .1073969566*b);
  const s = Math.cbrt(.0883024619*r + .2817188376*g + .6299787005*b);
  const L = .2104542553*l + .793617785*m - .0040720468*s;
  const a = 1.9779984951*l - 2.428592205*m + .4505937099*s;
  const B = .0259040371*l + .7827717662*m - .808675766*s;
  return {l: L, c: Math.hypot(a, B), h: (Math.atan2(B, a)*180/Math.PI + 360)%360};
}
export function linearChannels({l: L, c, h}: Oklch): [number, number, number] {
  const a = c*Math.cos(h*Math.PI/180), b = c*Math.sin(h*Math.PI/180);
  const l = (L + .3963377774*a + .2158037573*b)**3;
  const m = (L - .1055613458*a - .0638541728*b)**3;
  const s = (L - .0894841775*a - 1.291485548*b)**3;
  return [4.0767416621*l - 3.3077115913*m + .2309699292*s,
    -1.2684380046*l + 2.6097574011*m - .3413193965*s,
    -.0041960863*l - .7034186147*m + 1.707614701*s];
}
export function toSrgbHex(value: Oklch): {hex: HexColour; gamutReduced: boolean} {
  if (![value.l, value.c, value.h].every(Number.isFinite) || value.l < 0 || value.l > 1 || value.c < 0 || value.c > .4) throw new ColourInputError();
  const fits = (v: readonly number[]) => v.every(n => n >= -1e-7 && n <= 1 + 1e-7);
  let result = linearChannels(value); const gamutReduced = !fits(result);
  if (gamutReduced) {
    let low = 0, high = value.c;
    for (let i = 0; i < 24; i++) { const c = (low + high)/2; if (fits(linearChannels({...value, c}))) low = c; else high = c; }
    result = linearChannels({...value, c: low});
  }
  return {hex: ("#" + result.map(n => Math.round(Math.max(0, Math.min(1, gamma(n)))*255))
    .map(n => n.toString(16).padStart(2, "0")).join("")).toUpperCase() as HexColour, gamutReduced};
}
