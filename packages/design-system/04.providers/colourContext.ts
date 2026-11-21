import {createContext} from 'react';
import type {ColourRole,HexColour} from '../01.tokens/colour-roles.js';

/** Internal resolved-theme boundary; policies keep their semantic role identities. */
export const ColourContext = createContext<Readonly<Record<ColourRole,HexColour>>|undefined>(undefined);
