import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {fontAssets,artDirection} from "@kanbien/design-catalogue";

import {ComparisonError,makeTrials,protocol,protocolCompatible,protocolSha256} from "../src/calibration/protocol";
import {addAnswer,createSession,validateSession,exportSession,importSession,repeatSummary,readSaved,saveSession,discardSession,storageKey,maximumFileBytes,type Rendering,type StoragePort} from "../src/calibration/session";

const rendering: Rendering = {viewportWidth:1440,viewportHeight:1000,rootFontPx:16,pixelRatio:1,direction:"ltr",paneWidths:[500,500],sizePx:64,facesReady:true};
const fresh = (set:"calibration"|"reserved"="calibration") => createSession({id:"a".repeat(32),seed:42,endpoint:"playful",channel:"banner",set,origin:"agent-test"});
function rejects(action:()=>unknown,code?:string) {
  assert.throws(action,error=>error instanceof ComparisonError && (!code || error.code===code) && !error.message.includes("SENSITIVE_CANARY"));
}
function memory(initial?:string) {
  const values=new Map<string,string>(initial===undefined?[]:[[storageKey,initial]]);
  values.set("unrelated-key","keep");
  const store:StoragePort={getItem:key=>values.get(key)??null,setItem:(key,value)=>{values.set(key,value)},removeItem:key=>{values.delete(key)}};
  return {values,store};
}
test("protocol is frozen, complete and independent from authored fit values",()=>{
  assert.equal(createHash("sha256").update(JSON.stringify(protocol)).digest("hex"),protocolSha256);
  assert.equal(protocol.id,"kanbien.font-comparison/v1");
  assert.equal(Object.isFrozen(protocol.fonts[0]),true);
  // Frozen v1 predates the three genre/setting axes; their addition must not
  // silently change the protocol or invalidate saved v1 sessions.
  const endpoints=["conventional","disruptive","rational","emotional","minimalist","maximalist",
    "authoritative","approachable","historical","futuristic","serious","playful"];
  assert.deepEqual(protocol.questions.map(q=>q.id),endpoints);
  const currentEndpoints=artDirection.axes.flatMap(axis=>[axis.positions[0]!.id,axis.positions[4]!.id]);
  assert.ok(endpoints.every(endpoint=>currentEndpoints.includes(endpoint as typeof currentEndpoints[number])));
  assert.equal(protocol.fonts.length,9);
  assert.equal(new Set(protocol.fonts.map(f=>f.id)).size,9);
  assert.equal(protocol.fonts.filter(f=>f.set==="calibration").length,6);
  assert.equal(protocol.fonts.filter(f=>f.set==="reserved").length,3);
  assert.deepEqual(Object.keys(protocol.channels),["banner","reading"]);
  assert.ok(protocol.questions.every(q=>q.prompt.length>20));
  assert.ok(!JSON.stringify(protocol).includes("assessorConfidence"));
});
test("exact installed versions, families and normal-400 asset hashes gate collection",()=>{
  assert.equal(protocolCompatible(),true);
  for(const mutate of [
    (fonts:any[])=>{fonts.splice(fonts.findIndex(f=>f.id==="oi"),1)},
    (fonts:any[])=>{fonts.find(f=>f.id==="oi").version="wrong"},
    (fonts:any[])=>{fonts.find(f=>f.id==="oi").family="wrong"},
    (fonts:any[])=>{fonts.find(f=>f.id==="oi").faces[0].sha256="0".repeat(64)},
    (fonts:any[])=>{fonts.find(f=>f.id==="oi").faces[0].minimumWeight=700},
  ]){const altered:any[]=structuredClone(fontAssets) as any;mutate(altered);assert.equal(protocolCompatible(altered),false);}
});
test("seeded complete pairs balance A/B exposure, separate families and mirror two repeats",()=>{
  const copyVariants=new Set();
  for(const set of ["calibration","reserved"] as const) for(let seed=0;seed<100;seed++){
    const trials=makeTrials(seed,set),n=set==="calibration"?6:3,originals=trials.filter(t=>t.repeatOf===null);
    assert.deepEqual(trials,makeTrials(seed,set));assert.equal(trials.length,n*(n-1)/2+2);
    assert.equal(new Set(originals.map(t=>[t.a,t.b].sort().join("/"))).size,originals.length);
    const exposures=new Map<string,{a:number;b:number}>();
    originals.forEach(t=>{assert.notEqual(t.a,t.b);copyVariants.add(t.copy);
      for(const id of [t.a,t.b])assert.equal(protocol.fonts.find(f=>f.id===id)!.set,set);
      for(const side of ["a","b"] as const){const id=t[side],counts=exposures.get(id)??{a:0,b:0};counts[side]++;exposures.set(id,counts);}
    });
    for(const counts of exposures.values()){assert.equal(counts.a+counts.b,n-1);assert.ok(Math.abs(counts.a-counts.b)<=1);}
    for(const repeat of trials.filter(t=>t.repeatOf!==null)){const original=trials[repeat.repeatOf!]!;
      assert.equal(repeat.a,original.b);assert.equal(repeat.b,original.a);assert.equal(repeat.copy,original.copy);assert.ok(repeat.index>=originals.length);}
  }
  assert.equal(copyVariants.size,2);
  assert.notDeepEqual(makeTrials(1,"calibration"),makeTrials(2,"calibration"));
  rejects(()=>makeTrials(-1,"calibration"));rejects(()=>makeTrials(NaN,"calibration"));
});
test("responses are ordered, closed and bound to actual declared rendering scope",()=>{
  const session=addAnswer(fresh(),"uncertain",rendering);assert.equal(session.answers[0]!.choice,"uncertain");
  assert.equal(fresh().answers.length,0);
  for(const mutate of [
    (s:any)=>{s.extra="SENSITIVE_CANARY"},(s:any)=>{delete s.seed},
    (s:any)=>{s.protocolSha256="wrong"},(s:any)=>{s.endpoint="SENSITIVE_CANARY"},
    (s:any)=>{s.channel="other"},(s:any)=>{s.channel={toString:()=>"banner"}},(s:any)=>{s.set="other"},(s:any)=>{s.origin="verified-human"},
    (s:any)=>{s.seed=Infinity},(s:any)=>{s.seed=.5},(s:any)=>{s.id="email@example.invalid"},
    (s:any)=>{s.answers[0].trial=1},(s:any)=>{s.answers[0].choice=null},
    (s:any)=>{s.answers[0].rendering.facesReady=false},(s:any)=>{s.answers[0].rendering.sizePx=16},
    (s:any)=>{s.answers[0].rendering.rootFontPx=NaN},(s:any)=>{s.answers[0].rendering.paneWidths=[500,300]},
    (s:any)=>{s.answers[0].rendering.direction="other"},(s:any)=>{s.answers[0].rendering.extra="SENSITIVE_CANARY"},
    (s:any)=>{s.answers=new Array(1)},(s:any)=>{s.answers[0].rendering.paneWidths=new Array(2)},
  ]){const invalid=structuredClone(session);mutate(invalid);rejects(()=>validateSession(invalid));}
  const reading=createSession({...fresh(),channel:"reading"});
  rejects(()=>addAnswer(reading,"a",rendering),"render");
  assert.equal(addAnswer(reading,"similar",{...rendering,sizePx:16}).answers.length,1);
  assert.equal(addAnswer(fresh(),"b",{...rendering,rootFontPx:32,sizePx:128}).answers.length,1);
});
test("bounded export/import preserves evidence without accepting stale or tampered bindings",()=>{
  const session=addAnswer(fresh(),"similar",rendering),text=exportSession(session);
  assert.deepEqual(importSession(text),session);
  const raw=JSON.parse(text);assert.equal(raw.integrity,"self-reported-unverified");assert.equal(raw.session.origin,"agent-test");
  for(const mutate of [
    (r:any)=>{r.protocol.fonts[0].sha256="wrong"},
    (r:any)=>{r.protocol.questions[0].prompt="different"},
    (r:any)=>{r.protocolSha256="wrong"},
    (r:any)=>{r.schema="other"},
    (r:any)=>{r.session.answers[0].trial=9},
    (r:any)=>{r.integrity="empirically-validated"},
  ]){const bad=JSON.parse(text);mutate(bad);rejects(()=>importSession(JSON.stringify(bad)));}
  rejects(()=>importSession("{SENSITIVE_CANARY"));rejects(()=>importSession(" ".repeat(maximumFileBytes+1)));
  let full=fresh("reserved");for(const _ of makeTrials(full.seed,full.set))full=addAnswer(full,"a",rendering);
  rejects(()=>addAnswer(full,"a",rendering),"order");
});
test("repeats compare selected identities, keep similar/uncertain distinct and never exclude",()=>{
  const original=fresh("reserved"),trials=makeTrials(original.seed,original.set);
  let session=original;
  for(const trial of trials)session=addAnswer(session,trial.repeatOf===null?"a":"b",rendering);
  assert.deepEqual(repeatSummary(session),{agreed:2,disagreed:0,uncertain:0});
  const disagree=structuredClone(session);disagree.answers.at(-1)!.choice="a";
  assert.deepEqual(repeatSummary(disagree),{agreed:1,disagreed:1,uncertain:0});assert.equal(disagree.answers.length,5);
  const uncertain=structuredClone(session);uncertain.answers.at(-1)!.choice="uncertain";
  assert.deepEqual(repeatSummary(uncertain),{agreed:1,disagreed:0,uncertain:1});
});
test("missing, corrupt, inaccessible and failed storage remain distinguishable and never clear unrelated data",()=>{
  const {store,values}=memory();assert.deepEqual(readSaved(store),{kind:"empty"});
  assert.equal(saveSession(store,fresh()),true);assert.deepEqual(readSaved(store),{kind:"saved",session:fresh()});
  assert.equal(discardSession(store),true);assert.equal(values.get("unrelated-key"),"keep");
  const invalid=memory("{SENSITIVE_CANARY");assert.deepEqual(readSaved(invalid.store),{kind:"invalid"});assert.equal(invalid.values.get(storageKey),"{SENSITIVE_CANARY");
  const unavailable:StoragePort={getItem:()=>{throw Error("SENSITIVE_CANARY")},setItem:()=>{throw Error("SENSITIVE_CANARY")},removeItem:()=>{throw Error("SENSITIVE_CANARY")}};
  assert.deepEqual(readSaved(unavailable),{kind:"unavailable"});assert.equal(saveSession(unavailable,fresh()),false);assert.equal(discardSession(unavailable),false);
  const existing=memory(JSON.stringify(fresh()));const blocked:StoragePort={...existing.store,setItem:()=>{throw Error("quota")}};
  const updated=addAnswer(fresh(),"a",rendering);assert.equal(saveSession(blocked,updated),false);assert.equal(updated.answers.length,1);assert.equal(JSON.parse(existing.values.get(storageKey)!).answers.length,0);
});
