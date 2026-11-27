/** Private closed glyph vocabulary. Inputs are validated by the field policy. */
export const fieldSymbolGeometry=Object.freeze({extent:24,viewBox:'0 0 24 24',pathLength:1,linecap:'round',linejoin:'round',ink:'currentColor',empty:'none',drawnChoices:Object.freeze(['stroke','stamp'])} as const);
export const fieldSymbolShapes={
 tick:{tag:'path',d:'M4 12l5 5L20 6'},cross:{tag:'path',d:'M5 5l14 14M19 5L5 19'},dash:{tag:'path',d:'M4 12h16'},
 square:{tag:'rect',x:4,y:4,width:16,height:16,solid:true},
 dot:{tag:'circle',cx:12,cy:12,r:9,solid:true},ring:{tag:'circle',cx:12,cy:12,r:8},
 diamond:{tag:'path',d:'M12 2l10 10-10 10L2 12z',solid:true},
 chevron:{tag:'path',d:'M5 9l7 7 7-7'},triangle:{tag:'path',d:'M3 6h18l-9 14z',solid:true},plus:{tag:'path',d:'M4 12h16M12 4v16'},
} as const;
export function fieldSymbolMask(shape:keyof typeof fieldSymbolShapes,stroke:number):string{
 const {tag,...attrs}=fieldSymbolShapes[shape];
 const glyph='<'+tag+Object.entries(attrs).filter(([key])=>key!=='solid').map(([key,value])=>' '+key+'="'+value+'"').join('')+('solid' in attrs?' fill="white" stroke="none"':'')+'/>';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="'+stroke+'" stroke-linecap="round" stroke-linejoin="round">'+glyph+'</svg>';
 return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}
