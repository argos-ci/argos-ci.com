import redBullLogoMono from "../140x48/red-bull-mono.svg";
import redBullLogo140x48 from "../140x48/red-bull.svg";
import redBullLogoAdjusted from "../adjusted/red-bull.svg";
import type { CustomerCompany } from "../types";

export const redBull: CustomerCompany = {
  logo: {
    adjusted: redBullLogoAdjusted,
    "140x48": redBullLogo140x48,
    mono: redBullLogoMono,
  },
  name: "Red Bull",
  url: "https://www.redbull.com",
};
