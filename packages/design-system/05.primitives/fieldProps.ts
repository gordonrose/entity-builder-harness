import {LayoutInputError} from '../validation.js';

/** Internal native escape guard shared by text and selection primitives. */
export function checkFieldProps(props:object,extra:readonly string[]=[]){
 if(['style','dangerouslySetInnerHTML','children',...extra].some(k=>Object.hasOwn(props,k)))throw new LayoutInputError('fields.props');
}
