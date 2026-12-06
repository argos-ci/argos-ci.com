import { attio } from "@/app/assets/customers/library/attio";
import { clickhouse } from "@/app/assets/customers/library/clickhouse";
import { doctolib } from "@/app/assets/customers/library/doctolib";
import { gitbook } from "@/app/assets/customers/library/gitbook";
import { google } from "@/app/assets/customers/library/google";
import { khanAcademy } from "@/app/assets/customers/library/khan-academy";
import { meta } from "@/app/assets/customers/library/meta";
import { qonto } from "@/app/assets/customers/library/qonto";
import { redBull } from "@/app/assets/customers/library/red-bull";
import { theEconomist } from "@/app/assets/customers/library/the-economist";
import type { CustomerCompany } from "@/app/assets/customers/types";
import { Container } from "@/components/Container";
import { Link } from "@/components/Link";
import { ThemeImage, type ThemeImageProps } from "@/components/ThemeImage";

const customers = [
  google,
  meta,
  theEconomist,
  redBull,
  qonto,
  clickhouse,
  gitbook,
  khanAcademy,
  attio,
  doctolib,
];

export function TrustedBy() {
  return (
    <section className="separator-b relative px-4">
      <Container className="border-x">
        <div className="relative grid grid-cols-2 content-center gap-6 px-8 py-10 sm:grid-cols-3 md:grid-cols-5">
          {customers.map((customer) => (
            <Link
              key={customer.name}
              aria-hidden
              href={customer.storyUrl ?? "/customers"}
              className="flex transition hover:scale-103"
            >
              <div className="relative">
                <ThemeImage
                  src={getStripLogo(customer.logo)}
                  alt={customer.name}
                  className="max-md:nth-[n+7]:hidden max-sm:nth-[n+5]:hidden dark:brightness-0 dark:invert"
                />
                {customer.storyUrl ? (
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-lg bg-primary-ui px-1 text-[0.55rem] font-medium whitespace-nowrap text-(--primary-11) uppercase md:-bottom-1.5">
                    Case study
                  </div>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/**
 * Dark mode flattens the strip's logos to white, which erases white details;
 * logos that have them ship a `mono` version with those details cut out.
 */
function getStripLogo(logo: CustomerCompany["logo"]): ThemeImageProps["src"] {
  if (!logo.mono) {
    return logo["140x48"];
  }
  const regular = logo["140x48"];
  const light =
    typeof regular !== "string" && "dark" in regular ? regular.light : regular;
  return { light, dark: logo.mono };
}
