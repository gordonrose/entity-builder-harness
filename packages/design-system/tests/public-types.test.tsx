import {DesignProvider,defineDesignRegistry,Heading,GridItem} from '../index.js';
const registry=defineDesignRegistry({schema:'kanbien.runtime-design-registry/v1',productId:'example',defaultDesign:'plain',designs:[{id:'plain',label:'Plain'}]} as const);
export const valid=<DesignProvider registry={registry}><Heading level={1} variant="banner">Shared</Heading><GridItem span={24}/></DesignProvider>;
// @ts-expect-error Inline styles cannot bypass compiled values.
export const styleOverride=<DesignProvider registry={registry} style={{color:'red'}}/>;
// @ts-expect-error Heading hierarchy is a bounded native level.
export const badHeading=<Heading level={7}>Invalid level</Heading>;
// @ts-expect-error Brand is not a digital typography role.
export const brandRole=<Heading level={1} variant="brand">Retired role</Heading>;
// @ts-expect-error The shared grid always has 24 tracks.
export const badSpan=<GridItem span={25}/>;
