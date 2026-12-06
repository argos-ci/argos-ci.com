import brilliantLogo140x48Dark from "../140x48/brilliant-dark.svg";
import brilliantLogo140x48 from "../140x48/brilliant.svg";
import brilliantLogoAdjustedDark from "../adjusted/brilliant-dark.svg";
import brilliantLogoAdjusted from "../adjusted/brilliant.svg";
import type { CustomerCompany } from "../types";

export const brilliant: CustomerCompany = {
  logo: {
    adjusted: { light: brilliantLogoAdjusted, dark: brilliantLogoAdjustedDark },
    "140x48": { light: brilliantLogo140x48, dark: brilliantLogo140x48Dark },
  },
  name: "Brilliant",
  url: "https://brilliant.org",
};
