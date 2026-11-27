import {useState} from 'react';
import {Surface,Heading,Text,Button,cursorChoices,cursorStyles,cursorArtwork,resolveCursorColours,defaultCursors,defaultCursorAppearance,type CursorRole,type CursorAppearance,type SurfacesPolicy} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {RoleTonePicker} from './SurfaceColourSettings';
export const cursorLabels:Readonly<Record<CursorRole,string>>={default:'Default',pointer:'Clickable / link',text:'Text selection',help:'Help / context',wait:'Busy / wait',progress:'Working in background',unavailable:'Unavailable',move:'Move',grab:'Ready to drag',grabbing:'Dragging','resize-inline':'Resize width','resize-block':'Resize height'};
const keys=Object.keys(cursorChoices) as CursorRole[];
type Palette=Readonly<Record<ColourRole,HexColour>>;
export function CursorSettings({policy,change,roles}:{policy:SurfacesPolicy;change:(policy:SurfacesPolicy)=>void;roles:Palette}){
 const [role,setRole]=useState<CursorRole>('pointer'),native=policy.cursors??defaultCursors,appearance=policy.cursorAppearance?.[role];
 const resolved=appearance?resolveCursorColours(appearance,roles):undefined;
 const selectAppearance=(value:CursorAppearance|null)=>{
  const cursorAppearance={...policy.cursorAppearance};if(value)cursorAppearance[role]=value;else delete cursorAppearance[role];
  const {cursorAppearance:old,...rest}=policy;void old;change(Object.keys(cursorAppearance).length?{...rest,cursorAppearance}:rest);
 };
 const patch=(value:Partial<CursorAppearance>)=>selectAppearance({...appearance??defaultCursorAppearance,...value});
 return <><label>Cursor type<select value={role} onChange={e=>setRole(e.target.value as CursorRole)}>{keys.map(key=><option key={key} value={key}>{cursorLabels[key]}</option>)}</select></label>
  <label>Cursor appearance<select value={native[role]} onChange={e=>change({...policy,cursors:{...native,[role]:e.target.value} as typeof native})}>{cursorChoices[role].map(value=><option key={value} value={value}>{value}</option>)}</select></label>
  <label>Cursor rendering<select value={appearance?'custom':'native'} onChange={e=>selectAppearance(e.target.value==='custom'?defaultCursorAppearance:null)}><option value="native">Native / operating system</option><option value="custom">Custom design-system cursor</option></select></label>
  {appearance&&<>
   <label>Cursor size<output>{appearance.size}px</output><input aria-label="Cursor size" type="range" min="24" max="64" step="1" value={appearance.size} onChange={e=>patch({size:Number(e.target.value)})}/></label>
   <label>Cursor style<select value={appearance.style} onChange={e=>patch({style:e.target.value as CursorAppearance['style'],borderWidth:e.target.value==='outline'?Math.max(.5,appearance.borderWidth):appearance.borderWidth})}>{cursorStyles.map(style=><option key={style} value={style}>{style}</option>)}</select></label>
   <label>Cursor border width<output>{appearance.borderWidth}px</output><input aria-label="Cursor border width" type="range" min={appearance.style==='outline'?'.5':'0'} max="4" step=".5" value={appearance.borderWidth} onChange={e=>patch({borderWidth:Number(e.target.value)})}/></label>
   {(['fill','border'] as const).map(part=><details key={part}><summary>Cursor {part} colour</summary><RoleTonePicker part={'cursor '+part} roles={roles} selected={appearance[part]} steps={appearance[part==='fill'?'fillSteps':'borderSteps']??0} {...(part==='border'&&resolved?.border?{contrast:resolved.border,contrastAgainst:'cursor fill'}:{})} onChange={(colour,steps)=>patch({[part]:colour,[part==='fill'?'fillSteps':'borderSteps']:steps})}/></details>)}
   <p>Filled cursor strokes adapt to at least 3:1 against their fill. Outline-only or borderless art keeps the fixed black/white silhouette halo instead; a cursor moves across unknown content, so a single surface check is not universal visibility proof.</p><p>32px is recommended; larger images depend on browser support. Custom artwork does not preserve your OS cursor artwork preferences.</p>
  </>}
  <Button variant="secondary" size="small" onClick={()=>{const {cursorAppearance,...rest}=policy;void cursorAppearance;change({...rest,cursors:defaultCursors});}}>Use default cursors</Button>
  <p>Native is the default. The native appearance is also the fallback for custom images. Forced colours and coarse pointers use native cursors; consumers can honour a native preference with ds-native-cursors.</p><p>Appearance never changes action, busy or unavailable semantics. Custom busy cursors are static; state must also be conveyed by normal accessible text.</p>
 </>;
}
export function CursorSpecimen({policy,roles}:{policy:SurfacesPolicy;roles:Palette}){
 const [count,setCount]=useState(0);
 return <section className="surface-cursor-specimen" aria-label="Cursor examples"><Heading level={2}>A cursor for the task</Heading><Text>Hover a tile to try its cursor. The artwork preview uses the same shared generator as the actual cursor; these tiles are not extra buttons or draggable content.</Text>
  <div className="surface-cursor-grid">{keys.map(key=>{const recipe=policy.cursorAppearance?.[key],art=recipe?cursorArtwork(key,recipe,roles):null;return <Surface key={key} tone="raised" className={'surface-cursor-tile ds-cursor--'+key} data-cursor-role={key}><strong>{cursorLabels[key]}</strong>{art?<img className="surface-cursor-art" src={art.url} width={art.size} height={art.size} alt=""/>:<span>Native</span>}<code>ds-cursor--{key}</code></Surface>;})}</div>
  <Surface tone="raised"><Heading level={3}>Try an actual control</Heading><Button variant="secondary" onClick={()=>setCount(count+1)}>Preview action</Button><label>Selectable text<input aria-label="Selectable text" className="ds-cursor--text" readOnly value="Your text remains selectable"/></label><Text role="status">Actions triggered: {count}</Text></Surface>
 </section>;
}
