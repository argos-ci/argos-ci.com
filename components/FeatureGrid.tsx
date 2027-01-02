import clsx from "clsx";
import { ArrowUpRightIcon, type LucideIcon } from "lucide-react";

import { Button } from "./Button";
import { Container } from "./Container";
import { Link } from "./Link";

export function FeatureGrid(props: {
  children: React.ReactNode;
  cols?: 2 | 3;
}) {
  const { children, cols = 2 } = props;
  return (
    <Container
      noGutter
      className={clsx(
        "relative grid grid-cols-1 border-x border-b max-md:divide-y",
        {
          2: "md:grid-cols-2 md:*:not-nth-[2n]:border-r md:*:nth-[n+3]:border-t",
          3: "md:grid-cols-3 md:*:not-nth-[3n]:border-r md:*:nth-[n+4]:border-t",
        }[cols],
      )}
    >
      {children}
    </Container>
  );
}

export function FeatureGridFeature(props: {
  title: React.ReactNode;
  description: React.ReactNode;
  href: string;
  illustration: React.ReactNode;
  cta?: React.ReactNode;
  /**
   * A live artifact demonstrating the feature — a real share page, pull
   * request, or build the illustration stylizes. Rendered as a second action
   * beside the docs link, opening in a new tab so the reader keeps their
   * place on the page.
   */
  example?: { href: string; label: React.ReactNode };
}) {
  const {
    title,
    description,
    href,
    illustration,
    cta = "Learn more",
    example,
  } = props;
  return (
    <div className="relative flex flex-col gap-10 px-4 py-6 sm:px-6 sm:py-14">
      <div
        className="relative flex h-72 cursor-default items-center justify-center select-none"
        role="presentation"
      >
        {illustration}
      </div>
      <div className="sm:px-4">
        <h3 className="mb-1 font-semibold">{title}</h3>
        <p className="font-[450] text-low">{description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button variant="outline" asChild>
            <Link href={href}>{cta}</Link>
          </Button>
          {example ? (
            <Button variant="outline" asChild>
              <Link
                href={example.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ArrowUpRightIcon />
                {example.label}
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function FeatureGridFeatureSmall(props: {
  title: React.ReactNode;
  description: React.ReactNode;
  href: string;
  icon: LucideIcon;
  /** Tint for the icon; defaults to the primary colour. */
  iconClassName?: string;
  cta?: React.ReactNode;
}) {
  const {
    title,
    description,
    href,
    icon: Icon,
    iconClassName = "text-(--primary-10)",
    cta = "Learn more",
  } = props;
  return (
    <div className="flex flex-col items-start gap-2 p-8 text-left text-sm lg:px-9 lg:py-10">
      <Icon className={clsx("size-4", iconClassName)} />
      <div>
        <h3 className="mb-1 font-semibold">{title}</h3>
        <p className="font-[450] text-low">{description}</p>
        <Button className="mt-4" variant="outline" asChild>
          <Link href={href}>{cta}</Link>
        </Button>
      </div>
    </div>
  );
}
