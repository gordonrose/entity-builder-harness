import {Button, IconButton, Link, ActionsScope, ShadowScope, defaultShadowPolicy, defaultActionPolicy, type ActionTokenName} from '../index.js';
// Compile-only fixtures; never executed.
export function actionTypeFixtures() {
  <ShadowScope policy={{...defaultShadowPolicy,colour:'surface.section'}}/>;
  <ActionsScope policy={{...defaultActionPolicy,shadows:{rest:'raised',hover:'floating'}}}/>;
  // @ts-expect-error Shared shadow names are closed.
  <ActionsScope policy={{...defaultActionPolicy,shadows:{rest:'random'}}}/>;
  // @ts-expect-error A colour role is required, not arbitrary CSS.
  <ShadowScope policy={{...defaultShadowPolicy,colour:'#ff0000'}}/>;
  <Button type="submit" variant="secondary" loading>Submit</Button>;
  <IconButton aria-label="Add">+</IconButton>;
  <Button startIcon={<svg/>} endIcon={<svg/>}>Continue</Button>;
  <Button controlSize="inherit">Inherited</Button>;<IconButton aria-label="Sized" controlSize="small">+</IconButton>;<Link href="/next" controlSize="large">Sized next</Link>;
  // @ts-expect-error controlSize is a governed shared preset
  <Button controlSize="tiny">Invalid</Button>;
  <ActionsScope policy={{...defaultActionPolicy, hover:'lift'}}/>;
  <ActionsScope policy={{...defaultActionPolicy,colours:{pressed:{primary:{inset:'accent.background'}}}}}/>;
  // @ts-expect-error Inset colours use semantic roles, never arbitrary HEX.
  <ActionsScope policy={{...defaultActionPolicy,colours:{pressed:{primary:{inset:'#ff0000'}}}}}/>;
  <ActionsScope policy={{...defaultActionPolicy, unavailable:'outline',processing:'dots',pressed:'depress'}}/>;
  <ActionsScope policy={{...defaultActionPolicy,processing:'orbit',colours:{rest:{primary:{surface:'accent.background',text:'accent.foreground'}}}}}/>;
  // @ts-expect-error Colours are role identities, never arbitrary HEX strings.
  <ActionsScope policy={{...defaultActionPolicy,colours:{hover:{primary:{text:'#ffffff'}}}}}/>;
  <ActionsScope policy={{...defaultActionPolicy,hoverEffects:{colour:true,underline:1,outline:2,shadow:4,movement:-2}}}/>;
  // @ts-expect-error Explicit effects must be a complete closed record.
  <ActionsScope policy={{...defaultActionPolicy,hoverEffects:{colour:true}}}/>;
  // @ts-expect-error Timings are numeric seconds, not arbitrary CSS expressions.
  <ActionsScope policy={{...defaultActionPolicy,processingDetails:{size:1,duration:'calc(1s)',animated:true,outline:0}}}/>;
  // @ts-expect-error State appearance is a closed contract.
  <ActionsScope policy={{...defaultActionPolicy, processing:'rainbow'}}/>;
  // @ts-expect-error Disabled treatments are closed.
  <ActionsScope policy={{...defaultActionPolicy, unavailable:'hidden'}}/>;
  // @ts-expect-error Pressed treatments are closed.
  <ActionsScope policy={{...defaultActionPolicy, pressed:'toggle'}}/>;
  // @ts-expect-error Hover styles are closed.
  <ActionsScope policy={{...defaultActionPolicy, hover:'spin'}}/>;
  // @ts-expect-error Icon-only controls have one icon, not text icon slots.
  <IconButton aria-label="Add" startIcon={<svg/>}>+</IconButton>;
  <Link href="/next" variant="primary">Next</Link>;
  const token: ActionTokenName = '--ds-action-radius'; void token;
  const elevation:ActionTokenName='--ds-action-elevation-hover-2-alpha';void elevation;
  // @ts-expect-error Generated action token names remain a closed union.
  const unknownToken:ActionTokenName='--ds-action-made-up';void unknownToken;
  // @ts-expect-error Icons must have explicit accessible names.
  <IconButton>+</IconButton>;
  // @ts-expect-error Links require a destination.
  <Link>Next</Link>;
  // @ts-expect-error Links are not disabled buttons.
  <Link href="/next" disabled>Next</Link>;
  // @ts-expect-error Closed visual variants.
  <Button variant="rainbow">Go</Button>;
  // @ts-expect-error Arbitrary style injection is not a policy.
  <ActionsScope style={{color:'red'}}/>;
}
