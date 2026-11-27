import {test,expect} from "@playwright/test";
import {createSession,storageKey} from "../src/calibration/session";

test("removed comparison view is absent and old links retain valid pairing parameters",async({page})=>{
 await page.goto("/typography?view=compare&direction=playful&pairing=playful--alternate");
 const view=page.getByLabel("Typography view",{exact:true});
 await expect(view).toHaveValue("pairings");
 expect(await view.locator("option").evaluateAll(options=>options.map(option=>option.getAttribute("value")))).toEqual(["pairings","candidates","fonts"]);
 await expect(page.getByRole("region",{name:"Anonymous font comparisons"})).toHaveCount(0);
 await expect(page.getByRole("heading",{name:"Compare the voice"})).toHaveCount(0);
 await expect(page.getByLabel("Reference direction",{exact:true})).toHaveValue("playful");
 await expect(page.getByTestId("typography-sheet")).toHaveAttribute("data-ds-calibration","playful--alternate");
 await expect(page.getByTestId("workbench-font-status")).toHaveAttribute("data-font-load-state","ready");
});

const saved=JSON.stringify(createSession({id:"a".repeat(32),seed:42,endpoint:"playful",channel:"banner",set:"reserved",origin:"agent-test"}));
for(const [label,value]of [["valid",saved],["malformed","{SENSITIVE_CANARY"]] as const)
 test("removed page never accesses "+label+" legacy responses while switching current views",async({page})=>{
  const errors:string[]=[];page.on("pageerror",error=>errors.push(error.message));
  await page.addInitScript(({key,value})=>{
   localStorage.setItem(key,value);localStorage.setItem("unrelated-session","keep");
   (window as any).readComparisonStorage=Storage.prototype.getItem.bind(localStorage);
   (window as any).comparisonStorageCalls=[];
   for(const method of ["getItem","setItem","removeItem","clear"]){
    const original=(Storage.prototype as any)[method];
    (Storage.prototype as any)[method]=function(...args:unknown[]){
     if(args[0]===key||method==="clear")(window as any).comparisonStorageCalls.push(method);
     return original.apply(this,args);
    };
   }
  },{key:storageKey,value});
  await page.goto("/typography?view=compare");
  await expect(page.getByTestId("typography-sheet")).toBeVisible();
  const view=page.getByLabel("Typography view",{exact:true});
  await view.selectOption("fonts");await expect(page.getByLabel("Assessment font",{exact:true})).toBeVisible();
  await view.selectOption("candidates");await expect(page.getByTestId("candidate-coverage")).toBeVisible();
  await view.selectOption("pairings");await page.getByRole("button",{name:"Next Banner font",exact:true}).click();
  const storage=await page.evaluate(key=>({calls:(window as any).comparisonStorageCalls,
   saved:(window as any).readComparisonStorage(key),other:(window as any).readComparisonStorage("unrelated-session")}),storageKey);
  expect(storage).toEqual({calls:[],saved:value,other:"keep"});expect(errors).toEqual([]);
 });
