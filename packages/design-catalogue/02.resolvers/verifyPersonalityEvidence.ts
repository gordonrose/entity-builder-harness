import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import type { FontPersonalitySource } from "../01.tokens/schema/font-personality.schema.js";

/** Checks each written report. Screenshots are recorded by path and hash only; the images are not in the repo. */
export function verifyPersonalityEvidence(source: FontPersonalitySource, repositoryRoot: string): void {
  for (const font of source.fonts) {
    const a = font.assessment;
    if (!a || a.state !== "reviewed") continue;
    try {
      const report = readFileSync(resolve(repositoryRoot, a.evidence.report), "utf8");
      if (!report.includes("# " + font.id) || !report.includes("Agent review")) throw new Error();
    } catch { throw new DesignConfigurationError("personality.evidence", "font-personality"); }
  }
}
