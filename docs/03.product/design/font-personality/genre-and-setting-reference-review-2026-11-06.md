<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.genre-and-setting-references-2026-11-06
version: 1
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual contrasting specimens and source-informed reference choices for six proposed genre and setting endpoints.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.genre-and-setting-spectra-v1
  path: .agentic/03.product/design/standards/genre-and-setting-spectra.v1.md
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# Fantasy, sci-fi, horror, romantic, rural and urban references

Agent review: Codex, 2026-11-06. These are proposed visual references for the
[definition draft](../../../../.agentic/03.product/design/standards/genre-and-setting-spectra.v1.md),
not six new canonical font scores, approved coordinated pairings or audience data.
All 240 current assessments still cover the existing twelve endpoints. The
[tracker](../../../../.agentic/03.product/design/plans/implementation/brand-art-direction-v1.md)
keeps the later eighteen-endpoint migration separate.

## Review the contrasts

The pictures below are the existing actual normal-400 specimen captures, not
newly manufactured examples. Their typography has not been recoloured or altered
to manufacture a genre. Follow the alternate/changed-copy links to compare
different constructions. The six comparison families are counterexamples, not
automatic zero-fit judgments on endpoints that have not yet been assessed.

| Proposed direction | Lead reference | Alternate / boundary | Main comparison |
| --- | --- | --- | --- |
| Fantasy | Uncial Antiqua: manuscript lore. | MedievalSharp: cut-stone lore. | Cinzel: historical/classical without the same manuscript-world cue. |
| Sci-fi | Orbitron: speculative space signage. | Bruno Ace: broad machine identity. | Inter: contemporary screen text without a fictional technological world. |
| Horror | Nosifer: dripping threat. | Creepster: cartoon-horror distortion. | Kablammo: overt graphic play without the same threatening silhouette. |
| Romantic | Pinyon Script: ceremonial lyricism. | Parisienne: looser intimate gesture. | Caveat: personal casual notes, not automatically romantic calligraphy. |
| Rural | Rye: American-West/country-poster association. | Sancreek: boundary; wood-poster ornament alone is not enough. | Courier Prime: old/typewriter character without a country-lettering reference. |
| Urban | Bungee: compact metropolitan signs. | Londrina Solid: informal city-street lettering. | Urbanist: quiet geometry, not proof of urban fit from the name. |

### Fantasy — manuscript and inscriptional routes

![Uncial Antiqua, actual normal-400 five-role specimen](evidence/uncial-antiqua-pass-1.png)

Visible cue: bowed uncial forms and distinctive capitals make Uncial Antiqua's
words resemble manuscript lore. MedievalSharp has narrower angular strokes and
cut-looking terminals, giving a rough inscriptional route. Cinzel instead has
controlled monumental capitals: old-world chronology does not itself supply the
same imagined-lore signal. Both fantasy candidates retain their character in
the changed neutral copy, without words about spells or kingdoms.

Source facts, reviewed 2026-11-06: the
[Uncial Antiqua author description](https://raw.githubusercontent.com/google/fonts/main/ofl/uncialantiqua/DESCRIPTION.en_us.html)
identifies uncial/half-uncial construction; the
[MedievalSharp author description](https://raw.githubusercontent.com/google/fonts/main/ofl/medievalsharp/DESCRIPTION.en_us.html)
describes Gothic-derived lettering made for stone inscriptions. Fantasy is our
proposed interpretation, not an author-proved genre label.

Decision: retain both as distinct fantasy reference candidates, qualified by
their manuscript/European inscriptional vocabulary. This does not define every
fantasy world as medieval or historical. Existing short/large display and
reading/interface limits remain; no new companion pairing is approved.

Compare [MedievalSharp baseline](evidence/medievalsharp-pass-1.png),
[Uncial Antiqua changed copy](evidence/uncial-antiqua-pass-2.png),
[MedievalSharp changed copy](evidence/medievalsharp-pass-2.png),
[Cinzel baseline](evidence/cinzel-pass-1.png) and
[Cinzel changed copy](evidence/cinzel-pass-2.png).
Live inspection: [Uncial Antiqua](http://localhost:5185/typography?view=fonts&font=uncial-antiqua)
or [MedievalSharp](http://localhost:5185/typography?view=fonts&font=medievalsharp).

### Sci-fi — squared systems and tubular machines

![Orbitron, actual normal-400 five-role specimen](evidence/orbitron-pass-1.png)

Visible cue: Orbitron's squared bowls, clipped joins and constructed crossbars
suggest a deliberately engineered alphabet. Bruno Ace is wider and rounder,
with flat tubular shoulders and machine-logo joins. Inter's regular curves and
familiar small-text rhythm provide a genuinely quieter comparison. These are
not differences established merely by calling one font modern.

Source facts: the
[Orbitron author description](https://raw.githubusercontent.com/google/fonts/main/ofl/orbitron/DESCRIPTION.en_us.html)
explicitly discusses science-fiction display use; the
[Bruno Ace author description](https://raw.githubusercontent.com/google/fonts/main/ofl/brunoace/DESCRIPTION.en_us.html)
identifies automotive-logo inspiration and broad techno-geometric proportions.
Our sci-fi reading of Bruno Ace is an inference from those visible constructions,
not a claim that automotive identity is always science fiction.

Decision: retain both, with Orbitron the more explicit narrative reference.
Distinguish retrofuturist forms from a font's actual release date. No copied
Futuristic score, approval of long technical prose, or control-face recommendation.

Compare [Bruno Ace baseline](evidence/bruno-ace-pass-1.png),
[Orbitron changed copy](evidence/orbitron-pass-2.png),
[Bruno Ace changed copy](evidence/bruno-ace-pass-2.png),
[Inter baseline](evidence/inter-pass-1.png) and
[Inter changed copy](evidence/inter-pass-2.png).
Live inspection: [Orbitron](http://localhost:5185/typography?view=fonts&font=orbitron)
or [Bruno Ace](http://localhost:5185/typography?view=fonts&font=bruno-ace).

### Horror — dripping menace and cartoon fear

![Nosifer, actual normal-400 five-role specimen](evidence/nosifer-pass-1.png)

Visible cue: Nosifer's pointed heavy capitals and long hanging drips turn the
same friendly neutral words into threatening poster shapes. Creepster is narrower,
more uneven and rougher, with cartoon-horror deformation rather than Nosifer's
broader silhouette. Kablammo is conspicuously decorated and playful, but its
rounded internal drawings do not make the same dripping/bitten threat.

Source facts: the
[Nosifer description](https://raw.githubusercontent.com/google/fonts/main/ofl/nosifer/DESCRIPTION.en_us.html)
uses dark dripping imagery; the
[Creepster description](https://raw.githubusercontent.com/google/fonts/main/ofl/creepster/DESCRIPTION.en_us.html)
positions it for frightening graphics. Those short descriptions are author
positioning, not independent tests of fear.

Decision: retain both as overt horror references; Creepster can simultaneously
be playful. Neither establishes the whole range of subtle psychological horror.
Keep them out of product reading and compact controls; a strong genre contribution
does not make an error message more useful or excuse intrusive drips.

Compare [Creepster baseline](evidence/creepster-pass-1.png),
[Nosifer changed copy](evidence/nosifer-pass-2.png),
[Creepster changed copy](evidence/creepster-pass-2.png),
[Kablammo baseline](evidence/kablammo-pass-1.png) and
[Kablammo changed copy](evidence/kablammo-pass-2.png).
Live inspection: [Nosifer](http://localhost:5185/typography?view=fonts&font=nosifer)
or [Creepster](http://localhost:5185/typography?view=fonts&font=creepster).

### Romantic — ceremonial and conversational lyricism

![Pinyon Script, actual normal-400 five-role specimen](evidence/pinyon-script-pass-1.png)

Visible cue: Pinyon's steep flowing connections, fine contrast and sweeping loops
make an invitation-like lyrical line. Parisienne is looser, rounder and more
casual, with visible irregularity rather than the same formal discipline. Caveat
has recognizable personal pen rhythm, but less of the sustained calligraphic
sweep. Personal warmth alone does not settle this endpoint.

Source facts: the
[Pinyon Script description](https://raw.githubusercontent.com/google/fonts/main/ofl/pinyonscript/DESCRIPTION.en_us.html)
explicitly identifies romantic roundhand and large-size use; the
[Parisienne description](https://raw.githubusercontent.com/google/fonts/main/ofl/parisienne/DESCRIPTION.en_us.html)
describes casual advertising-script origins and deliberate bounce. The relaxed
romantic reading of Parisienne is ours, not a source quote or universal use rule.

Decision: retain Pinyon as the clearer ceremonial reference and Parisienne as a
softer alternate. Both remain short/large-only candidates; fine connected text
is unsuitable for our product paragraphs and compact labels. Neither refinement,
femininity nor a wedding association is a necessary definition of romance.

Compare [Parisienne baseline](evidence/parisienne-pass-1.png),
[Pinyon changed copy](evidence/pinyon-script-pass-2.png),
[Parisienne changed copy](evidence/parisienne-pass-2.png),
[Caveat baseline](evidence/caveat-pass-1.png) and
[Caveat changed copy](evidence/caveat-pass-2.png).
Live inspection: [Pinyon Script](http://localhost:5185/typography?view=fonts&font=pinyon-script)
or [Parisienne](http://localhost:5185/typography?view=fonts&font=parisienne).

### Rural — a named country reference, with a real limitation

![Rye, actual normal-400 five-role specimen](evidence/rye-pass-1.png)

Visible cue: Rye's divided ornamental serifs, narrow shaped counters and
wood-poster stance suggest country/Western display in this context. Sancreek has
more scalloped, pinched ornamental shapes, but the same broad poster ancestry
could equally support theatre, circus or city advertising. Courier Prime's even
typewriter cells are historical-looking without that country-sign construction.

Source facts: the
[Rye author description](https://raw.githubusercontent.com/google/fonts/main/ofl/rye/DESCRIPTION.en_us.html)
names wood-poster inspiration and an American-West association. The
[Sancreek author description](https://raw.githubusercontent.com/google/fonts/main/ofl/sancreek/DESCRIPTION.en_us.html)
describes nineteenth-century wooden poster types and a display purpose, not a
rural origin. The source distinction supports caution, not a mechanical score.

Decision: retain Rye only as a specifically Western/country reference. Keep
Sancreek as a boundary candidate rather than promoting both to definitive Rural
anchors. Additional regional rural references are still desirable before broad
recommendation claims; no font installation or collection-wide ratings are
part of this definition slice. Roughness, historical age or wood-type ancestry
alone cannot separate countryside from city. Intricate small forms still exclude
product paragraphs and controls under the existing reviews.

Compare [Sancreek baseline](evidence/sancreek-pass-1.png),
[Rye changed copy](evidence/rye-pass-2.png),
[Sancreek changed copy](evidence/sancreek-pass-2.png),
[Courier Prime baseline](evidence/courier-prime-pass-1.png) and
[Courier Prime changed copy](evidence/courier-prime-pass-2.png).
Live inspection: [Rye](http://localhost:5185/typography?view=fonts&font=rye)
or [Sancreek](http://localhost:5185/typography?view=fonts&font=sancreek).

### Urban — monumental signs and handmade streets

![Bungee, actual normal-400 five-role specimen](evidence/bungee-pass-1.png)

Visible cue: Bungee's compact heavy capitals and rounded rectangular counters
resemble commercial sign objects. Londrina Solid is narrower, softer and visibly
handmade, with irregular rounded bowls. Urbanist's fine geometric regularity is
much quieter; the family name does not establish an equally strong city-sign
reference. Londrina also counters the assumption that handmade must mean rural.

Source facts: [Bungee's author project](https://github.com/djrrb/Bungee) explicitly
describes city signage in horizontal and vertical forms; the
[Londrina description](https://raw.githubusercontent.com/google/fonts/main/ofl/londrinasolid/DESCRIPTION.en_us.html)
locates its influences in Sao Paulo's informal street communication. That page
also contains an Outline-member sentence; this evidence uses the actual Solid
package face, not an invented transfer of outlines or chromatic layers.

Decision: retain both as distinct metropolitan references, not universal city
typography. Horizontal normal-400 Latin specimens only. Preserve short/large
display limits; neither the compact capitals nor the crowded informal bowls
become a body/control recommendation because their setting fit is attractive.

Compare [Londrina Solid baseline](evidence/londrina-solid-pass-1.png),
[Bungee changed copy](evidence/bungee-pass-2.png),
[Londrina Solid changed copy](evidence/londrina-solid-pass-2.png),
[Urbanist baseline](evidence/urbanist-pass-1.png) and
[Urbanist changed copy](evidence/urbanist-pass-2.png).
Live inspection: [Bungee](http://localhost:5185/typography?view=fonts&font=bungee)
or [Londrina Solid](http://localhost:5185/typography?view=fonts&font=londrina-solid).

## Evidence identity, repeat check and limits

The twelve candidates and six comparisons were visually reinspected using both
existing actual capture passes. Their 36 current capture hashes matched the
canonical collection. No old report, score, confidence, role decision, asset or
capture was changed. All are pinned 5.3.0 normal-400 Latin faces at bundled default
variation settings; the existing per-family reports bind exact WOFF2 and PNG hashes.

The prior captures used a 1600×1200 viewport with brand 48px, banner 64px,
heading 32px, reading 16px and interface 14px. Baseline starts Common Ground /
Make room for what matters. The second starts Quiet Signals / Build a brighter
tomorrow. The rest of both copies and each capture geometry remain in the
individual reports. No genre words, new colours, textures or imagery were added.

Six task-local comparison sheets grouped those actual pictures at matching
display scales; the agent inspected all six, including both copies. The main
construction distinctions remain. Sancreek's setting ambiguity also remains;
changed words do not resolve its geographic association. This is repeated
inspection by one agent, not an independent reviewer or perception study.

A live Chromium check selected all eighteen actual families in the current
five-role inspector and observed ready state. No browser route, token source,
six-axis control, pairing recipe or generated package value was added. The live
inspector still shows only the existing twelve ratings; it does not yet show
fantasy/sci-fi, horror/romantic or rural/urban scores.

The draft deliberately avoids numeric scores for these six proposed endpoints.
The next migration needs explicit semantics/freshness review and six new authored
judgments per family, not copied Historical/Futuristic/Emotional values. Broader
regional rural references and subtle horror/romance alternatives can improve
breadth; they are not prerequisites for retaining the clear qualified examples
above or evidence of completed collection-wide coverage.

<details>
<summary>Recorded face and capture SHA-256 identities</summary>

These are this review's recorded bytes, not a second live rating table. Capture
paths are evidence/ID-pass-1.png and evidence/ID-pass-2.png above. Later evidence
updates need history preservation; matching a new current filename alone is not
proof that these are still the reviewed bytes.

```text
uncial-antiqua / 5.3.0 / normal 400
  WOFF2: 4aad6ac5e6726069edbaafc10323af511baca1f1c9cc2b29c3f4ec601ba06284
  pass 1: 875cfe8d7b1869f8e1d356f9add5b0b458f94d319e39a1629437d209e698cfde
  pass 2: c1f387065c85fd101cc77cd8cbed094d2cb26ceb62c0b5e4c5d4eeaf45a7cdc1
medievalsharp / 5.3.0 / normal 400
  WOFF2: 5cc53d21f70901c28f8e749b9180d6f25c8395cabac398d5a030ecef3c35393c
  pass 1: 845f0c15421b53c5d71f0823a8db61f34fa72351ec2215050a8cf8b3053fbbe8
  pass 2: 224e0f1165d72eaaa02f4f07bc02010573072b004efcc3d77b443362cae72474
orbitron / 5.3.0 / normal 400
  WOFF2: c25a9f9da5d9f3db1bf2a01474722dc9b377675b7bbab6d0dfda6902794fd1ed
  pass 1: 921fb09407828306cdd0df1f6dd02d4f8e1b917ca795465bd851e8889ea1bd94
  pass 2: 6dfe3b803736eea6485ef9d054da2b70f2cb2f7ee96f4d69ca1731186c686f1b
bruno-ace / 5.3.0 / normal 400
  WOFF2: 4cd2b59c64ad4b6630dd4f145e47b17a8febc2b83e90bd40925094efa7d5c21f
  pass 1: a0e0fd0a87c6691545199e19fda440240e2ea7aedea450779205624e7ace2a98
  pass 2: 5877b894e1a2bbb78b3b95bfe40f5479b2bc6c3758f6e12ad6250f1d6b95d70c
cinzel / 5.3.0 / normal 400
  WOFF2: 09941fb1c169c38fd414536b37690057fc01b3117a5c63dd6571186540c8f370
  pass 1: 6e7c82ea2ab872ec4efec71250f67638d5cc5c45f00f6f957cbbb146c82fb217
  pass 2: fd176845a59e7d9b1c57f74cda4c7a8ac085b64e43989520d822731b036df6ee
inter / 5.3.0 / normal 400
  WOFF2: 3100e775e8616cd2611beecfa23a4263d7037586789b43f035236a2e6fbd4c62
  pass 1: 2c3effed05e49a45ca43638bbaed7492f4690d4c1f1958907851a2add59f9f8b
  pass 2: ace0fdfd474273da656f9e67587490f0e0e14dfa71638a56d25577030c307381
nosifer / 5.3.0 / normal 400
  WOFF2: 096a29714e250d9e4ebe693882a519fbad3f6a219b47e47442b29fc1c69a440a
  pass 1: 0ddfc5d717735aeac21506728d1c367a25f86cbd25f84663e4db87ba4dc7b285
  pass 2: 5c560bd52567141caf33531435a888d89217929e8a4799fe0207f4d8a7b58929
creepster / 5.3.0 / normal 400
  WOFF2: 899f0b2dd69f34439731f2726804a9593ba8161294e9b4a1ed4fd9f84e094470
  pass 1: 8132069d9bbf9d045394513850620b8f6efbb8f1e120b2fb01fc67f713603011
  pass 2: ee90547b97f8c382cef595306279e8620973e67be7fdc7ddde354b716953effd
pinyon-script / 5.3.0 / normal 400
  WOFF2: 3e1f69a201572cad4aabea7ccf720f093a7dbc005380b2a1b89e0b94476d3e42
  pass 1: 7ceecf72bda7378e33d0b4614e8337d8f4cfc41d1dbd1f6ca4ed08ae43c76f1f
  pass 2: 2d63d42209131b533ae72a86f3c67adc51f6a488bb35e732a393d491f01b2c92
parisienne / 5.3.0 / normal 400
  WOFF2: cf3c285d1ec1ee935746c475ca71e20d9f1fc3b5d62166e2523acdd0737e239c
  pass 1: 99ed4589c1d3ab36c75ae2f76350883153732b09122d21a1e52c6b80bf20f9b3
  pass 2: 36db495973fd10e9da89fe0fb83f879804cfc91182e3c6684c6d49c4ee16b33e
kablammo / 5.3.0 / normal 400
  WOFF2: 63672a05390a721d70c6fe7923467c06ce3b83e1897babe343e6d8d4b5f62674
  pass 1: 587395093baf7fa4bfe3b6dcf0a72db97ea7f5bc0eafaeb30ba00540a457f6c7
  pass 2: 8dfa1a403114ac56f7cd1ce9ab1bfe26e64bfc6d4aa27e362e3b2d3ed0df1237
caveat / 5.3.0 / normal 400
  WOFF2: 891951df5e8b5b0f0bc760d31375405e795c666b5add70437de12d4a6482b33f
  pass 1: e7504111fa76f99409423a201a9da52f2edbf0269fa8681d66b9cd13f6c81d1a
  pass 2: 68d04850319c04a1cc87ca3daed10703c29611058f2e891f618f168f3eba3500
rye / 5.3.0 / normal 400
  WOFF2: 00de26ff9e435fb8f9e3ad15877f9deb4b70f3945ae0abcf7f0ed278d593014b
  pass 1: 264d7eadb32ce29e1d5c9246588f90d30deccea7f99154dfbaa79f513949a1c8
  pass 2: d69d4072c212bcc5818bff78721c873ea932a35ef3a94bf0463a301a5d0f5d93
sancreek / 5.3.0 / normal 400
  WOFF2: e653a9e25ddf39934c3f22be285e8f53ed056abe3d27396922db289c718ade3a
  pass 1: be384187012f3c2059f9c4ba0a1c93ede4019b7d6c4aaf609ba978e9fddd7b79
  pass 2: e3b8e4e4b099c0442caca1d80e2e6f24c2bbe3a398d3508387042abda5041ae0
bungee / 5.3.0 / normal 400
  WOFF2: 126eec706b7931682dbcf6c6efc274132c603f181fbf912678e6cfeb341e721b
  pass 1: 15b9fec1fe6e28b25de05b344b9c1a8eaa7d8b42e9f024715c21458f9b43a4a0
  pass 2: 4c8e0c8eca80bc1852df10b5cadff93b64920ea5df80eef6d0f1bc8edbe7a62f
londrina-solid / 5.3.0 / normal 400
  WOFF2: 7ad0db37df9a924eb0fb15f3814f8e9fdf0273fac6cd78292b00582bafa0c634
  pass 1: 039a4302a1d71ed7e646f8df3e991c2ebd1c718d1c8d8bb2e766ee14b84f1a01
  pass 2: 8b3e18ff152878497fc3b940d397fe01ca5a521b9b479db6e628fd792f85fdab
courier-prime / 5.3.0 / normal 400
  WOFF2: f09844e1f4fe9e67df2cc77474519e68756d559b4648278b9dd4f03c8ac9c31f
  pass 1: 98e9b76e59b07b459ea6f9d40b64a9328cbae52bb96df5966e2e25d23bbc8972
  pass 2: eaac9a18364af30ef4956385d89c36ceb56454b0b5307ffee48b2ab4cdc0fbc0
urbanist / 5.3.0 / normal 400
  WOFF2: 7981ef90c246352c7c217081b8d9337b9c95e9d17ae126bf56b0d3753d1e5ffb
  pass 1: ff8630b9657278bb0a8265fbb812e8d9dbd441a20906f7743e4231a67b0df879
  pass 2: 3ccccc86891b840cc2fea3676dc491cc9460a5e8b49d950dfc55128291b2ac57
```

</details>
