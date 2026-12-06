import apifyLogo140x48Dark from "../140x48/apify-dark.svg";
import apifyLogo140x48 from "../140x48/apify.svg";
import apifyLogoAdjustedDark from "../adjusted/apify-dark.svg";
import apifyLogoAdjusted from "../adjusted/apify.svg";
import type { CustomerCompany } from "../types";

export const apify: CustomerCompany = {
  logo: {
    adjusted: { light: apifyLogoAdjusted, dark: apifyLogoAdjustedDark },
    "140x48": { light: apifyLogo140x48, dark: apifyLogo140x48Dark },
  },
  name: "Apify",
  url: "https://apify.com",
};
