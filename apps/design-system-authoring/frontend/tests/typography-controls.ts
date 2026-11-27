import { expect, type Page } from "@playwright/test";
import {brandAxes,brandPositionLabels,brandProfiles} from "@kanbien/design-catalogue";


// Existing contract/geometry cases explicitly opt into the now-closed controls.
// Default disclosure and sticky-header behaviour is tested without this helper.
export async function openTypographySettings(page: Page) {
  for (const id of ["font-settings", "layout-settings"]) {
    const panel = page.getByTestId(id);
    if (!await panel.evaluate(element => (element as HTMLDetailsElement).open))
      await panel.locator(":scope > summary").click();
  }
}

type Profile = typeof brandProfiles[number];
// Drive real range inputs, observing the rendered profile after each change.
// The returned path accounts for every approved intermediate font request.
export async function selectTypographyProfile(page: Page, id: string): Promise<Profile[]> {
  if (!id) {
    await page.getByRole("button", {name: "Restore original", exact: true}).click();
    await expect(page.getByTestId("brand-profile-name")).toHaveAttribute("data-profile", "");
    return [];
  }
  const target = brandProfiles.find(profile => profile.id === id);
  if (!target) throw new Error("unknown-test-profile");
  const readout = page.getByTestId("brand-profile-name");
  const initial = await readout.getAttribute("data-profile");
  const visited: Profile[] = [];
  if (!initial || initial === id) {
    await page.getByRole("button", {name: "Start at neutral", exact: true}).click();
    await expect(readout).toHaveAttribute("data-profile", "voice-2222");
    visited.push(brandProfiles.find(profile => profile.id === "voice-2222")!);
  }
  let current = brandProfiles.find(profile => profile.id === (visited[0]?.id ?? initial))!;
  for (const axis of Object.keys(brandAxes) as (keyof typeof brandAxes)[]) {
    if (current.spectra[axis] === target.spectra[axis]) continue;
    const labels = brandPositionLabels[axis];
    const value = (brandAxes[axis] as readonly string[]).indexOf(target.spectra[axis]);
    const next = brandProfiles.find(candidate => Object.keys(brandAxes).every(key => {
      const field = key as keyof typeof brandAxes;
      return candidate.spectra[field] === (field === axis ? target.spectra[field] : current.spectra[field]);
    }))!;
    await page.getByRole("slider", {name: labels[0] + " to " + labels[4], exact: true}).evaluate((element, value) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(element, String(value));
      element.dispatchEvent(new Event("input", {bubbles: true}));
      element.dispatchEvent(new Event("change", {bubbles: true}));
    }, value);
    await expect(readout).toHaveAttribute("data-profile", next.id);
    visited.push(next);
    current = next;
  }
  await expect(readout).toHaveAttribute("data-profile", id);
  return visited;
}
