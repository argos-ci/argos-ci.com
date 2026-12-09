"use client";

import clsx from "clsx";
import {
  ChevronDownIcon,
  CircleCheckIcon,
  LoaderCircleIcon,
  SendIcon,
} from "lucide-react";
import NextLink from "next/link";
import { startTransition, useActionState } from "react";

import { Button } from "@/components/Button";
import type { RoadmapItem } from "@/lib/roadmap";
import {
  getFeedbackFieldId,
  ROADMAP_STATUS_LABELS,
  UPCOMING_STATUSES,
} from "@/lib/roadmap-shared";

import {
  type FeedbackField,
  type FeedbackState,
  submitRoadmapFeedback,
} from "./actions";
import { useRoadmap } from "./RoadmapProvider";
import { INPUT_CLASS_NAME } from "./styles";

const INITIAL_STATE: FeedbackState = { status: "idle" };

function Field(props: {
  name: FeedbackField;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  const id = getFeedbackFieldId(props.name);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {props.label}
        {props.hint ? (
          <span className="font-normal text-low"> {props.hint}</span>
        ) : null}
      </label>
      {props.children}
      {props.error ? (
        <p id={`${id}-error`} className="text-xs text-(--danger-11)">
          {props.error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The feedback form. Sends to Linear through a server action, and works
 * without JavaScript too.
 */
export function FeedbackForm(props: { items: RoadmapItem[] }) {
  const { items } = props;
  const { feedbackItemId, setFeedbackItemId } = useRoadmap();
  const [state, formAction, pending] = useActionState(
    submitRoadmapFeedback,
    INITIAL_STATE,
  );

  if (state.status === "sent") {
    return (
      <div
        role="status"
        className="flex min-h-96 flex-col items-center justify-center gap-4 rounded-xl border-[0.5px] bg-subtle p-8 text-center"
      >
        <CircleCheckIcon
          aria-hidden
          strokeWidth={1.5}
          className="size-10 animate-slide-up-fade text-(--green-10) animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
        />
        <div className="flex flex-col gap-1.5">
          <p className="font-accent text-2xl font-medium">
            Thanks, {state.firstName}.
          </p>
          <p className="max-w-sm text-sm leading-relaxed text-balance text-low">
            Your feedback is in the Linear workspace where we plan our work. If
            we have questions, we&apos;ll reply by email.
          </p>
        </div>
      </div>
    );
  }

  const values = state.status === "idle" ? null : state.values;
  const errors = state.status === "invalid" ? state.errors : {};
  /** The props every control takes from its field name. */
  const control = (name: FeedbackField) => {
    const id = getFeedbackFieldId(name);
    return {
      id,
      name,
      defaultValue: values?.[name],
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${id}-error` : undefined,
    };
  };

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        // React resets a form once its `action` is done, and doesn't put the
        // controlled "About" select back afterwards: submit in a transition
        // instead. `action` stays for browsers without JavaScript.
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className="relative flex flex-col gap-4 rounded-xl border-[0.5px] bg-subtle p-5 md:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="firstName" label="First name" error={errors.firstName}>
          <input
            {...control("firstName")}
            required
            // oxlint-disable-next-line jsx-a11y/autocomplete-valid -- a valid WHATWG token the rule misses
            autoComplete="given-name"
            placeholder="Ada"
            className={clsx(INPUT_CLASS_NAME, "h-10 px-3")}
          />
        </Field>
        <Field name="lastName" label="Last name" error={errors.lastName}>
          <input
            {...control("lastName")}
            required
            // oxlint-disable-next-line jsx-a11y/autocomplete-valid -- a valid WHATWG token the rule misses
            autoComplete="family-name"
            placeholder="Lovelace"
            className={clsx(INPUT_CLASS_NAME, "h-10 px-3")}
          />
        </Field>
        <Field name="email" label="Work email" error={errors.email}>
          <input
            {...control("email")}
            type="email"
            required
            autoComplete="email"
            placeholder="ada@company.com"
            className={clsx(INPUT_CLASS_NAME, "h-10 px-3")}
          />
        </Field>
        <Field
          name="company"
          label="Company"
          hint="(optional)"
          error={errors.company}
        >
          <input
            {...control("company")}
            autoComplete="organization"
            placeholder="Analytical Engines"
            className={clsx(INPUT_CLASS_NAME, "h-10 px-3")}
          />
        </Field>
      </div>
      <Field name="itemId" label="About" error={errors.itemId}>
        <div className="relative">
          <select
            {...control("itemId")}
            // Controlled: the projects' buttons pick it too.
            defaultValue={undefined}
            value={feedbackItemId}
            onChange={(event) => setFeedbackItemId(event.target.value)}
            className={clsx(INPUT_CLASS_NAME, "h-10 appearance-none pr-9 pl-3")}
          >
            <option value="">Something not on the roadmap</option>
            {UPCOMING_STATUSES.map((status) => {
              const group = items.filter((item) => item.status === status);
              return group.length > 0 ? (
                <optgroup key={status} label={ROADMAP_STATUS_LABELS[status]}>
                  {group.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </optgroup>
              ) : null;
            })}
          </select>
          <ChevronDownIcon
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-low"
          />
        </div>
      </Field>
      <Field
        name="message"
        label="What should we prioritize?"
        error={errors.message}
      >
        <textarea
          {...control("message")}
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder="The problem you want solved, a workflow Argos should cover, or why a project above matters to your team."
          className={clsx(
            INPUT_CLASS_NAME,
            "resize-y px-3 py-2.5 leading-relaxed",
          )}
        />
      </Field>
      {/* A honeypot: hidden from people, filled in by bots. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] size-px overflow-hidden"
      >
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.status === "error" ? (
        <p
          role="alert"
          className="rounded-lg border-[0.5px] border-(--danger-7) bg-(--danger-2) px-3 py-2 text-sm text-(--danger-11)"
        >
          {state.message}
        </p>
      ) : null}
      <div className="flex flex-col gap-3">
        <Button
          type="submit"
          size="large"
          disabled={pending}
          aria-disabled={pending || undefined}
          className="w-full justify-center py-2!"
        >
          {pending ? (
            <LoaderCircleIcon className="animate-spin" />
          ) : (
            <SendIcon />
          )}
          {pending ? "Sending…" : "Send feedback"}
        </Button>
        <p className="text-center text-xs text-low">
          We use your details only to follow up on this request. See our{" "}
          <NextLink href="/privacy" className="underline hover:text-default">
            privacy policy
          </NextLink>
          .
        </p>
      </div>
    </form>
  );
}
