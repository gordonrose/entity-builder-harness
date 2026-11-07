<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.typography-v1
version: 1
status: active
created_on: "2026-11-02"
updated_on: "2026-11-04"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, architecture, frontend]
kind: standard
purpose: Define configurable typography roles and shared native text and list behaviour.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Typography foundations v1

Retained contract reference for the original slice. Current implementation work
uses [typography v2](typography-foundations.v2.md), which explicitly migrates the
local configurations rather than changing these original v1 bounds in place.

## Ownership and configuration

Typography is a versioned subset, independent of layout values. Registry v2
requires layout v1 and typography v1 for every design. Registry v1 was an
unpublished layout-only contract; migrate both local entries atomically rather
than silently adding required fields under the same schema version.

Foundation typography tokens contain bounded raw values. Shared semantic tokens
name text roles and select foundation values; each design overrides semantic
roles only. The typography resolver independently checks each design and emits
a complete scoped variable set alongside layout variables. Native components
and their styling recipe do not import raw JSON or branch on a design ID.
No additional builder token file is needed for a direct role-to-variable mapping.

Roles: title, subtitle, eyebrow, heading-1 through heading-6, paragraph, code,
quote, caption and helper. Each role has font size, weight, line height and
following block space. Shared body/heading/code families, eyebrow tracking/case,
quote style and list/quote/code spacing complete the subset. Exact serialization,
required names and field explanations belong to the code-owned schema and its guide.

Font size: 0.75..6rem; role space: 0..3rem; weights: integer multiples of 100
from 100..900; line height: 1..2.5 (paragraph/quote at least 1.4); tracking:
0..0.2em. List indent: 0.5..3rem; item gap: 0..1rem; quote/code padding:
0..2rem. Families are closed system-sans/system-serif/system-mono selections,
not arbitrary CSS. Eyebrow case is none/uppercase; quote style normal/italic.
Reject unknown roles/types, incomplete profiles, unit/type mismatches, unsafe
CSS, cycles, missing aliases and depth above the shared 64-node bound.
Foundation aliases stay within typography foundation; semantic aliases cannot
depend on layout or private container construction.

Typography inherits text colour and paints no page background. No font downloads,
colour/mode tokens, product copy, tenant persistence or contrast certification are
introduced. Initial choices are review fixtures, not approved typography baselines.

## Native public API and shared behaviour

- Heading requires a native level 1..6; its optional visual variant can be title
  or a heading role. The default matches its native level. Visual size does not
  choose document outline. Product pages own their meaningful heading hierarchy.
- Text renders a paragraph with paragraph/subtitle/eyebrow/caption/helper intent.
  Caption is a visual role, not a substitute for a native figcaption wrapper.
  Helper text needs an app-owned id/aria-describedby relationship where relevant.
- Code renders escaped inline code, or a labelled keyboard-focusable pre/code
  region for block content. Block code owns deliberate local horizontal scrolling;
  global clipping must not hide layout failures.
- Quote renders a native blockquote. Optional cite is native citation metadata,
  not an automatically generated attribution or announcement.
- List and ListItem render native ul/ol and li. Ordered start is a positive safe
  integer. Unordered lists cannot accept ordered-only options.
  Consecutive same-kind nesting repeats unordered markers every four levels:
  disc, circle, square, hollow square; ordered markers every three:
  decimal, lower-alpha, lower-roman. Changing list kind starts its own cycle.
  Root/adjacent lists reset; design selection does not alter these semantics.
- List depth is structural React context, not a per-design setting. Native
  counters own numbering; CSS owns marker appearance. A per-list containing
  region allows narrow nested lists to use inside markers/reduced indentation
  without losing native list relationships. Logical spacing supports RTL.

Public props are closed intent selections with native attributes, excluding
arbitrary style overrides and unrestricted polymorphic tags. Safe closed errors
reject invalid unchecked variant, level, code or list inputs without echoing
raw content. Types and runtime consumers both need negative proof.

## Proof and review

Prove schema/default/override/alias behaviour and complete generation; native
tags, rejected props and list depth/reset behaviour; public type contracts and
browser/package boundaries. Render both designs at 320/768/1440 widths and
inside existing single/equal-column/sidebar compositions. Check long content,
nested markers through two full cycles, native numbering/start, nested scopes,
RTL, font enlargement, local code scrolling and same-DOM design switching.
Deterministic screenshots are candidates until reviewed; layout acceptance does
not approve this new typography. Do not claim screen-reader or cross-browser
certification from Chromium DOM/geometry tests.

The existing implementation workflow, configuration standard and
[tracker](../plans/implementation/typography-foundations-v1.md) own sequencing,
current diagnostic-exception availability and actual verification evidence.
