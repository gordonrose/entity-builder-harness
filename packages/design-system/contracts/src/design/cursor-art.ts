import type {CursorRole,CursorAppearance} from './surfaces.js';
/** Code-owned silhouettes only: no supplied markup, paths, fonts or asset URLs. */
const arrow='<path d="M5 4 26 18 16 20 12 28Z"/>';
const hand='<path d="M10 17V6a2 2 0 0 1 4 0v8-3a2 2 0 0 1 4 0v3-1a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v7l-4 6H12l-7-9a2 2 0 0 1 3-3Z"/>';
const horizontal='<path d="m4 16 7-7v5h10V9l7 7-7 7v-5H11v5Z"/>';
const shapes:Record<CursorRole,string>={
 default:arrow,pointer:hand,
 text:'<path d="M10 5h12v3h-4v16h4v3H10v-3h4V8h-4Z"/>',
 help:arrow+'<path d="M21 6a3 3 0 1 1 4 3v3h-2V8a1 1 0 1 0-1-1Z"/><circle cx="24" cy="15" r="1"/>',
 wait:'<path d="M7 5h18v4l-7 7 7 7v4H7v-4l7-7-7-7Z"/>',
 progress:arrow+'<circle cx="23" cy="23" r="5"/>',
 unavailable:'<path fill-rule="evenodd" d="M16 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm0 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14Z"/><path d="m8 10 2-2 14 14-2 2Z"/>',
 move:'<path d="m16 4 5 6h-3v4h4v-3l6 5-6 5v-3h-4v4h3l-5 6-5-6h3v-4h-4v3l-6-5 6-5v3h4v-4h-3Z"/>',
 grab:hand,
 grabbing:'<path d="M7 15v-4a2 2 0 0 1 4 0V9a2 2 0 0 1 4 0 2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v3a2 2 0 0 1 4 0v8l-5 6H12l-7-8a3 3 0 0 1 2-5Z"/>',
 'resize-inline':horizontal,'resize-block':'<g transform="rotate(90 16 16)">'+horizontal+'</g>'
};
export interface CursorArtwork{readonly url:string;readonly size:number;readonly hotspot:readonly [number,number]}
export function renderCursorArtwork(role:CursorRole,a:CursorAppearance,fill:string,border:string):CursorArtwork|null{
 if(!/^#[\da-f]{6}$/i.test(fill)||!/^#[\da-f]{6}$/i.test(border))return null;
 const scale=36/a.size,stroke=a.borderWidth*scale,shape=shapes[role];
 const body=a.style==='outline'?'none':a.style==='two-tone'?'url(#ink)':fill;
 const detail=a.style==='two-tone'?`<defs><linearGradient id="ink" x1="0" y1="0" x2="1" y2="1"><stop offset="50%" stop-color="${fill}"/><stop offset="50%" stop-color="${border}"/></linearGradient></defs>`:'';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${a.size}" height="${a.size}" viewBox="-2 -2 36 36">${detail}<g stroke-linejoin="round" stroke-linecap="round"><g fill="none" stroke="#FFFFFF" stroke-width="${stroke+2*scale}">${shape}</g><g fill="none" stroke="#000000" stroke-width="${stroke+scale}">${shape}</g><g fill="${body}" stroke="${border}" stroke-width="${stroke}">${shape}</g></g></svg>`;
 const point=role==='default'||role==='help'||role==='progress'?[5,4]:role==='pointer'||role==='grab'?[12,5]:[16,16];
 return Object.freeze({url:'data:image/svg+xml,'+encodeURIComponent(svg),size:a.size,hotspot:Object.freeze(point.map(n=>Math.round((n+2)*a.size/36))) as readonly [number,number]});
}
