import raw from "./protocol.v1.json" with {type:"json"};
import {fontAssets,type FontPersonality} from "@kanbien/design-catalogue";


type ReadonlyTree<T> = T extends object ? {readonly [Key in keyof T]:ReadonlyTree<T[Key]>} : T;
function freeze(value: unknown): void {
  if (value && typeof value === "object") {
    Object.freeze(value);
    for (const child of Object.values(value)) freeze(child);
  }
}
freeze(raw);
export const protocol: ReadonlyTree<typeof raw> = raw;
export const protocolSha256 = "ebe5f5d250d3267f86b6b8f2fd32c1b435b1d0ec15fcc4335ba8d4c46a5e5506";
export type Endpoint = keyof NonNullable<FontPersonality["fonts"][number]["assessment"]>["matches"];
export type Channel = keyof typeof protocol.channels;
export type CollectionSet = "calibration" | "reserved";
export type Choice = "a" | "b" | "similar" | "uncertain";
export type Origin = "self-report" | "agent-test";
export type Trial = { index: number; a: string; b: string; copy: 0 | 1; repeatOf: number | null };
export class ComparisonError extends Error {
  constructor(readonly code: "format" | "binding" | "order" | "render" | "selection") {
    super("comparison." + code);
  }
}
export function protocolCompatible(assets: readonly typeof fontAssets[number][] = fontAssets): boolean {
  return protocol.fonts.every(expected => assets.some(font =>
    font.id === expected.id && font.version === expected.version && font.family === expected.family &&
    font.faces.some(face => face.sha256 === expected.sha256 && face.style === "normal" &&
      face.minimumWeight <= 400 && face.maximumWeight >= 400)));
}
export function makeTrials(seed: number, set: CollectionSet): Trial[] {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff || !["calibration", "reserved"].includes(set))
    throw new ComparisonError("selection");
  let state = seed >>> 0;
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let n = state;
    n = Math.imul(n ^ n >>> 15, n | 1);
    n ^= n + Math.imul(n ^ n >>> 7, n | 61);
    return ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
  const shuffle = <T,>(values: T[]) => {
    for (let i = values.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [values[i], values[j]] = [values[j]!, values[i]!];
    }
    return values;
  };
  const ids = shuffle(protocol.fonts.filter(font => font.set === set).map(font => font.id));
  const trials: Trial[] = [];
  // Cyclic orientation balances A/B exposure (difference <= 1 per family).
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const forward = (j - i) <= Math.floor((ids.length - 1) / 2);
    trials.push({index:0, a:ids[forward ? i : j]!, b:ids[forward ? j : i]!, copy:random() < .5 ? 0 : 1, repeatOf:null});
  }
  shuffle(trials);
  trials.forEach((trial, index) => { trial.index = index; });
  const repeats = shuffle([...trials]).slice(0, 2);
  for (const original of repeats) trials.push({
    index:trials.length, a:original.b, b:original.a, copy:original.copy, repeatOf:original.index,
  });
  return trials;
}
