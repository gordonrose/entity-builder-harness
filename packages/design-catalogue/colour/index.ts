import {resolveColours,ColourInputError,type ColourSelection,type ResolvedColours,type ColourTheme} from "@kanbien/design-system/colour";
import {colourCatalogue} from "../01.tokens/generated/colour-recipes.js";
import {compileColourThemePolicy} from "../01.tokens/schema/colour-themes.schema.js";
export {colourCatalogue};
export type {ColourRecipe,ColourDirection} from "../01.tokens/schema/colour-catalogue.schema.js";
export type ResolvedColourSelection=ResolvedColours&{readonly recipe:{readonly id:string;readonly version:number;readonly direction:string}};
export function availableColourThemes(directionId:string,recipeId:string):readonly ColourTheme[]{
 const direction=colourCatalogue.directions.find(d=>d.direction===directionId),recipe=direction?.recipes.find(r=>r.id===recipeId);
 if(!direction||!recipe)throw new ColourInputError();
 return direction.themeSet&&"schema"in recipe.policy&&recipe.policy.schema==="kanbien.colour-policy/v4"?(direction.themeSet.desert?["light","dark","desert"]:["light","dark"]):["light"];
}
export function resolveColourSelection(directionId:string,recipeId:string,selection:ColourSelection):ResolvedColourSelection {
  const direction=colourCatalogue.directions.find(v=>v.direction===directionId);
  const recipe=direction?.recipes.find(v=>v.id===recipeId);
  if(!direction||!recipe)throw new ColourInputError();
  if(!availableColourThemes(directionId,recipeId).includes(selection.theme))throw new ColourInputError();
  const policy=selection.theme!=="light"&&direction.themeSet&&"schema"in recipe.policy&&recipe.policy.schema==="kanbien.colour-policy/v4"?compileColourThemePolicy(recipe.policy,direction.themeSet,!!direction.themeSet.desert):recipe.policy;
  return {...resolveColours(selection,policy),recipe:{id:recipe.id,version:recipe.version,direction:direction.direction}};
}

export {colourways} from "../01.tokens/generated/colourways.js";

// Retained public compatibility; independent colour tooling has one owner.
export * from '@kanbien/colour-catalogue';
