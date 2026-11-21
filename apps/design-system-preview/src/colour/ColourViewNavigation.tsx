export function ColourViewNavigation(){
 const path=window.location.pathname;
 return <label className="colour-view-navigation">Preview page
  <select aria-label="Preview page" value={path==='/colour/named-colours'?path:path.startsWith('/colour')?'/colour':path} onChange={event=>window.location.assign(event.target.value)}>
   <option value="/showcase">Showcase — typography, colour and layout</option><option value="/typography">Typography</option><option value="/">Layout foundations</option><option value="/colour">Colour composer</option><option value="/colour/named-colours">Named colours</option>
  </select>
 </label>;
}
