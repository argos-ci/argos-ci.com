import whimsicalLogo140x48Dark from "../140x48/whimsical-dark.svg";
import whimsicalLogo140x48 from "../140x48/whimsical.svg";
import whimsicalLogoAdjustedDark from "../adjusted/whimsical-dark.svg";
import whimsicalLogoAdjusted from "../adjusted/whimsical.svg";
import type { CustomerCompany } from "../types";

export const whimsical: CustomerCompany = {
  logo: {
    adjusted: { light: whimsicalLogoAdjusted, dark: whimsicalLogoAdjustedDark },
    "140x48": { light: whimsicalLogo140x48, dark: whimsicalLogo140x48Dark },
  },
  name: "Whimsical",
  url: "https://whimsical.com",
};
