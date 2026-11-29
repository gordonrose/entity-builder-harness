export type SpaceStep=0|1|2|3|4|5|6|7|8|9;
export const spaceMultipliers=Object.freeze([0,1,2,3,4,6,8,12,16,24] as const);
export const spacingRoleDefinitions=Object.freeze({
 surfaceInset:Object.freeze({label:'Surface inset',step:5,description:'Inside a surface, between its edge and content.'}),
 contentGap:Object.freeze({label:'Content gap',step:4,description:'Between related items in a content stack.'}),
 sectionGap:Object.freeze({label:'Section gap',step:7,description:'Between distinct sections or specimen groups.'}),
 captionGap:Object.freeze({label:'Caption gap',step:2,description:'Between an object and its caption or identifying toolbar.'}),
 controlGap:Object.freeze({label:'Control gap',step:3,description:'Between related controls or actions.'}),
} as const);
export type SpacingRole=keyof typeof spacingRoleDefinitions;
export type SpaceValue=SpaceStep|SpacingRole;
export const spacingRoles=Object.freeze(Object.keys(spacingRoleDefinitions) as SpacingRole[]);
