import {Code,Heading,List,ListItem,Quote,Text,type HeadingLevel} from "@kanbien/design-system";

import { LayoutSpecimen } from "./LayoutSpecimen";
import type { PreviewSettings } from "../inspection/PreviewControls";
import { TypographyRolePreview, type SwitchRole } from "../inspection/TypographyRolePreview";

function NestedList({ kind, level = 1, limit }: { kind: "ordered" | "unordered"; level?: number; limit: number }) {
  return <List kind={kind}><ListItem>Level {level} · first item
    {level < limit && <NestedList kind={kind} level={level + 1} limit={limit} />}
  </ListItem><ListItem>Level {level} · second item</ListItem><ListItem>Level {level} · third item</ListItem></List>;
}
export function TypographyCatalogue({ settings, switchRole }: { settings: PreviewSettings; switchRole: SwitchRole }) {
  const { longContent } = settings;
  const shared = { settings, change: switchRole };
  return <div className="typography-catalogue">
    <section className="marketing-type-specimen" aria-label="Coordinated marketing typography">
      <TypographyRolePreview {...shared} role="banner" label="Banner">
        <Heading level={2} variant="banner">Make your mark.{longContent && <> {"unbroken".repeat(24)}</>}</Heading>
      </TypographyRolePreview>
      <Text variant="caption">Marketing voices can be expressive. Headings and reading text below retain their separate roles.</Text>
    </section>
    <TypographyRolePreview {...shared} role="title" label="Title"><Heading level={1} variant="title">Title</Heading></TypographyRolePreview>
    <TypographyRolePreview {...shared} role="subtitle" label="Subtitle"><Text variant="subtitle">Sub Title</Text></TypographyRolePreview>
    <TypographyRolePreview {...shared} role="eyebrow" label="Eyebrow"><Text variant="eyebrow">Eye Brow</Text></TypographyRolePreview>
    {([1, 2, 3, 4, 5, 6] as HeadingLevel[]).map(level =>
      <TypographyRolePreview key={level} {...shared} role={`heading-${level}`} label={`Heading ${level}`}>
        <Heading level={level}>Heading {level}</Heading>
      </TypographyRolePreview>)}
    <TypographyRolePreview {...shared} role="paragraph" label="Paragraph">
      <Text>A page gives words room to breathe. These are shared components: selecting another design changes their values, not their meaning.
        {longContent && <> Long content remains in this region: {"unbroken".repeat(24)}.</>}</Text>
    </TypographyRolePreview>
    <TypographyRolePreview {...shared} role="code" label="Inline code" observationId="inline-code">
      <Text>Use <Code>{'<Grid composition="two">'}</Code> to arrange content.</Text>
    </TypographyRolePreview>
    <TypographyRolePreview {...shared} role="code" label="Code block">
      <Code block label="Grid source example">{'const layout = { tracks: 24, design: "shared" };\n' + (longContent ? "const longValue = \"" + "unbroken".repeat(40) + "\";" : "render(layout);")}</Code>
    </TypographyRolePreview>
    <TypographyRolePreview {...shared} role="quote" label="Quote"><Quote>Good structure gives different designs a common language.</Quote></TypographyRolePreview>
    <TypographyRolePreview {...shared} role="caption" label="Caption"><Text variant="caption">Caption — a note describing the example.</Text></TypographyRolePreview>
    <TypographyRolePreview {...shared} role="helper" label="Helper text"><Text variant="helper">Helper text — more context, without an automatic announcement.</Text></TypographyRolePreview>
    <span className="typography-label">Bullet lists · two full four-level cycles</span>
    <div data-testid="unordered-cycle"><NestedList kind="unordered" limit={8} /></div>
    <span className="typography-label">Numbered lists · two full three-level cycles</span>
    <div data-testid="ordered-cycle"><NestedList kind="ordered" limit={6} /></div>
  </div>;
}
export function TypographySpecimen({ testId = "typography-specimen", switchRole, ...settings }: PreviewSettings & { testId?: string; switchRole: SwitchRole }) {
  return <LayoutSpecimen {...settings} testId={testId}
    renderContent={() => <TypographyCatalogue settings={settings} switchRole={switchRole} />} />;
}
