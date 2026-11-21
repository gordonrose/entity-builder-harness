export const colourRoles = [
  "surface.page", "surface.section", "surface.raised", "text.primary", "text.secondary", "text.link",
  "action.primary.background", "action.primary.foreground", "action.primary.hover", "action.primary.active",
  "action.secondary.background", "action.secondary.foreground", "banner.background", "banner.foreground",
  "border.control", "focus.ring", "status.success.background", "status.success.foreground",
  "status.warning.background", "status.warning.foreground", "status.error.background", "status.error.foreground",
  "status.info.background", "status.info.foreground",
  "accent.background", "accent.foreground", "accent.subtle", "accent.on-subtle",
] as const;
export type ColourRole = (typeof colourRoles)[number];
export type HexColour = `#${string}`;
export const colourVariable = (role: ColourRole) => "--ds-colour-" + role.replaceAll(".", "-");
