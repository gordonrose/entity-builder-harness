import { DesignConfigurationError, dimension } from "./tokens.schema.js";

export const layoutRoles = [
  "layout.page.gutter", "layout.grid.column-gap", "layout.grid.row-gap",
  "layout.container.reading-max", "layout.container.wide-max",
] as const;
export type LayoutRole = typeof layoutRoles[number];
export type ResolvedLayout = Readonly<Record<LayoutRole, string>>;

export function validateLayout(values: Readonly<Record<string, string>>): ResolvedLayout {
  for (const role of layoutRoles) {
    const value = values[role];
    if (value === undefined) throw new DesignConfigurationError("layout.missing", role);
    const parsed = dimension(value, role);
    const maximum = role.includes("max");
    if (maximum ? parsed.amount <= 0 : parsed.amount > (parsed.unit === "px" ? 128 : 8)) {
      throw new DesignConfigurationError("layout.bounds", role);
    }
  }
  const reading = dimension(values["layout.container.reading-max"]!, "layout.container.reading-max");
  const wide = dimension(values["layout.container.wide-max"]!, "layout.container.wide-max");
  if (reading.unit !== wide.unit) throw new DesignConfigurationError("layout.units", "layout.container");
  if (reading.amount > wide.amount) throw new DesignConfigurationError("layout.maxima", "layout.container");
  return Object.fromEntries(layoutRoles.map(role => [role, values[role]!])) as Record<LayoutRole, string>;
}
export const layoutFieldGuide = {
  spacing: "Gutter and row/column gaps: 0..128px or 0..8rem.",
  maxima: "Positive content maxima: up to 4096px or 256rem; same unit; reading <= wide.",
} as const;

