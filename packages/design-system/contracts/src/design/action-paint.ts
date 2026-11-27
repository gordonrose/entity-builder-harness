import {colourRoles, colourVariable, type ColourRole, type HexColour} from './01.tokens/colour-roles.js';
import {hexColour, colourRecord, ColourInputError,contrastRatio} from './colour/values.js';
import {actionColourStates, type ActionColours} from './action-colours.js';

type ThemeRoles = Readonly<Record<ColourRole, HexColour>>;
type PaintToken = `--ds-action-paint-${typeof actionColourStates[number]}-${'primary'|'secondary'|'quiet'}-${'surface'|'text'}`;
const role = (name: ColourRole) => `var(${colourVariable(name)})`;

/** One owner for effective state paint, shared by compiled CSS and React scopes. */
export function actionPaintVariables(colours: ActionColours|undefined, variables: Readonly<Record<string,string>>, theme?: ThemeRoles): Readonly<Record<PaintToken,string>> {
  const checked = theme === undefined ? undefined : colourRecord(theme,colourRoles);
  const palette = checked && Object.fromEntries(colourRoles.map(k => [colourVariable(k),hexColour(checked[k])]));
  // Only compiler-owned var() references enter this resolver; never arbitrary CSS.
  const resolve = (value: string, depth=0): string|undefined => {
    if (depth > 20 || value === 'initial') return undefined;
    const match = /^var\((--[\w-]+)(?:,(.*))?\)$/.exec(value);
    if (!match) return value;
    const next = palette?.[match[1]!] ?? variables[match[1]!];
    return (next === undefined ? undefined : resolve(next,depth+1)) ?? (match[2] === undefined ? undefined : resolve(match[2],depth+1));
  };
  const readable = (preferred: string, surface: string): string => {
    if (!theme) return preferred;
    const ink = resolve(preferred), paint = resolve(surface);
    // Quiet actions have no opaque fill; their design canvas is the page surface.
    const background = paint === 'transparent' ? theme['surface.page'] : paint;
    if (!ink || !background) throw new ColourInputError();
    if (contrastRatio(ink,background) >= 4.5) return preferred;
    // Keep a palette foreground where possible. Extreme neutrals guarantee a
    // readable result for an opaque sRGB surface even if no palette ink passes.
    const candidates = ['text.primary','text.secondary','action.primary.foreground','action.secondary.foreground','banner.foreground','accent.foreground','accent.on-subtle'] as const;
    const replacement = candidates.find(k => contrastRatio(theme[k],background) >= 4.5);
    return replacement ? role(replacement) : contrastRatio('#000000',background) >= contrastRatio('#FFFFFF',background) ? '#000000' : '#FFFFFF';
  };
  const result = {} as Record<PaintToken,string>;
  for (const variant of ['primary','secondary','quiet'] as const) {
    const custom = (state: typeof actionColourStates[number], part:'surface'|'text', fallback: string) => {
      const selected = colours?.[state]?.[variant]?.[part];
      return selected ? role(selected) : fallback;
    };
    const baseSurface = variant === 'quiet' ? 'transparent' : role(`action.${variant}.background`);
    const baseText = variant === 'quiet' ? role('text.link') : role(`action.${variant}.foreground`);
    const restSurface = custom('rest','surface',baseSurface), restText = custom('rest','text',baseText);
    const states = {
      rest: [restSurface,restText],
      hover: [custom('hover','surface',`var(--ds-action-hover-${variant}-background)`),custom('hover','text',custom('rest','text',variant === 'primary' ? baseText : `var(--ds-action-hover-${variant}-color)`))],
      pressed: [custom('pressed','surface',variant === 'primary' ? 'var(--ds-action-pressed-background)' : `var(--ds-action-pressed-${variant}-background)`),custom('pressed','text',variant === 'primary' ? baseText : `var(--ds-action-pressed-${variant}-color)`)],
      unavailable: [custom('unavailable','surface',`var(--ds-action-unavailable-${variant}-background)`),custom('unavailable','text',`var(--ds-action-unavailable-${variant}-color)`)],
      processing: [custom('processing','surface',restSurface),custom('processing','text',restText)],
    } as const;
    for (const state of actionColourStates) {
      const [surface,text] = states[state];
      result[`--ds-action-paint-${state}-${variant}-surface`] = surface;
      result[`--ds-action-paint-${state}-${variant}-text`] = readable(text,surface);
    }
  }
  return Object.freeze(result);
}
