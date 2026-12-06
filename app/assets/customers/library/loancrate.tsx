import loancrateLogo140x48Dark from "../140x48/loancrate-dark.svg";
import loancrateLogo140x48 from "../140x48/loancrate.svg";
import loancrateLogoAdjustedDark from "../adjusted/loancrate-dark.svg";
import loancrateLogoAdjusted from "../adjusted/loancrate.svg";
import type { CustomerCompany } from "../types";

export const loancrate: CustomerCompany = {
  logo: {
    adjusted: { light: loancrateLogoAdjusted, dark: loancrateLogoAdjustedDark },
    "140x48": { light: loancrateLogo140x48, dark: loancrateLogo140x48Dark },
  },
  name: "Loancrate",
  url: "https://www.loancrate.com",
};
