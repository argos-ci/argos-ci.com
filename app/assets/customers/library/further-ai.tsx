import furtherAiLogo140x48Dark from "../140x48/further-ai-dark.svg";
import furtherAiLogo140x48 from "../140x48/further-ai.svg";
import furtherAiLogoAdjustedDark from "../adjusted/further-ai-dark.svg";
import furtherAiLogoAdjusted from "../adjusted/further-ai.svg";
import type { CustomerCompany } from "../types";

export const furtherAi: CustomerCompany = {
  logo: {
    adjusted: { light: furtherAiLogoAdjusted, dark: furtherAiLogoAdjustedDark },
    "140x48": { light: furtherAiLogo140x48, dark: furtherAiLogo140x48Dark },
  },
  name: "FurtherAI",
  url: "https://www.furtherai.com",
};
