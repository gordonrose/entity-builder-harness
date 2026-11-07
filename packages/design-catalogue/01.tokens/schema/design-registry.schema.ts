import { DesignConfigurationError, exactKeys, objectRecord } from "./tokens.schema.js";

export interface DesignEntry {
  readonly id: string;
  readonly label: string;
  readonly subsets: {
    readonly layout: { readonly version: 1; readonly source: string };
    readonly typography: { readonly version: 4; readonly source: string };
    readonly brand?: { readonly version: 1; readonly source: string };
  };
}
export interface DesignRegistry {
  readonly schema: "kanbien.design-registry/v2";
  readonly defaultDesign: string;
  readonly designs: readonly DesignEntry[];
}

export function validateRegistry(raw: unknown): DesignRegistry {
  const root = objectRecord(raw, "registry");
  exactKeys(root, ["schema", "defaultDesign", "designs"], "registry");
  if (root.schema !== "kanbien.design-registry/v2" || !Array.isArray(root.designs) || root.designs.length === 0) {
    throw new DesignConfigurationError("registry.shape", "registry");
  }
  const seen = new Set<string>();
  const designs = root.designs.map((rawEntry: unknown): DesignEntry => {
    const entry = objectRecord(rawEntry, "registry.entry");
    exactKeys(entry, ["id", "label", "subsets"], "registry.entry");
    if (typeof entry.id !== "string" || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(entry.id) || entry.id.length > 48) {
      throw new DesignConfigurationError("registry.id", "registry.entry");
    }
    if (seen.has(entry.id)) throw new DesignConfigurationError("registry.duplicate", "registry.entry");
    seen.add(entry.id);
    if (typeof entry.label !== "string" || entry.label.trim().length === 0 || entry.label.length > 80) {
      throw new DesignConfigurationError("registry.shape", "registry.label");
    }
    const subsets = objectRecord(entry.subsets, "registry.subsets");
    exactKeys(subsets, ["layout", "typography", "brand"], "registry.subsets");
    const layout = objectRecord(subsets.layout, "registry.layout");
    exactKeys(layout, ["version", "source"], "registry.layout");
    if (layout.version !== 1) throw new DesignConfigurationError("registry.subset", "registry.layout");
    if (layout.source !== `${entry.id}/layout.tokens.json`) {
      throw new DesignConfigurationError("registry.source", "registry.layout");
    }
    const typography = objectRecord(subsets.typography, "registry.typography");
    exactKeys(typography, ["version", "source"], "registry.typography");
    if (typography.version !== 4) throw new DesignConfigurationError("registry.subset", "registry.typography");
    if (typography.source !== `${entry.id}/typography.tokens.json`) throw new DesignConfigurationError("registry.source", "registry.typography");
    let brand: { version: 1; source: string } | undefined;
    if (Object.hasOwn(subsets, "brand")) {
      const selected = objectRecord(subsets.brand, "registry.brand");
      exactKeys(selected, ["version", "source"], "registry.brand");
      if (selected.version !== 1) throw new DesignConfigurationError("registry.subset", "registry.brand");
      if (selected.source !== `${entry.id}/brand.json`) throw new DesignConfigurationError("registry.source", "registry.brand");
      brand = { version: 1, source: selected.source as string };
    }
    return { id: entry.id, label: entry.label, subsets: {
      layout: { version: 1, source: layout.source as string },
      typography: { version: 4, source: typography.source as string },
      ...(brand ? { brand } : {}),
    } };
  });
  if (typeof root.defaultDesign !== "string" || !seen.has(root.defaultDesign)) {
    throw new DesignConfigurationError("registry.default", "registry");
  }
  return { schema: "kanbien.design-registry/v2", defaultDesign: root.defaultDesign, designs };
}
export const registryFieldGuide = {
  schema: "Required version identifier; unknown versions are rejected.",
  defaultDesign: "Required registered ID; never infer a default from array order.",
  designs: "Nonempty unique IDs, bounded display labels and required layout v1 plus typography v4 subsets.",
  source: "Exactly <validated-id>/<subset>.tokens.json beneath the designs directory.",
  brand: "Optional version 1 selection at exactly <validated-id>/brand.json; omission preserves unprofiled typography.",
} as const;

