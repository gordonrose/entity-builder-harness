export class LayoutInputError extends TypeError {
  constructor(readonly code: "design.registry" | "design.unsupported" | "layout.width" | "layout.placement" | "layout.composition" | "layout.span" | "layout.child-count" |
    "typography.level" | "typography.variant" | "typography.code" | "typography.list" | "typography.start" | "brand.selection" | "typography.calibration") {
    super(code);
    this.name = "LayoutInputError";
  }
}

