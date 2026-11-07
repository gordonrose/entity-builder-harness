import { personalityEndpoints, type FontPersonality, type FontPersonalityEntry, type PersonalityAsset,
  type PersonalityEndpoint, type PersonalityRole } from "../../font-personality.types.js";
import { supportsAssessedRole } from "../../font-eligibility.js";

export interface FontCandidateQuery {
  endpoint: PersonalityEndpoint;
  role: PersonalityRole;
  minimumFit?: 0 | 25 | 50 | 75 | 100;
  includeRestrictedDisplay?: boolean;
}
type Assessment = NonNullable<FontPersonalityEntry["assessment"]>;
export interface FontCandidate {
  id: string;
  instance: Assessment["instance"];
  match: Assessment["matches"][PersonalityEndpoint];
  roleReason: string;
  roleStatus: "supported" | "restricted";
  otherMatches: readonly { endpoint: PersonalityEndpoint; match: Assessment["matches"][PersonalityEndpoint] }[];
}
export type FontCandidateResult =
  | { ok: false; error: { code: "candidates.query" } }
  | { ok: true; query: Required<FontCandidateQuery>; considered: number; eligible: number; candidates: readonly FontCandidate[] };

/** Query validated generated inputs; does not validate raw sources, load fonts or compose recipes. */
export function selectFontCandidates(collection: FontPersonality, assets: readonly PersonalityAsset[], request: unknown): FontCandidateResult {
  const invalid = (): FontCandidateResult => ({ok:false,error:{code:"candidates.query"}});
  if (!request || typeof request !== "object" || Array.isArray(request)) return invalid();
  const value = request as Record<string, unknown>;
  if (!Object.hasOwn(value,"endpoint") || !Object.hasOwn(value,"role") ||
    Object.keys(value).some(key => !["endpoint","role","minimumFit","includeRestrictedDisplay"].includes(key)) ||
    !(personalityEndpoints as readonly unknown[]).includes(value.endpoint) ||
    typeof value.role !== "string" || !["banner","heading","reading","interface"].includes(value.role) ||
    value.minimumFit !== undefined && ![0,25,50,75,100].includes(value.minimumFit as number) ||
    value.includeRestrictedDisplay !== undefined && typeof value.includeRestrictedDisplay !== "boolean" ||
    value.includeRestrictedDisplay === true && value.role !== "banner") return invalid();
  const query = {endpoint:value.endpoint,role:value.role,minimumFit:value.minimumFit ?? 75,
    includeRestrictedDisplay:value.includeRestrictedDisplay ?? false} as Required<FontCandidateQuery>;
  const candidates: FontCandidate[] = [];
  let eligible = 0;
  for (const entry of collection.fonts) {
    const assessment = entry.assessment;
    const requested = assessment && query.includeRestrictedDisplay ? {...assessment.instance,usage:"short-large-display" as const} : undefined;
    if (!supportsAssessedRole(assessment,assets.find(asset => asset.id === entry.id),query.role,requested) || !assessment) continue;
    eligible++;
    const match = assessment.matches[query.endpoint];
    if (match.score === null || match.score < query.minimumFit) continue;
    candidates.push({id:entry.id,instance:assessment.instance,match,roleReason:assessment.roles[query.role].reason,
      roleStatus:assessment.roles[query.role].status as "supported" | "restricted",
      otherMatches:personalityEndpoints.filter(endpoint => endpoint !== query.endpoint)
        .map(endpoint => ({endpoint,match:assessment.matches[endpoint]}))});
  }
  candidates.sort((a,b) => b.match.score! - a.match.score! || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return {ok:true,query,considered:collection.fonts.length,eligible,candidates};
}
