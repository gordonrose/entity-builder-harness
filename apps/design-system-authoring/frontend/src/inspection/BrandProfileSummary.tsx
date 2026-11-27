import {brandProfiles,fontProfiles,type BrandTypographySelection} from "@kanbien/design-catalogue";

export function BrandProfileSummary({ profile, selection }: {
  profile: typeof brandProfiles[number]; selection: BrandTypographySelection;
}) {
  const pairing = profile.pairings.find(pairing => pairing.id === selection.pairing)!;
  const stack = (id: string) => fontProfiles.find(font => font.id === id)!.cssFamily;
  return <details className="brand-profile-summary">
    <summary>Selected profile settings and limits</summary>
    <p>{profile.description}</p>
    <dl>
      <dt>Banner stack</dt><dd>{stack(pairing.banner)} · weight {pairing.bannerWeight}</dd>
      <dt>Heading stack</dt><dd>{stack(pairing.heading)}</dd>
      <dt>Body stack</dt><dd>{stack(pairing.body)}</dd>
      <dt>Heading weight</dt><dd>{profile.headingWeight} · permitted: {profile.allowedHeadingWeights.join(", ")}</dd>
      <dt>Heading tracking</dt><dd>{profile.headingTracking}</dd>
      <dt>Paragraph line height</dt><dd>{profile.bodyLeading}</dd>
    </dl>
    <p>System fonts depend on this device. Bundled web pairings use pinned Latin font assets served by this app.
      These are curated design proposals, not universal rules about brand personality.</p>
  </details>;
}
