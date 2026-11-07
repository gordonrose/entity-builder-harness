export const compositions = [
  { id: "single", label: "One region", columns: 1 },
  { id: "two", label: "2 equal columns", columns: 2 },
  { id: "three", label: "3 equal columns", columns: 3 },
  { id: "four", label: "4 equal columns", columns: 4 },
  { id: "six", label: "6 equal columns", columns: 6 },
  { id: "eight", label: "8 equal columns", columns: 8 },
  { id: "twelve", label: "12 equal columns", columns: 12 },
  { id: "main-sidebar", label: "Main / sidebar · 16 + 8", columns: 2 },
] as const;
export type Composition = typeof compositions[number]["id"];
export function isComposition(value: unknown): value is Composition {
  return compositions.some(item => item.id === value);
}

