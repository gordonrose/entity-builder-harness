export type ConfigurationCode =
  | "source.read-failed" | "source.parse-failed" | "tokens.shape" | "tokens.key"
  | "tokens.entry" | "tokens.dimension" | "tokens.reference" | "tokens.cycle"
  | "tokens.depth" | "registry.shape" | "registry.id" | "registry.duplicate"
  | "registry.default" | "registry.subset" | "registry.source" | "layout.missing"
  | "layout.bounds" | "layout.units" | "layout.maxima" | "output.stale"
  | "output.write-failed" | "command.arguments" | "typography.type" | "typography.value"
  | "typography.missing" | "typography.bounds" | "fonts.schema" | "fonts.id"
  | "fonts.duplicate" | "fonts.stack" | "fonts.family" | "fonts.generic" | "fonts.reference"
  | "catalogue.shape" | "catalogue.reference" | "catalogue.capability" | "brand.shape"
  | "brand.coverage" | "brand.reference" | "brand.constraint" | "brand.preset"
  | "catalogue.source" | "fonts.dependency" | "fonts.asset" | "fonts.integrity" | "fonts.license"
  | "calibration.shape" | "calibration.reference" | "calibration.capability"
  | "personality.shape" | "personality.coverage" | "personality.reference" | "personality.capability" | "personality.stale" | "personality.evidence"
  | "font-geometry.metric" | "colour.reference"
  | "art-direction.shape" | "art-direction.coverage" | "art-direction.reference" | "region.invalid" | "shell.invalid" | "layout.profile";

export class DesignConfigurationError extends Error {
  constructor(readonly code: ConfigurationCode, readonly location: string) {
    super(`${code} at ${location}`);
    this.name = "DesignConfigurationError";
  }
}

export interface DimensionToken {
  readonly $type: "dimension";
  readonly $value: string;
}
export type TokenMap = Readonly<Record<string, DimensionToken>>;
const unsafeKeys = new Set(["__proto__", "prototype", "constructor"]);

export function objectRecord(value: unknown, location: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new DesignConfigurationError("tokens.shape", location);
  }
  if (![Object.prototype, null].includes(Object.getPrototypeOf(value) as object | null)) {
    throw new DesignConfigurationError("tokens.shape", location);
  }
  for (const key of Object.keys(value)) {
    if (unsafeKeys.has(key)) throw new DesignConfigurationError("tokens.key", location);
  }
  return value as Record<string, unknown>;
}

export function exactKeys(value: Record<string, unknown>, allowed: readonly string[], location: string): void {
  if (Object.keys(value).some(key => !allowed.includes(key))) {
    throw new DesignConfigurationError("tokens.key", location);
  }
}

export function dimension(value: string, location: string): { amount: number; unit: "px" | "rem" } {
  const match = /^(0|[1-9]\d*)(\.\d+)?(px|rem)$/.exec(value);
  if (!match) throw new DesignConfigurationError("tokens.dimension", location);
  const unit = match[3] as "px" | "rem";
  const amount = Number(match[1] + (match[2] ?? ""));
  if (!Number.isFinite(amount) || amount > (unit === "px" ? 4096 : 256)) {
    throw new DesignConfigurationError("tokens.dimension", location);
  }
  return { amount, unit };
}

export function tokenMap(value: unknown, location: string, allowed?: readonly string[]): TokenMap {
  const record = objectRecord(value, location);
  const result: Record<string, DimensionToken> = Object.create(null) as Record<string, DimensionToken>;
  for (const [key, raw] of Object.entries(record)) {
    if (!/^[a-z][a-z0-9-]*(\.[a-z][a-z0-9-]*)+$/.test(key) || (allowed && !allowed.includes(key))) {
      throw new DesignConfigurationError("tokens.key", location);
    }
    const item = objectRecord(raw, `${location}.entry`);
    exactKeys(item, ["$type", "$value"], location);
    if (item.$type !== "dimension" || typeof item.$value !== "string" || item.$value.length === 0) {
      throw new DesignConfigurationError("tokens.entry", key);
    }
    if (!/^\{[a-z][a-z0-9-]*(\.[a-z][a-z0-9-]*)+\}$/.test(item.$value)) dimension(item.$value, key);
    result[key] = { $type: "dimension", $value: item.$value };
  }
  return result;
}

export const tokenFieldGuide = {
  $type: "Required literal dimension; arbitrary CSS types are not supported.",
  $value: "A bounded nonnegative px/rem length or one complete {named.token} alias.",
} as const;
