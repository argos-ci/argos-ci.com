import clsx from "clsx";

import { Card } from "@/components/Card";
import { DotIndicator } from "@/components/DotIndicator";
import { SmallTitle } from "@/components/Typography";

function Word(props: { tone: "gone" | "new"; children: React.ReactNode }) {
  return (
    <span
      className={clsx(
        "rounded-[0.2em] box-decoration-clone -mx-[0.06em] px-[0.12em] py-[0.05em]",
        props.tone === "gone"
          ? "bg-(--danger-5) text-(--danger-12)"
          : "bg-(--success-5) text-(--success-12)",
      )}
    >
      {props.children}
    </span>
  );
}

function PricingCard(props: {
  label: string;
  variant: "danger" | "success";
  price: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card
      shadow="high"
      className={clsx(
        "w-full max-w-90 min-w-0 animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in",
        props.className,
      )}
    >
      <div className="border-b-[0.5px] px-4 py-2.5">
        <SmallTitle>
          <DotIndicator variant={props.variant} />
          {props.label}
        </SmallTitle>
      </div>
      <div className="p-5 @2xl:p-6">
        <div className="text-sm font-semibold">Team plan</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight @2xl:text-3xl">
          {props.price}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-low @2xl:text-base">
          {props.children}
        </p>
        <div className="mt-5 flex h-9 items-center justify-center rounded-lg bg-(--neutral-12) text-sm font-medium text-(--neutral-1)">
          Start free trial
        </div>
      </div>
    </Card>
  );
}

/** A pricing card before and after a copy change, with the words Argos marks. */
export function ChangedWords() {
  return (
    <div className="@container w-full">
      <div className="flex flex-col items-center justify-center gap-4 p-3 @xl:flex-row @xl:gap-6">
        <PricingCard
          label="Baseline"
          variant="danger"
          price={
            <>
              <Word tone="gone">$49</Word> per month
            </>
          }
        >
          Unlimited projects and <Word tone="gone">5 seats</Word>. Cancel at any
          time.
        </PricingCard>
        <PricingCard
          label="Changes"
          variant="success"
          className="animate-delay-250"
          price={
            <>
              <Word tone="new">$59</Word> per month
            </>
          }
        >
          Unlimited projects and <Word tone="new">10 seats</Word>. Cancel at any
          time.
        </PricingCard>
      </div>
    </div>
  );
}
