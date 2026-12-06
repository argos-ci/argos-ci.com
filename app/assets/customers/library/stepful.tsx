import stepfulLogo140x48Dark from "../140x48/stepful-dark.svg";
import stepfulLogo140x48 from "../140x48/stepful.svg";
import stepfulLogoAdjustedDark from "../adjusted/stepful-dark.svg";
import stepfulLogoAdjusted from "../adjusted/stepful.svg";
import type { CustomerCompany } from "../types";

export const stepful: CustomerCompany = {
  logo: {
    adjusted: { light: stepfulLogoAdjusted, dark: stepfulLogoAdjustedDark },
    "140x48": { light: stepfulLogo140x48, dark: stepfulLogo140x48Dark },
  },
  name: "Stepful",
  url: "https://www.stepful.com",
};
