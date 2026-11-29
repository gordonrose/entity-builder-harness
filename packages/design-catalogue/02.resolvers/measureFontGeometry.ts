/** Optional outline facts only; no spectrum classification or normal-build dependency. */
export interface FontGeometry {
  readonly unitsPerEm: number;
  readonly glyphs: readonly {
    readonly character: string; readonly advanceEm: number | null;
    readonly widthEm: number | null; readonly heightEm: number | null;
    readonly topEm: number | null; readonly outlineAreaEm2: number | null;
    readonly contours: number | null; readonly lines: number | null; readonly curves: number | null;
  }[];
  readonly missingGlyphs: readonly string[];
  readonly xHeightEm: number | null;
  readonly capHeightEm: number | null;
  readonly xToCapRatio: number | null;
  readonly meanAdvanceEm: number | null;
  readonly advanceCoefficientOfVariation: number | null;
  readonly meanOutlineAreaEm2: number | null;
  readonly meanSegments: number | null;
}
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
export const measurementSample = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
type Point = readonly [number, number];
export interface DrawingContext {
  moveTo(x:number,y:number):void; lineTo(x:number,y:number):void;
  quadraticCurveTo(x1:number,y1:number,x:number,y:number):void;
  bezierCurveTo(x1:number,y1:number,x2:number,y2:number,x:number,y:number):void;
  closePath():void;
}
export interface MeasurableFont {
  unitsPerEm:number;
  hasGlyphForCodePoint(code:number):boolean;
  glyphForCodePoint(code:number): {
    advanceWidth:number; bbox:{minX:number;minY:number;maxX:number;maxY:number};
    path:{toFunction(): (context:DrawingContext)=>void};
  };
}
function fail(): never {throw new DesignConfigurationError("font-geometry.metric", "font-geometry");}
function finite(value:number):number { if (!Number.isFinite(value)) fail(); return value; }
export function rounded(value:number):number { return Math.round(finite(value)*1e8)/1e8; }
/** Exact polynomial integral: 1/2 integral(x dy - y dx), t in [0,1]. */
export function bezierSignedArea(points: readonly Point[]): number {
  if (points.length < 2 || points.length > 4) fail();
  const coefficients = (axis:0|1):number[] => {
    const p = points.map(point => finite(point[axis]));
    if (p.length===2) return [p[0]!,p[1]!-p[0]!];
    if (p.length===3) return [p[0]!,2*(p[1]!-p[0]!),p[0]!-2*p[1]!+p[2]!];
    return [p[0]!,3*(p[1]!-p[0]!),3*(p[0]!-2*p[1]!+p[2]!),-p[0]!+3*p[1]!-3*p[2]!+p[3]!];
  };
  const x=coefficients(0), y=coefficients(1);
  let sum=0;
  for(let i=0;i<x.length;i++) for(let j=1;j<y.length;j++) sum+=(x[i]!*j*y[j]!-y[i]!*j*x[j]!)/(i+j);
  return finite(sum/2);
}
export function measureOutline(draw:(context:DrawingContext)=>void, unitsPerEm:number) {
  if(!Number.isFinite(unitsPerEm)||unitsPerEm<=0) fail();
  let current:Point|null=null,start:Point|null=null,area=0,contours=0,lines=0,curves=0;
  function segment(controls:Point[], end:Point, curve:boolean) {
    if(!current) fail();
    for(const point of [...controls,end]) point.forEach(finite);
    area+=bezierSignedArea([current,...controls,end]); current=end;
    if(curve)curves++;else lines++;
  }
  const close=() => {if(!start||!current)fail(); if(current[0]!==start[0]||current[1]!==start[1])segment([],start,false);current=null;start=null;};
  draw({
    moveTo(x,y){ if(current)close(); current=[finite(x),finite(y)];start=current;contours++; },
    lineTo(x,y){segment([],[x,y],false);},
    quadraticCurveTo(x1,y1,x,y){segment([[x1,y1]],[x,y],true);},
    bezierCurveTo(x1,y1,x2,y2,x,y){segment([[x1,y1],[x2,y2]],[x,y],true);},
    closePath:close,
  });
  if(current)close();
  return {outlineAreaEm2:rounded(Math.abs(area)/(unitsPerEm*unitsPerEm)),contours,lines,curves};
}
export function measureGeometry(font:MeasurableFont,sample=measurementSample):FontGeometry {
  const upm=font.unitsPerEm;
  if(!Number.isFinite(upm)||upm<=0||!sample.length||new Set(sample).size!==sample.length)fail();
  const glyphs=Array.from(sample,character=>{
    const code=character.codePointAt(0)!;
    if(!font.hasGlyphForCodePoint(code))return {character,advanceEm:null,widthEm:null,heightEm:null,topEm:null,
      outlineAreaEm2:null,contours:null,lines:null,curves:null};
    const glyph=font.glyphForCodePoint(code), b=glyph.bbox;
    if(b.maxX<b.minX||b.maxY<b.minY||glyph.advanceWidth<0)fail();
    return {character,advanceEm:rounded(glyph.advanceWidth/upm),
      widthEm:rounded((b.maxX-b.minX)/upm),heightEm:rounded((b.maxY-b.minY)/upm),topEm:rounded(b.maxY/upm),
      ...measureOutline(glyph.path.toFunction(),upm)};
  });
  const complete=glyphs.every(g=>g.advanceEm!==null);
  const mean=(values:number[])=>values.reduce((a,b)=>a+b,0)/values.length;
  const advances=glyphs.map(g=>g.advanceEm??0);
  const average=complete?mean(advances):null;
  const x=glyphs.find(g=>g.character==="x")?.topEm??null;
  const cap=glyphs.find(g=>g.character==="H")?.topEm??null;
  return {unitsPerEm:upm,glyphs,missingGlyphs:glyphs.filter(g=>g.advanceEm===null).map(g=>g.character),
    xHeightEm:x,capHeightEm:cap,xToCapRatio:x!==null&&cap!==null&&cap>0?rounded(x/cap):null,
    meanAdvanceEm:average===null?null:rounded(average),
    advanceCoefficientOfVariation:average!==null&&average>0?rounded(Math.sqrt(mean(advances.map(w=>(w-average)**2)))/average):null,
    meanOutlineAreaEm2:complete?rounded(mean(glyphs.map(g=>g.outlineAreaEm2!))):null,
    meanSegments:complete?rounded(mean(glyphs.map(g=>g.lines!+g.curves!))):null};
}
