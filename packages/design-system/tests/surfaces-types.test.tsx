import {Surface,Divider,PageBackground,type PageBackgroundPolicy,SidePanelLayout,SidePanel,ResizeBar,ScrollArea,SurfacesScope,defaultSurfacesPolicy,defaultSidePanelPolicy,type SidePanelPolicy,ShadowScope,defaultShadowPolicy} from '../index.js';
import {defaultCursors,type CursorPolicy,type ResizeBarPolicy,type ScrollbarPolicy} from '../index.js';
import {defaultCursorAppearance,type CursorAppearances} from '../index.js';
import {Dialog,defaultModalPolicy,type ModalPolicy} from '../index.js';
import {resolveContrastTone,type ContrastTone} from '../colour/index.js';
import {DropdownSurface} from '../index.js';
<DropdownSurface popover="auto" colour="surface.section" toneSteps={-1} header={<span>Context</span>} footer={<button>Done</button>}>Options</DropdownSurface>;
// @ts-expect-error dropdown paint uses a semantic role, not raw colour
<DropdownSurface colour="#FFFFFF">Options</DropdownSurface>;
// @ts-expect-error consumers position the exposed native ref, not arbitrary style props
<DropdownSurface style={{border:'none'}}>Options</DropdownSurface>;
const contrast:ContrastTone=resolveContrastTone('#123456',0,['#FFFFFF'],3);void contrast;
// @ts-expect-error Component contrast thresholds are closed, not arbitrary settings.
resolveContrastTone('#123456',0,['#FFFFFF'],1);
// @ts-expect-error Contrast results cannot overwrite saved requested steps.
contrast.requested.steps=4;
const modal:ModalPolicy={...defaultModalPolicy,width:'wide',mobile:'fullscreen',backdropColour:'accent.background',backdropToneSteps:2};void modal;
const offsetSurface={...defaultSurfacesPolicy,card:{...defaultSurfacesPolicy.card,colour:'accent.background' as const,toneSteps:-2},border:{...defaultSurfacesPolicy.border,colourSteps:1}};
<SurfacesScope policy={offsetSurface}><Surface/></SurfacesScope>;
// @ts-expect-error Element colour bindings remain semantic roles, not literal HEX.
<SurfacesScope policy={{...defaultSurfacesPolicy,card:{...defaultSurfacesPolicy.card,colour:'#123456'}}}/>;
// @ts-expect-error A solid page has no decorative colour to adjust.
const invalidSolid:PageBackgroundPolicy={kind:'solid',colourSteps:1};void invalidSolid;
// @ts-expect-error A tone adjustment is a governed numeric step, never arbitrary CSS.
const cssTone:ModalPolicy={...defaultModalPolicy,backdropToneSteps:'brightness(2)'};void cssTone;
<Dialog open={false} title="Task" onOpenChange={()=>{}} footer={<button>Done</button>}>Body</Dialog>;
// @ts-expect-error Modals must have an accessible visible title.
<Dialog open onOpenChange={()=>{}}>Body</Dialog>;
// @ts-expect-error Modals do not expose arbitrary style overrides.
<Dialog open={false} title="Task" onOpenChange={()=>{}} style={{width:'200px'}}>Body</Dialog>;
// @ts-expect-error A modal width consumes the existing named container maxima.
const arbitraryModal:ModalPolicy={...defaultModalPolicy,width:'200px'};void arbitraryModal;
const custom:CursorAppearances={pointer:{...defaultCursorAppearance,style:'two-tone',size:48}};void custom;
// @ts-expect-error Cursor colours are semantic palette roles, not literal paint.
const rawColour:CursorAppearances={pointer:{...defaultCursorAppearance,fill:'#ffffff'}};void rawColour;
// @ts-expect-error The role map does not admit an arbitrary cursor task.
const customTask:CursorAppearances={laser:defaultCursorAppearance};void customTask;
const gapped:ResizeBarPolicy={thickness:2,colour:'border.control',hoverColour:'focus.ring',gap:4};void gapped;
const cursors:CursorPolicy={...defaultCursors,pointer:'default','resize-inline':'ew-resize'};void cursors;
// @ts-expect-error Hidden/custom asset cursors are not admitted.
const hiddenCursor:CursorPolicy={...defaultCursors,pointer:'none'};void hiddenCursor;
const resize:ResizeBarPolicy={thickness:2,colour:'border.control',hoverColour:'focus.ring',appearance:'grip',length:72,radius:4,track:'surface.page'};void resize;
const scrollbar:ScrollbarPolicy={width:'auto',thumb:'text.primary',track:'surface.page',appearance:{thickness:16,inset:3,radius:8,hover:'focus.ring'}};void scrollbar;
<PageBackground><Surface>Content</Surface></PageBackground>;
const background:PageBackgroundPolicy={kind:'pattern',pattern:'dots',colour:'text.primary',strength:8,size:32};void background;
// @ts-expect-error Background kinds do not admit ungoverned URLs.
const uploaded:PageBackgroundPolicy={kind:'image',url:'example.png'};void uploaded;
// @ts-expect-error The shared background does not expose arbitrary style.
<PageBackground style={{opacity:.1}}/>;
<ResizeBar value={50} label="Details" controls="details" onValueChange={()=>{}} orientation="horizontal"/>;
<ScrollArea label="Details" variant="major">Content</ScrollArea>;
// @ts-expect-error A resize bar must name its controlled container.
<ResizeBar value={50} label="Details" onValueChange={()=>{}}/>;
// @ts-expect-error Native scroll regions cannot hide scrollbars through a new variant.
<ScrollArea label="Details" variant="hidden"/>;
function supported(){return <SurfacesScope policy={defaultSurfacesPolicy}><ShadowScope settings="local" policy={defaultShadowPolicy}><Surface as="article" tone="accent"><Divider/></Surface><Surface as="nav" variant="menu" aria-label="Navigation"/></ShadowScope></SurfacesScope>;}
void supported;
<Surface nested><Surface><Divider weight="strong" effect="inset" label="Next steps"/></Surface></Surface>;
// @ts-expect-error Divider variants are closed.
<Divider weight="heavy"/>;
// @ts-expect-error Divider depths are closed.
<Divider effect="glow"/>;
// @ts-expect-error Labels are explicit text, not children inside hr.
<Divider>Label</Divider>;
<Divider variant="container"/>;
<Divider variant="menu"/>;
// @ts-expect-error Labels belong to the inset surface variant.
<Divider variant="container" label="Header"/>;
// @ts-expect-error Menu dividers do not add menu-item labels.
<Divider variant="menu" label="Group"/>;
<SidePanelLayout open title="Properties" onOpenChange={()=>{}} panel={<p>Properties</p>}><p>Main</p></SidePanelLayout>;
// @ts-expect-error Attached panels do not author floating-card elevation.
const floating:SidePanelPolicy={...defaultSidePanelPolicy,shadow:'raised'};
void floating;
// @ts-expect-error Open state is controlled by the app, not CSS.
<SidePanel title="Properties" onOpenChange={()=>{}}>Details</SidePanel>;
// @ts-expect-error Raw style cannot bypass the shared appearance policy.
<SidePanel open title="Properties" onOpenChange={()=>{}} style={{width:'20px'}}>Details</SidePanel>;
// @ts-expect-error Surface does not invent button semantics.
<Surface as="button"/>;
// @ts-expect-error Raw CSS cannot bypass the shared contract.
<Surface style={{background:'red'}}/>;
// @ts-expect-error Palette tone is closed.
<Surface tone="anything"/>;
// @ts-expect-error divider does not accept arbitrary styles.
<Divider style={{border:'red'}}/>;
