import {artDirection,typographyCalibrations,fontAssets,fontPersonality,fontProfiles,personalityEndpoints,selectFontCandidates,type BundledFontId,type PersonalityRole} from '@kanbien/design-catalogue';
import type {TypographyRole} from '@kanbien/design-system';

export interface RoleFontExperiment {
 id:BundledFontId;family:string;cssFamily:string;weight:number;style:'normal'|'italic';restricted:boolean;reason:string;
}
export type EditableRole=Exclude<TypographyRole,'code'>;
export type Experiments=Partial<Record<EditableRole,RoleFontExperiment>>;
export const savedFontRoles=['banner','title','subtitle','eyebrow','paragraph','quote','caption','helper','heading-1'] as const;
export type SavedFontRole=typeof savedFontRoles[number];
export function eligibilityRole(role:EditableRole):PersonalityRole {
 return role==='banner'?role:role==='title'||role.startsWith('heading-')?'heading':
  ['eyebrow','caption','helper'].includes(role)?'interface':'reading';
}
/** Same admission rules for arrow navigation and restoration of a saved choice. */
export function eligibleRoleFonts(direction:string,role:PersonalityRole,startingFont:string,conditioned:boolean):RoleFontExperiment[] {
 const registered=typographyCalibrations.find(reference=>reference.id===direction);
 const reference=artDirection.references.find(reference=>reference.id===direction);
 const active=personalityEndpoints.filter(endpoint=>reference&&Object.values(reference.spectra).includes(endpoint));
 const neutral=registered?.id==='neutral',endpoint=active[0];
 const neutralFonts=new Set<string>(registered?.pairings.map(pairing=>pairing.roles[role].font));
 const result=selectFontCandidates(fontPersonality,fontAssets,{endpoint:endpoint??'conventional',role,
  minimumFit:neutral?0:75,includeRestrictedDisplay:role==='banner'&&conditioned});
 const candidates=result.ok&&registered&&(neutral||active.length===1)?result.candidates.filter(font=>font.id!==startingFont&&(!neutral||neutralFonts.has(font.id))):[];
 if(neutral)candidates.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 return candidates.flatMap(candidate=>{
  const asset=fontAssets.find(font=>font.id===candidate.id),profile=fontProfiles.find(font=>font.id===candidate.id);
  return asset&&profile?[{id:asset.id,family:asset.family,cssFamily:profile.cssFamily,weight:candidate.instance.weight,
   style:candidate.instance.style,restricted:candidate.roleStatus==='restricted',reason:candidate.roleReason}]:[];
 });
}
/** Only reconstructed registered choices enter this preview-only style scope. */
export function typographyExperimentStyles(experiments:Experiments):Record<string,string|number> {
 const styles:Record<string,string|number>={};
 for(const [role,font]of Object.entries(experiments)){
  const prefix='--ds-typography-'+role+'-';
  styles[prefix+'font-family']=font.cssFamily;styles[prefix+'font-weight']=font.weight;
  styles[prefix+'font-style']=font.style;styles[prefix+'letter-spacing']='0em';
 }
 return styles;
}
