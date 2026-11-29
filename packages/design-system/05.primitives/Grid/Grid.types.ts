import type { HTMLAttributes, Ref } from "react";
import type { Composition } from "../../06.patterns/layout/compositions.js";
import type {LayoutProps,Responsive} from '../../layout-primitives.js';
export type GridSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
  13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24;
export interface GridProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"|'align'>,Omit<LayoutProps,'span'> { composition?: Composition; }
export interface GridItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"|'align'>,Omit<LayoutProps,'columns'|'span'> { span?: Responsive<GridSpan>; ref?:Ref<HTMLDivElement>; }

