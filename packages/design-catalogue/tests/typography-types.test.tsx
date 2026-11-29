import { Heading, Text, Code, Quote, List, ListItem } from "../index.js";
import { fontProfiles, type FontProfileId } from "../index.js";
const profile: FontProfileId = "generic-math";
// @ts-expect-error: only generated registered family IDs are public options.
const unknownProfile: FontProfileId = "not-a-font-profile";
// @ts-expect-error: family selection belongs to role configuration, not arbitrary component props.
const family = <Text fontFamily="fantasy">Text</Text>;
void [profile, unknownProfile, fontProfiles, family];
const valid = <><Heading level={1} variant="title">Title</Heading><Text variant="helper" id="help">Help</Text>
<Code block label="Example">const x = 1;</Code><Quote>Quote</Quote><List kind="ordered" start={3}><ListItem>Item</ListItem></List></>;
// @ts-expect-error: native heading levels are bounded.
const level = <Heading level={7}>Heading</Heading>;
// @ts-expect-error: text intent does not replace heading semantics.
const variant = <Text variant="heading-1">Heading</Text>;
// @ts-expect-error: scrolling code regions require an accessible name.
const code = <Code block>Example</Code>;
// @ts-expect-error: code is escaped text, not arbitrary rendered children.
const codeChild = <Code><span>Example</span></Code>;
// @ts-expect-error: unordered lists do not own an ordered start.
const start = <List start={3}><ListItem>Item</ListItem></List>;
// @ts-expect-error: direct list children are native ListItem elements.
const list = <List>Text</List>;
// @ts-expect-error: arbitrary visual styles do not bypass token ownership.
const style = <Text style={{fontSize:99}}>Text</Text>;
void [valid, level, variant, code, codeChild, start, list, style];

const marketing = <Heading level={2} variant="banner">Campaign</Heading>;
// @ts-expect-error: identity typography is retired, not an alias of Banner.
const brandText = <Text variant="brand">Studio</Text>;
// @ts-expect-error: a banner is a visual heading role, not paragraph text.
const bannerParagraph = <Text variant="banner">Campaign</Text>;
// @ts-expect-error: a brand signature does not imply heading semantics.
const brandHeading = <Heading level={2} variant="brand">Studio</Heading>;
void [marketing,bannerParagraph,brandHeading,brandText];
