import {createContext} from 'react';
import type {LayoutPrimitivesPolicy} from '../contracts.js';
export const LayoutPrimitivesContext=createContext<LayoutPrimitivesPolicy|undefined>(undefined);
