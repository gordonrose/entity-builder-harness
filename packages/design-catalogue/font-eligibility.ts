import type { FontPersonalityEntry, PersonalityAsset, PersonalityRole } from "./font-personality.types.js";

// Inputs are the validated/generated collection and its registered native assets.
// A supported instance is not approval of other weights/styles or other contexts.
export function supportsAssessedRole(
  assessment: FontPersonalityEntry["assessment"], asset: PersonalityAsset | undefined,
  role: PersonalityRole, requested?: { weight: number; style: string; usage?: "short-large-display" },
): boolean {
  if (!assessment || !asset || assessment.state !== "reviewed" || !assessment.review ||
    !assessment.evaluatedRoles.includes(role)) return false;
  const status = assessment.roles[role].status;
  if (status !== "supported" && !(status === "restricted" && role === "banner" &&
    requested?.usage === "short-large-display")) return false;
  const instance = assessment.instance;
  return (!requested || requested.weight === instance.weight && requested.style === instance.style) &&
    instance.version === asset.version && asset.weights.includes(instance.weight) && asset.styles.includes(instance.style) &&
    asset.faces.some(face => face.style === instance.style && instance.weight >= face.minimumWeight &&
      instance.weight <= face.maximumWeight && face.sha256 === instance.sha256);
}
