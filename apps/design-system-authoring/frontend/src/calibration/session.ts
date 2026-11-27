import { ComparisonError, makeTrials, protocol, protocolSha256, type Channel, type Choice, type CollectionSet, type Endpoint, type Origin } from "./protocol";

export const storageKey = "kanbien.font-comparison.session.v1";
export const maximumFileBytes = 131072;
export interface Rendering {
  viewportWidth: number; viewportHeight: number; rootFontPx: number; pixelRatio: number;
  direction: "ltr" | "rtl"; paneWidths: [number, number]; sizePx: number; facesReady: true;
}
export interface Answer { trial: number; choice: Choice; rendering: Rendering }
export interface ComparisonSession {
  schema: "kanbien.font-comparison-session/v1"; protocolSha256: string;
  id: string; seed: number; endpoint: Endpoint; channel: Channel; set: CollectionSet; origin: Origin;
  answers: Answer[];
}
function record(value: unknown, keys: readonly string[]): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new ComparisonError("format");
  const r = value as Record<string, unknown>;
  if (Object.keys(r).length !== keys.length || keys.some(key => !Object.hasOwn(r, key)))
    throw new ComparisonError("format");
  return r;
}
function finite(value: unknown, minimum: number, maximum: number): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= minimum && value <= maximum;
}
export function validateSession(value: unknown): ComparisonSession {
  const s = record(value, ["schema","protocolSha256","id","seed","endpoint","channel","set","origin","answers"]);
  if (s.schema !== "kanbien.font-comparison-session/v1" || s.protocolSha256 !== protocolSha256)
    throw new ComparisonError("binding");
  if (typeof s.id !== "string" || !/^[0-9a-f]{32}$/.test(s.id) ||
    !finite(s.seed,0,0xffffffff) || !Number.isInteger(s.seed) ||
    !protocol.questions.some(question => question.id === s.endpoint) ||
    (typeof s.channel !== "string" || !["banner","reading"].includes(s.channel)) ||
    (typeof s.set !== "string" || !["calibration","reserved"].includes(s.set)) ||
    (typeof s.origin !== "string" || !["self-report","agent-test"].includes(s.origin))) throw new ComparisonError("selection");
  const trials = makeTrials(s.seed, s.set as CollectionSet);
  if (!Array.isArray(s.answers) || s.answers.length > trials.length) throw new ComparisonError("order");
  for (let index = 0; index < s.answers.length; index++) {
    const answer = record(s.answers[index], ["trial","choice","rendering"]);
    if (answer.trial !== index || typeof answer.choice !== "string" || !protocol.responseChoices.includes(answer.choice))
      throw new ComparisonError("order");
    const r = record(answer.rendering, ["viewportWidth","viewportHeight","rootFontPx","pixelRatio","direction","paneWidths","sizePx","facesReady"]);
    if (!finite(r.viewportWidth,1,20000) || !finite(r.viewportHeight,1,20000) ||
      !finite(r.rootFontPx,1,256) || !finite(r.pixelRatio,.1,16) ||
      (typeof r.direction !== "string" || !["ltr","rtl"].includes(r.direction)) || r.facesReady !== true ||
      !Array.isArray(r.paneWidths) || r.paneWidths.length !== 2 ||
      !finite(r.paneWidths[0],1,20000) || !finite(r.paneWidths[1],1,20000) ||
      Math.abs(r.paneWidths[0] - r.paneWidths[1]) > 1 ||
      !finite(r.sizePx,1,2048) || Math.abs(r.sizePx - r.rootFontPx * protocol.channels[s.channel as Channel].sizeRem) > .1)
      throw new ComparisonError("render");
  }
  // Return a detached, closed JSON value; imported objects never become live state by reference.
  return JSON.parse(JSON.stringify(s)) as ComparisonSession;
}
export function createSession(input: {id:string;seed:number;endpoint:Endpoint;channel:Channel;set:CollectionSet;origin:Origin}): ComparisonSession {
  return validateSession({schema:"kanbien.font-comparison-session/v1",protocolSha256,...input,answers:[]});
}
export function addAnswer(session: ComparisonSession, choice: Choice, rendering: Rendering): ComparisonSession {
  return validateSession({...session, answers:[...session.answers,{trial:session.answers.length,choice,rendering}]});
}
export function exportSession(session: ComparisonSession): string {
  return JSON.stringify({
    schema:"kanbien.font-comparison-export/v1", integrity:"self-reported-unverified",
    protocolSha256, protocol, session:validateSession(session),
  },null,2);
}
export function importSession(text: string): ComparisonSession {
  if (new TextEncoder().encode(text).length > maximumFileBytes) throw new ComparisonError("format");
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new ComparisonError("format"); }
  const r = record(parsed, ["schema","integrity","protocolSha256","protocol","session"]);
  if (r.schema !== "kanbien.font-comparison-export/v1" || r.integrity !== "self-reported-unverified" ||
    r.protocolSha256 !== protocolSha256 || JSON.stringify(r.protocol) !== JSON.stringify(protocol))
    throw new ComparisonError("binding");
  return validateSession(r.session);
}
export function repeatSummary(session: ComparisonSession): {agreed:number;disagreed:number;uncertain:number} {
  const trials = makeTrials(session.seed, session.set), summary = {agreed:0,disagreed:0,uncertain:0};
  for (const answer of session.answers) {
    const trial = trials[answer.trial]!;
    if (trial.repeatOf === null) continue;
    const original = session.answers[trial.repeatOf]!;
    if (answer.choice === "uncertain" || original.choice === "uncertain") { summary.uncertain++; continue; }
    const selected = (index:number,choice:Choice) => choice === "similar" ? choice : trials[index]![choice as "a" | "b"];
    if (selected(answer.trial,answer.choice) === selected(original.trial,original.choice)) summary.agreed++;
    else summary.disagreed++;
  }
  return summary;
}
export type StoragePort = Pick<Storage,"getItem" | "setItem" | "removeItem">;
export type Saved = {kind:"saved";session:ComparisonSession} | {kind:"empty" | "invalid" | "unavailable"};
export function readSaved(storage: StoragePort): Saved {
  let text: string | null;
  try { text = storage.getItem(storageKey); } catch { return {kind:"unavailable"}; }
  if (text === null) return {kind:"empty"};
  try {
    if (text.length > maximumFileBytes) return {kind:"invalid"};
    return {kind:"saved",session:validateSession(JSON.parse(text))};
  } catch { return {kind:"invalid"}; }
}
export function saveSession(storage: StoragePort, session: ComparisonSession): boolean {
  const checked = validateSession(session);
  try { storage.setItem(storageKey, JSON.stringify(checked)); return true; } catch { return false; }
}
export function discardSession(storage: StoragePort): boolean {
  try { storage.removeItem(storageKey); return true; } catch { return false; }
}
