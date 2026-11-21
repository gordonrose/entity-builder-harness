import {useRef,type HTMLAttributes} from "react";
import {DesignProvider as SharedDesignProvider,useDesignRegistry,useDesignSettings} from "@kanbien/design-system";
import {catalogueDesignRegistry} from "../registry.js";
import { defaultDesign, isDesignId, type DesignId } from "../01.tokens/generated/design-ids.js";
import { LayoutInputError } from "../validation.js";
import { isTypographyCalibrationId, type TypographyCalibrationId } from "../01.tokens/generated/typography-calibration-ids.js";
import { brandTypographyOptions, type BrandTypographySelection } from "../01.tokens/generated/brand-profiles.js";

export type DesignProviderProps = Omit<HTMLAttributes<HTMLDivElement>, "style"> & { design?: DesignId } & (
  { typography?: BrandTypographySelection | undefined; calibration?: undefined } |
  { calibration: TypographyCalibrationId; typography?: undefined }
);
export function useCatalogueDefaultDesign():DesignId {
  const registry=useDesignRegistry()??catalogueDesignRegistry;
  if(!isDesignId(registry.defaultDesign))throw new LayoutInputError("design.unsupported");
  return registry.defaultDesign;
}
export function DesignProvider({ design:requestedDesign, typography, calibration, className, ...props }: DesignProviderProps) {
  const imported=useDesignSettings(),version=imported?imported.settings.id+':'+imported.revision:'';
  const first=useRef({version,calibration:imported?.settings.authoring.calibration??calibration,typography});if(first.current.version!==version)first.current={version,calibration:imported?.settings.authoring.calibration??calibration,typography};
  const registry=useDesignRegistry()??catalogueDesignRegistry;
  const design=requestedDesign??registry.defaultDesign;
  if (!isDesignId(design)) throw new LayoutInputError("design.unsupported");
  if (calibration !== undefined && (!isTypographyCalibrationId(calibration) || typography !== undefined))
    throw new LayoutInputError("typography.calibration");
  let variant: typeof brandTypographyOptions[number] | undefined;
  if (typography !== undefined) {
    if (!typography || typeof typography !== "object" || Array.isArray(typography) ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(typography) as object | null) ||
      Object.keys(typography).length !== 3 || Object.keys(typography).some(key => !["profile", "pairing", "preset"].includes(key)))
      throw new LayoutInputError("brand.selection");
    variant = brandTypographyOptions.find(option => option.profile === typography.profile &&
      option.pairing === typography.pairing && option.preset === typography.preset);
    if (!variant) throw new LayoutInputError("brand.selection");
  }
  const inherited=calibration===first.current.calibration&&JSON.stringify(typography)===JSON.stringify(first.current.typography);
  return <SharedDesignProvider {...props} registry={registry} className={className} design={design} settingsTypography={inherited} data-ds-calibration={imported&&inherited?imported.settings.authoring.calibration??calibration:calibration} data-ds-typography={variant?.id}
    data-ds-brand-profile={variant?.profile} data-ds-brand-heading={variant?.headingScope}
    data-ds-brand-identity={undefined} data-ds-brand-banner={variant?.bannerScope}
    data-ds-brand-body={variant?.bodyScope} data-ds-brand-preset={variant?.preset} />;
}

