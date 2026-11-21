import {createContext} from 'react';
import type {LayoutPrimitivesPolicy} from '../layout-primitives.js';
export const LayoutPrimitivesContext=createContext<LayoutPrimitivesPolicy|undefined>(undefined);
