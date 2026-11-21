/** Project-authored membership model. These curves are not calibrated probabilities. */
export const hueFamilyIds = ['red','redOrange','orange','yellowOrange','yellow','yellowGreen','green','blueGreen','blue','blueViolet','violet','redViolet'] as const;
export const toneIds = ['jewel','neon','earth','pastel'] as const;
export const temperatureIds = ['warm','cool','nearNeutral','neutral'] as const;
export const styleIds = ['muted','vivid','soft','deep','light','dark'] as const;
export type HueFamily = typeof hueFamilyIds[number];
export type Band = readonly [number, number, number, number];
export type Metric = 'l' | 'c' | 'relativeChroma' | 'whiteness';
export interface MembershipRule {
  readonly description: string;
  readonly gates: readonly {readonly metric: Metric; readonly band: Band}[];
  readonly hueWeights?: readonly number[];
  readonly hueLightness?: readonly Band[];
}
export interface ColourClassificationConfig {
  readonly version: string;
  readonly wheel: {readonly description: string; readonly hslAnchors: readonly number[]; readonly chromatic: readonly [number, number]};
  readonly tone: Readonly<Record<typeof toneIds[number], MembershipRule>>;
  readonly style: Readonly<Record<typeof styleIds[number], MembershipRule>>;
  readonly temperature: {readonly description: string; readonly neutral: Band; readonly nearNeutral: Band; readonly chromatic: readonly [number, number]; readonly warmWeights: readonly number[]};
  readonly precision: {readonly decimals: number; readonly hueDecimals: number};
}

export const colourClassificationConfig: ColourClassificationConfig = {
  version: '1.0.0',
  wheel: {
    description: 'Traditional RYB family order with project-authored HSL anchors. Red=0, yellow=60, blue=240 HSL correspond to wheel positions 0,120,240. Smoothstep interpolation between anchors, including wraparound; no pigment-mixing or universal RYB equivalence claim.',
    hslAnchors: [0,15,30,45,60,90,120,180,240,260,280,320],
    chromatic: [.003,.03],
  },
  tone: {
    jewel: {description: 'Rich mid/deep chromatic reds, greens, blues and violets; warm ochres/oranges receive lower membership.',
      gates: [{metric:'l',band:[.2,.4,.62,.8]},{metric:'c',band:[.04,.1,.5,.5]},{metric:'relativeChroma',band:[.35,.7,1,1]}],
      hueWeights: [1,.6,.15,.15,.25,.5,1,.9,1,1,1,1]},
    neon: {description: 'Bright digital vividness from high absolute and gamut-relative chroma; not physical fluorescence.',
      gates: [{metric:'l',band:[.48,.72,1,1]},{metric:'c',band:[.1,.2,.5,.5]},{metric:'relativeChroma',band:[.75,.95,1,1]}]},
    earth: {description: 'Muted chromatic soil/clay/ochre/vegetation, with darker green than yellow lightness support; neutral grey alone is not earth.',
      gates: [{metric:'c',band:[.012,.035,.11,.18]}],
      hueWeights: [.5,1,1,1,.9,1,.65,.2,.05,.05,.1,.2],
      hueLightness: [[.2,.35,.6,.8],[.2,.4,.65,.83],[.2,.4,.7,.86],[.25,.45,.75,.9],[.25,.45,.78,.92],[.2,.35,.65,.82],[.15,.3,.6,.8],[.15,.3,.55,.75],[.15,.3,.5,.7],[.15,.3,.5,.7],[.15,.3,.5,.7],[.2,.35,.6,.8]]},
    pastel: {description: 'High lightness with soft but perceptible absolute chroma and HWB white admixture. Near-white neutrals fade out; gamut-edge pale pink can still be pastel, pure cyan cannot.',
      gates: [{metric:'l',band:[.72,.85,.96,.995]},{metric:'c',band:[.01,.035,.12,.18]},{metric:'whiteness',band:[.3,.6,1,1]}]},
  },
  temperature: {description: 'Neutrality is chroma-based. Warm/cool interpolate family weights: orange warm, cyan/blue cool; yellow-green and red-violet transitional. Chroma suppresses unstable near-grey hue.',
    neutral: [0,0,.003,.02], nearNeutral: [.003,.015,.035,.065], chromatic: [.01,.06],
    warmWeights: [1,1,1,1,.9,.55,.15,0,0,0,.15,.75]},
  style: {
    muted: {description:'Low gamut-relative saturation, including neutrals; independent of lightness.',gates:[{metric:'relativeChroma',band:[0,0,.2,.65]}]},
    vivid: {description:'High absolute and gamut-relative chroma independent of the bright-lightness requirement for neon.',gates:[{metric:'c',band:[.04,.14,.5,.5]},{metric:'relativeChroma',band:[.45,.85,1,1]}]},
    soft: {description:'Low absolute chroma at middle-to-high lightness, including white and grey.',gates:[{metric:'l',band:[.4,.7,1,1]},{metric:'c',band:[0,0,.05,.14]}]},
    deep: {description:'Dark-to-middle lightness with chromatic depth; black alone is dark, not deep.',gates:[{metric:'l',band:[.08,.25,.48,.65]},{metric:'c',band:[.015,.06,.5,.5]}]},
    light: {description:'High perceptual lightness irrespective of hue or chroma.',gates:[{metric:'l',band:[.6,.9,1,1]}]},
    dark: {description:'Low perceptual lightness irrespective of hue or chroma.',gates:[{metric:'l',band:[0,0,.25,.55]}]},
  },
  precision: {decimals:6,hueDecimals:4},
};

// Prevent runtime edits from changing the meaning of the exported default version.
function freezeConfiguration(value:object):void {
  for(const child of Object.values(value))if(typeof child==='object'&&child!==null)freezeConfiguration(child);
  Object.freeze(value);
}
freezeConfiguration(colourClassificationConfig);
