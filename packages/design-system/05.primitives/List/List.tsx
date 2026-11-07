import { Children, createContext, isValidElement, useContext, type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { LayoutInputError } from "../../validation.js";

type ListKind = "unordered" | "ordered";
type ListChildren = ReactElement<ListItemProps> | readonly ReactElement<ListItemProps>[];
type NativeListProps = Omit<HTMLAttributes<HTMLUListElement | HTMLOListElement>, "style" | "children" | "dangerouslySetInnerHTML">;
export type ListProps = NativeListProps & { children: ListChildren } & (
  { kind?: "unordered"; start?: never } | { kind: "ordered"; start?: number }
);
export interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "style" | "children" | "dangerouslySetInnerHTML"> { children: ReactNode }
const ListContext = createContext<{ kind: ListKind; depth: number } | null>(null);
const unorderedMarkers = ["disc", "circle", "square", "hollow-square"] as const;
const orderedMarkers = ["decimal", "lower-alpha", "lower-roman"] as const;

export function List({ kind = "unordered", start, className, children, ...props }: ListProps) {
  const parent = useContext(ListContext);
  if (kind !== "unordered" && kind !== "ordered") throw new LayoutInputError("typography.list");
  if (start !== undefined && (kind !== "ordered" || !Number.isSafeInteger(start) || start < 1)) throw new LayoutInputError("typography.start");
  if (!Children.toArray(children).every(child => isValidElement(child) && child.type === ListItem)) throw new LayoutInputError("typography.list");
  const depth = parent?.kind === kind ? parent.depth + 1 : 1;
  const markers = kind === "ordered" ? orderedMarkers : unorderedMarkers;
  const marker = markers[(depth - 1) % markers.length]!;
  const shared = { ...props, className: ["ds-list", className].filter(Boolean).join(" "),
    "data-list-kind": kind, "data-list-depth": depth, "data-list-marker": marker };
  return <ListContext.Provider value={{ kind, depth }}><div className="ds-list-scope">
    {kind === "ordered" ? <ol {...shared} start={start}>{children}</ol> : <ul {...shared}>{children}</ul>}
  </div></ListContext.Provider>;
}
export function ListItem({ className, ...props }: ListItemProps) {
  return <li {...props} className={["ds-list-item", className].filter(Boolean).join(" ")} />;
}
