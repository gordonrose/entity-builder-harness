import type {HexColour} from '../01.tokens/colour-roles.js';

// Leaf colour values/math: shared runtime must not import authoring resolvers.
export class ColourInputError extends Error {
  readonly code = 'colour.invalid';
  constructor() { super('Invalid colour configuration.'); this.name = 'ColourInputError'; }
}
export function colourRecord(raw: unknown, keys: readonly string[]): Record<string, unknown> {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw) ||
    ![Object.prototype, null].includes(Object.getPrototypeOf(raw))) throw new ColourInputError();
  const value = raw as Record<string, unknown>;
  if (Object.keys(value).length !== keys.length || !Object.keys(value).every(key => keys.includes(key))) throw new ColourInputError();
  return value;
}
export function hexColour(raw: unknown): HexColour {
  if (typeof raw !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(raw)) throw new ColourInputError();
  return raw.toUpperCase() as HexColour;
}
export const linearColourChannel = (v: number) => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
export function rgb(raw: string): [number, number, number] {
  const hex = hexColour(raw); return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
}
export function relativeLuminance(hex: string): number {
  const [r,g,b] = rgb(hex).map(linearColourChannel) as [number,number,number]; return .2126*r + .7152*g + .0722*b;
}
export function contrastRatio(a: string, b: string): number {
  const x = relativeLuminance(a), y = relativeLuminance(b); return (Math.max(x,y) + .05)/(Math.min(x,y) + .05);
}
