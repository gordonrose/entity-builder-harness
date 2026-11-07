// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.ownership.policy-test
//   version: 1
//   status: active
//   created_on: "2026-11-07"
//   updated_on: "2026-11-07"
//   layer: 03.product
//   domain: product-design-composition
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Prove ownership guards reject forbidden dependency and chrome fixtures.
//   portability: {class: source-only, targets: []}
//   effects: [read-only]
//   used_by:
//   - id: product.design.check.ownership
//     path: scripts/03.product/design/ownership/check.mjs
import test from 'node:test';import assert from 'node:assert/strict';
import {sourceImports,sourceViolations,chromeViolations} from './policy.mjs';
test('AST discovery ignores comments and detects import/export/dynamic/require forms',()=>{
 assert.deepEqual(sourceImports('// import x from "bad";\nimport {Text} from "@kanbien/design-system";export {x} from "./x";import("bad");require(variable);'),['@kanbien/design-system','./x','bad',null]);
});
test('negative shared fixtures reject catalogue, app, product, Node, build and computed dependencies',()=>{
 for(const source of ['import x from "@kanbien/design-catalogue";','export * from "@kanbien/app-example";','import("@kanbien/product-example/browser");','import fs from "node:fs";','import x from "../02.resolvers/x.js";','import(variable);'])
  assert.ok(sourceViolations('shared','packages/design-system/04.providers/Fixture.tsx',source).length,source);
 assert.deepEqual(sourceViolations('shared','packages/design-system/04.providers/Fixture.tsx','import {useState} from "react";import {x} from "../registry.js";'),[]);
});
test('negative brochure fixtures reject catalogue, product roots, compiler and relative escapes',()=>{
 for(const specifier of ['@kanbien/design-catalogue','@kanbien/product-kanbien-platform','@kanbien/design-system/compiler','../../../products/kanbien-platform/src/index.ts'])
  assert.ok(sourceViolations('brochure','apps/design-system-brochure/src/Fixture.tsx',`import x from "${specifier}";`).length);
 assert.deepEqual(sourceViolations('brochure','apps/design-system-brochure/src/Fixture.tsx','import {Text} from "@kanbien/design-system";'),[]);
});
test('chrome fixtures reject specimen token/selector overrides but permit isolated app styling',()=>{
 for(const value of ['.brochure-content{--ds-typography-title-font-size:1px}','.ds-type{font-size:1px}','[data-ds-design]{display:none}','@import "catalogue.css";'])assert.ok(chromeViolations(value).length);
 assert.deepEqual(chromeViolations('.brochure-settings select{font:inherit;padding:1rem}'),[]);
});
test('product bootstraps reject app private paths and production catalogue imports; manifests stay browser-free',()=>{
 assert.ok(sourceViolations('product','products/kanbien-platform/frontend/main.tsx','import x from "../../../../apps/example/src/private";').length);
 assert.ok(sourceViolations('product','products/kanbien-platform/frontend/main.tsx','import x from "@kanbien/design-catalogue";').length);
 assert.ok(sourceViolations('manifest','apps/example/src/app.manifest.ts','import x from "./Browser";').length);
 assert.deepEqual(sourceViolations('manifest','apps/example/src/app.manifest.ts','import {defineFrontendApp} from "@kanbien/platform-contracts/frontend";'),[]);
});
