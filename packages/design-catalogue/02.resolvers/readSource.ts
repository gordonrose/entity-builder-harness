import { readFileSync } from "node:fs";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";

export function readSource(file: string, location: string): unknown {
  let text: string;
  try { text = readFileSync(file, "utf8"); }
  catch { throw new DesignConfigurationError("source.read-failed", location); }
  return parseSource(text, location);
}
export function parseSource(text: string, location: string): unknown {
  try { return JSON.parse(text) as unknown; }
  catch { throw new DesignConfigurationError("source.parse-failed", location); }
}
