import type {ModalPolicy} from './surfaces';
import type {ColourRole} from './01.tokens/colour-roles';
import {adjustColourTone} from './colour/tones';
import {layoutBreakpoints} from './layout-breakpoints';

/** Instance-specific backdrop paint cannot rely on inherited ::backdrop values.
 * IDs are encoded, not interpolated as arbitrary CSS or HTML. */
export function modalPresentationStyles(uid:string,policy:ModalPolicy,colours?:Readonly<Record<ColourRole,string>>|null){
 const instance=Array.from(uid).map(c=>/[a-z0-9_-]/i.test(c)?c:'_'+c.codePointAt(0)!.toString(16)+'_').join('');
 const candidate=policy.backdropColour?colours?.[policy.backdropColour]:undefined,paint=candidate&&/^#[\da-f]{6}$/i.test(candidate)?candidate:'#000000';
 const backdrop=adjustColourTone(paint,policy.backdropToneSteps??0).hex+Math.round(policy.backdropOpacity*255/100).toString(16).padStart(2,'0');
 const rules=`.ds-dialog[data-modal-instance="${instance}"]::backdrop{background:${backdrop};}@media(max-width:${layoutBreakpoints.xs}rem){.ds-dialog[data-modal-instance="${instance}"][data-modal-mobile=fullscreen]{inline-size:100dvw;max-inline-size:100dvw;block-size:100dvh;max-block-size:100dvh;border-radius:0;margin:0;}}`;
 return Object.freeze({instance,rules});
}
