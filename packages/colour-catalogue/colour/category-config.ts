/** Existing IDs/order also define the deterministic tie priority. */
export const namedColourCategories = ['red','blue','green','pink','purple','orange','yellow','brown','grey','black','white'] as const;
export type NamedColourCategory = typeof namedColourCategories[number];
export const categoryConfig = {
  version:'perceptual-categories-v1',
  description:'Independent OKLCH membership scores; lightness-dependent neutrality, measured digital hue anchors and dedicated pink/brown/olive rules. Highest rounded score wins; exact ties use existing category order. Project conventions, not source labels or calibrated probabilities.',
  precision:6,
  // L, fully neutral chroma, neutral fade-out chroma. Smoothly interpolate by L.
  neutrality:[[0,.003,.035],[.25,.006,.035],[.6,.008,.04],[.85,.005,.025],[.95,.007,.035],[1,.012,.075]],
  black:[.2,.36], blackTint:[.05,.16], white:[.87,.97],
  chromaticChroma:[.005,.06],chromaticLightness:[.08,.25],relativeChromaFloor:.4,
  // OKLCH h, red, orange, yellow, green, blue, purple.
  // Peaks cross-checked against sRGB red29.23, orange52.98, yellow109.77,
  // green142.5, cyan194.77 and blue264.05. Extra stops define the taxonomy's
  // unavoidable cyan/teal and violet boundaries; they are authored conventions.
  hueKnots:[[15,1,0,0,0,0,0],[29.2339,1,0,0,0,0,0],[52.9847,0,1,0,0,0,0],
    [85,0,.5,.5,0,0,0],[109.7692,0,0,1,0,0,0],[125,0,0,.25,.75,0,0],
    [142.5,0,0,0,1,0,0],[175,0,0,0,.8,.2,0],[194.7689,0,0,0,.35,.65,0],
    [215,0,0,0,0,1,0],[264.05,0,0,0,0,1,0],[290,0,0,0,0,.15,.85],
    [310,0,0,0,0,0,1],[328.3634,0,0,0,0,0,1],[355,.7,0,0,0,0,.3]],
  pinkHue:[295,325,390,405],pinkLightness:[.6,.78],
  magentaHue:[300,320,345,365],magentaLightness:[.5,.7],magentaChroma:[.1,.2],
  brownHue:[20,45,95,115],brownLightness:[.58,.82],brownChroma:[.1,.2],
  beigeLightness:[.65,.78,.88,.96],beigeChroma:[.02,.04,.085,.13],
  oliveHue:[95,110,130,145],oliveLightness:[.7,.85],oliveChroma:[.02,.05,.17,.23],
  competition:{pink:.8,brown:.85,olive:.85},
  ambiguityMargin:.05,
} as const;
function freeze(value:object):void{for(const child of Object.values(value))if(typeof child==='object'&&child!==null)freeze(child);Object.freeze(value);}
freeze(categoryConfig);
