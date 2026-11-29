import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import type { FontPersonalitySource } from "../01.tokens/schema/font-personality.schema.js";

/** Only validated, confined repository evidence paths reach this build-time reader. */
export function verifyPersonalityEvidence(source: FontPersonalitySource, repositoryRoot: string): void {
  for (const font of source.fonts) {
    const a = font.assessment;
    if (!a || a.state !== "reviewed") continue;
    for (const capture of a.evidence.captures) {
      let bytes: Buffer;
      try { bytes = readFileSync(resolve(repositoryRoot, capture.path)); }
      catch { throw new DesignConfigurationError("personality.evidence", "font-personality"); }
      if (bytes.length < 24 || bytes.length > 2_097_152 ||
        bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" ||
        createHash("sha256").update(bytes).digest("hex") !== capture.sha256)
        throw new DesignConfigurationError("personality.evidence", "font-personality");
    }
    try {
      const report = readFileSync(resolve(repositoryRoot, a.evidence.report), "utf8");
      if (!report.includes("# " + font.id) || !report.includes("Agent review")) throw new Error();
    } catch { throw new DesignConfigurationError("personality.evidence", "font-personality"); }
  }
}
