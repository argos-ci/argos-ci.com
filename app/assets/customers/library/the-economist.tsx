import theEconomistLogoMono from "../140x48/the-economist-mono.svg";
import theEconomistLogo140x48 from "../140x48/the-economist.svg";
import theEconomistLogoAdjusted from "../adjusted/the-economist.svg";
import type { CustomerCompany } from "../types";

export const theEconomist: CustomerCompany = {
  logo: {
    adjusted: theEconomistLogoAdjusted,
    "140x48": theEconomistLogo140x48,
    mono: theEconomistLogoMono,
  },
  name: "The Economist",
  url: "https://www.economist.com",
};
