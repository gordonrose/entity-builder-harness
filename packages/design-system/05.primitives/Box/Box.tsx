import type {CSSProperties,HTMLAttributes} from 'react';
import {splitLayoutProps,layoutComponentDefaults,type LayoutProps} from '../../layout-primitives.js';
export interface BoxProps extends Omit<HTMLAttributes<HTMLDivElement>,'style'|'align'>,LayoutProps {}
export function Box({className,...props}:BoxProps){
 const {dom,variables,names}=splitLayoutProps(props as Record<string,unknown>);
 return <div {...dom} className={['ds-box','ds-layout-props',className].filter(Boolean).join(' ')} data-ds-layout={names} style={variables as CSSProperties}/>;
}
export function Flex({direction=layoutComponentDefaults.direction,wrap=layoutComponentDefaults.wrap,...props}:BoxProps){
 return <Box {...props} direction={direction} wrap={wrap} className={['ds-flex',props.className].filter(Boolean).join(' ')}/>;
}
export function Container({maxInlineSize=layoutComponentDefaults.containerMaximum,...props}:BoxProps){
 return <Box {...props} maxInlineSize={maxInlineSize} className={['ds-container',props.className].filter(Boolean).join(' ')}/>;
}
export function Section({paddingBlock=layoutComponentDefaults.sectionPadding,className,...props}:BoxProps){
 const {dom,variables,names}=splitLayoutProps({...props,paddingBlock} as Record<string,unknown>);
 return <section {...dom} className={['ds-section','ds-layout-props',className].filter(Boolean).join(' ')} data-ds-layout={names} style={variables as CSSProperties}/>;
}
