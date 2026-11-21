import {useEffect,useLayoutEffect,useRef,useState,type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import './layout-viewport.css';

// No scripts or user-supplied markup enter the document. React retains the
// existing design contexts while media queries use this real iframe viewport.
const frameDocument='<!doctype html><html lang="en"><head><title>Layout viewport</title></head><body><div id="layout-viewport-root"></div></body></html>';
export function LayoutViewport({width,height,children}:{width:number;height:number;children:ReactNode}){
 const stage=useRef<HTMLDivElement>(null),frame=useRef<HTMLIFrameElement>(null);
 const [mount,setMount]=useState<HTMLElement|null>(null),[available,setAvailable]=useState({width:1,height:1});
 useLayoutEffect(()=>{
  const node=stage.current;if(!node)return;
  const measure=()=>setAvailable({width:node.clientWidth,height:node.clientHeight});
  measure();const observer=new ResizeObserver(measure);observer.observe(node);return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  const doc=mount?.ownerDocument;if(!doc)return;
  const sync=()=>{
   doc.head.querySelectorAll('[data-layout-styles]').forEach(node=>node.remove());
   document.head.querySelectorAll('style,link[rel="stylesheet"]').forEach(node=>{
    const copy=node.cloneNode(true) as HTMLElement;copy.setAttribute('data-layout-styles','');doc.head.append(copy);
   });
   const reset=doc.createElement('style');reset.setAttribute('data-layout-styles','');
   reset.textContent='html,body,#layout-viewport-root{margin:0;min-inline-size:0;block-size:100%;}*,*::before,*::after{box-sizing:border-box;}.foundation-stage{min-block-size:100dvh;}';doc.head.append(reset);
  };
  sync();const observer=new MutationObserver(sync);observer.observe(document.head,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['href','media']});
  return()=>observer.disconnect();
 },[mount]);
 const scale=Math.min(1,available.width/width,available.height/height);
 return <div className="foundation-viewport">
  <output className="foundation-viewport-label">Viewport {width} × {height}px · display scale {Math.round(scale*100)}% · breakpoints use the unscaled width</output>
  <div ref={stage} className="foundation-viewport-stage ds-scrollbar--major">
   <div className="foundation-viewport-canvas" style={{width:width*scale,height:height*scale}}>
    <iframe ref={frame} title="Layout viewport preview" srcDoc={frameDocument} width={width} height={height}
     style={{width,height,transform:`scale(${scale})`}}
     onLoad={()=>setMount(frame.current?.contentDocument?.getElementById('layout-viewport-root')??null)}/>
   </div>
  </div>
  {mount&&createPortal(children,mount)}
 </div>;
}
