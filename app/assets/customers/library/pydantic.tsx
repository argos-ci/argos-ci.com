import pydanticLogo140x48Dark from "../140x48/pydantic-dark.svg";
import pydanticLogo140x48 from "../140x48/pydantic.svg";
import pydanticLogoAdjustedDark from "../adjusted/pydantic-dark.svg";
import pydanticLogoAdjusted from "../adjusted/pydantic.svg";
import type { CustomerCompany } from "../types";

export const pydantic: CustomerCompany = {
  logo: {
    adjusted: { light: pydanticLogoAdjusted, dark: pydanticLogoAdjustedDark },
    "140x48": { light: pydanticLogo140x48, dark: pydanticLogo140x48Dark },
  },
  name: "Pydantic",
  url: "https://pydantic.dev",
};
