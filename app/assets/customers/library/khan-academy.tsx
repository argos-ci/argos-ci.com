import khanAcademyLogo140x48Dark from "../140x48/khan-academy-dark.svg";
import khanAcademyLogoMono from "../140x48/khan-academy-mono.svg";
import khanAcademyLogo140x48 from "../140x48/khan-academy.svg";
import khanAcademyLogoAdjustedDark from "../adjusted/khan-academy-dark.svg";
import khanAcademyLogoAdjusted from "../adjusted/khan-academy.svg";
import type { CustomerCompany } from "../types";

export const khanAcademy: CustomerCompany = {
  logo: {
    adjusted: {
      light: khanAcademyLogoAdjusted,
      dark: khanAcademyLogoAdjustedDark,
    },
    "140x48": { light: khanAcademyLogo140x48, dark: khanAcademyLogo140x48Dark },
    mono: khanAcademyLogoMono,
  },
  name: "Khan Academy",
  url: "https://www.khanacademy.org",
};
