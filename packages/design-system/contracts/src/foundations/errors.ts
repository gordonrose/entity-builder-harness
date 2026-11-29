export class LayoutInputError extends TypeError {
  constructor(readonly code: "design.registry" | "design.unsupported" | "layout.width" | "layout.placement" | "layout.composition" | "layout.span" | "layout.child-count" |
    "typography.level" | "typography.variant" | "typography.code" | "typography.list" | "typography.start" | "brand.selection" | "typography.calibration" | "layout.region" | "layout.shell" | "layout.page" |
    "actions.policy" | "actions.props" | "actions.label" | "actions.href" | "shadows.policy" | "surfaces.policy" | "design.settings" | "design.bundle" | "fields.policy" | "fields.props" | "layout.primitives") {
    super(code);
    this.name = "LayoutInputError";
  }
}

