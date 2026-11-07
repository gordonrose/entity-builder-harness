import { DesignConfigurationError, tokenMap, type TokenMap } from "../01.tokens/schema/tokens.schema.js";
import { layoutRoles, validateLayout } from "../01.tokens/schema/layout.schema.js";

export interface DesignSources {
  foundation: unknown;
  semantic: unknown;
  builder: unknown;
  overrides: unknown;
}

export function resolveDesign(sources: DesignSources) {
  const foundation = tokenMap(sources.foundation, "foundation");
  const semantic = tokenMap(sources.semantic, "semantic", layoutRoles);
  const builder = tokenMap(sources.builder, "builder", [
    "container.padding.inline", "container.maximum.reading", "container.maximum.wide",
  ]);
  const overrides = tokenMap(sources.overrides, "overrides", layoutRoles);
  for (const role of layoutRoles) {
    if (!Object.hasOwn(semantic, role)) throw new DesignConfigurationError("layout.missing", role);
  }
  for (const role of ["container.padding.inline", "container.maximum.reading", "container.maximum.wide"]) {
    if (!Object.hasOwn(builder, role)) throw new DesignConfigurationError("layout.missing", role);
  }
  for (const item of Object.values(foundation)) {
    if (item.$value.startsWith("{") && !item.$value.startsWith("{space.") && !item.$value.startsWith("{size.")) {
      throw new DesignConfigurationError("tokens.reference", "foundation");
    }
  }
  for (const item of [...Object.values(semantic), ...Object.values(overrides)]) {
    if (item.$value.startsWith("{container.")) throw new DesignConfigurationError("tokens.reference", "semantic");
  }
  for (const key of Object.keys(foundation)) {
    if (!key.startsWith("space.") && !key.startsWith("size.")) {
      throw new DesignConfigurationError("tokens.key", "foundation");
    }
  }
  const tokens: TokenMap = { ...foundation, ...semantic, ...overrides, ...builder };
  const values: Record<string, string> = Object.create(null) as Record<string, string>;
  function resolve(name: string, active: Set<string>): string {
    if (active.has(name)) throw new DesignConfigurationError("tokens.cycle", name);
    if (active.size >= 64) throw new DesignConfigurationError("tokens.depth", name);
    if (values[name] !== undefined) return values[name];
    const token = tokens[name];
    if (!token) throw new DesignConfigurationError("tokens.reference", "alias");
    active.add(name);
    const alias = /^\{(.+)\}$/.exec(token.$value);
    const value = alias ? resolve(alias[1]!, active) : token.$value;
    active.delete(name);
    values[name] = value;
    return value;
  }
  for (const name of Object.keys(tokens).sort()) resolve(name, new Set());
  const layout = validateLayout(values);
  // Private construction mappings must satisfy the same effective layout bounds.
  validateLayout({
    ...values,
    "layout.page.gutter": values["container.padding.inline"]!,
    "layout.container.reading-max": values["container.maximum.reading"]!,
    "layout.container.wide-max": values["container.maximum.wide"]!,
  });
  // Resolve builder roles after shared overrides, then emit only 02.semantic/builder variables.
  const variables = Object.fromEntries([...Object.keys(semantic), ...Object.keys(builder)].sort().map(name => [
    `--ds-${name.replaceAll(".", "-")}`, values[name]!,
  ]));
  const provenance = Object.fromEntries(Object.keys(variables).map(variable => {
    const name = [...Object.keys(semantic), ...Object.keys(builder)].find(key => `--ds-${key.replaceAll(".", "-")}` === variable)!;
    return [variable, Object.hasOwn(overrides, name) ? "design override" : Object.hasOwn(builder, name) ? "builder" : "shared semantic"];
  }));
  return { layout, variables, provenance };
}

