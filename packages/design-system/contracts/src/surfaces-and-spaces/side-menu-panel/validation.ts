import {validationIssue} from '@kanbien/core/validation';
import {PanelPolicyError,validatePanelPolicy} from '../panel/validation';
import {defaultSidePanelPolicy} from '../panel/policy';
import {sideMenuScrollModes,sideMenuScrollbars,type SideMenuPanelPolicy} from './policy';

/** Reuse panel geometry and palette-role admission, never raw CSS or HEX paint. */
export function validateSideMenuPanelPolicy(raw:unknown):SideMenuPanelPolicy {
 const reject=(path:readonly string[],reason:string,message:string):never=>{
  throw new PanelPolicyError([validationIssue({path,code:'design.side-menu-panel.'+reason,messageKey:'design.side-menu-panel.'+reason,defaultMessage:message})]);
 };
 if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return reject([],'object','Expected side menu panel settings as an object.');
 const value=raw as Record<string,unknown>,required=['width','side','mode','scrolling','scrollbar'];
 if(Object.keys(value).some(key=>!required.includes(key)&&!['showHeader','height','heightLimits','widthLimits','mobile','colour','toneSteps'].includes(key)))return reject([],'unknown-field','Only the declared side menu panel settings may be changed.');
 for(const key of required)if(!Object.hasOwn(value,key))return reject([key],'required','This side menu panel setting is required.');
 const {scrolling,scrollbar,...geometry}=value;
 if(!(sideMenuScrollModes as readonly unknown[]).includes(scrolling))return reject(['scrolling'],'choice','Choose automatic scrolling or an always-visible scroll track.');
 if(!(sideMenuScrollbars as readonly unknown[]).includes(scrollbar))return reject(['scrollbar'],'choice','Choose the shared major or minor scrollbar.');
 const panel=validatePanelPolicy({padding:defaultSidePanelPolicy.padding,gap:defaultSidePanelPolicy.gap,tone:defaultSidePanelPolicy.tone,...geometry});
 return Object.freeze({...(panel.showHeader===undefined?{}:{showHeader:panel.showHeader}),width:panel.width,side:panel.side,mode:panel.mode,...(panel.height===undefined?{}:{height:panel.height}),...(panel.heightLimits?{heightLimits:panel.heightLimits}:{}),scrolling:scrolling as SideMenuPanelPolicy['scrolling'],scrollbar:scrollbar as SideMenuPanelPolicy['scrollbar'],...(panel.widthLimits?{widthLimits:panel.widthLimits}:{}),...(panel.mobile?{mobile:panel.mobile}:{}),...(panel.colour===undefined?{}:{colour:panel.colour}),...(panel.toneSteps===undefined?{}:{toneSteps:panel.toneSteps})});
}
