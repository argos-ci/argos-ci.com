import redVenturesLogo140x48Dark from "../140x48/red-ventures-dark.svg";
import redVenturesLogo140x48 from "../140x48/red-ventures.svg";
import redVenturesLogoAdjustedDark from "../adjusted/red-ventures-dark.svg";
import redVenturesLogoAdjusted from "../adjusted/red-ventures.svg";
import type { CustomerCompany } from "../types";

export const redVentures: CustomerCompany = {
  logo: {
    adjusted: {
      light: redVenturesLogoAdjusted,
      dark: redVenturesLogoAdjustedDark,
    },
    "140x48": { light: redVenturesLogo140x48, dark: redVenturesLogo140x48Dark },
  },
  name: "Red Ventures",
  url: "https://www.redventures.com",
};
