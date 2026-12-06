import nablaLogo140x48Dark from "../140x48/nabla-dark.svg";
import nablaLogo140x48 from "../140x48/nabla.svg";
import nablaLogoAdjustedDark from "../adjusted/nabla-dark.svg";
import nablaLogoAdjusted from "../adjusted/nabla.svg";
import type { CustomerCompany } from "../types";

export const nabla: CustomerCompany = {
  logo: {
    adjusted: { light: nablaLogoAdjusted, dark: nablaLogoAdjustedDark },
    "140x48": { light: nablaLogo140x48, dark: nablaLogo140x48Dark },
  },
  name: "Nabla",
  url: "https://www.nabla.com",
};
