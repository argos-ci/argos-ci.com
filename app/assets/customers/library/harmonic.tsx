import harmonicLogo140x48Dark from "../140x48/harmonic-dark.svg";
import harmonicLogo140x48 from "../140x48/harmonic.svg";
import harmonicLogoAdjustedDark from "../adjusted/harmonic-dark.svg";
import harmonicLogoAdjusted from "../adjusted/harmonic.svg";
import type { CustomerCompany } from "../types";

export const harmonic: CustomerCompany = {
  logo: {
    adjusted: { light: harmonicLogoAdjusted, dark: harmonicLogoAdjustedDark },
    "140x48": { light: harmonicLogo140x48, dark: harmonicLogo140x48Dark },
  },
  name: "Harmonic",
  url: "https://harmonic.ai",
};
