import { DesignProvider, type BrandTypographySelection } from "../index.js";
void <DesignProvider typography={{profile:"voice-2222",pairing:"inter-with-source-sans-3",preset:"balanced"}} />;
// @ts-expect-error Neutral is explicit and does not permit unrelated display pairings.
void <DesignProvider typography={{profile:"voice-2222",pairing:"orbitron-with-eb-garamond",preset:"balanced"}} />;
// @ts-expect-error Stable positional IDs only have five supported positions.
void <DesignProvider typography={{profile:"voice-5555",pairing:"inter-with-source-sans-3",preset:"balanced"}} />;
// @ts-expect-error A restrained intermediate voice does not permit dramatic scale.
void <DesignProvider typography={{profile:"voice-1111",pairing:"literata-with-source-sans-3",preset:"dramatic"}} />;
import type { BundledFontId } from "../index.js";
const bundledFont: BundledFontId = "lora";
void bundledFont;
// @ts-expect-error Only registered bundled font IDs are exposed.
const unknownFont: BundledFontId = "arbitrary-font";
void unknownFont;
void <DesignProvider typography={{profile:"warm-heritage",pairing:"lora-with-source-sans-3",preset:"quiet"}} />;
// @ts-expect-error A registered pairing in another profile is not automatically allowed here.
void <DesignProvider typography={{profile:"trusted-institution",pairing:"space-grotesk-with-inter",preset:"quiet"}} />;
const supported: BrandTypographySelection = {profile:"warm-heritage",pairing:"signature",preset:"quiet"};
void <DesignProvider typography={supported} />;
// @ts-expect-error Unknown profile.
void <DesignProvider typography={{profile:"unknown",pairing:"signature",preset:"quiet"}} />;
// @ts-expect-error Not approved for this profile.
void <DesignProvider typography={{profile:"trusted-institution",pairing:"signature",preset:"dramatic"}} />;
// @ts-expect-error Arbitrary font selection does not bypass approved pairing.
void <DesignProvider typography={{profile:"warm-heritage",pairing:"anything",preset:"quiet"}} />;
