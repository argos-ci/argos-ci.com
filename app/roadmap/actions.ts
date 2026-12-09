"use server";

import { z } from "zod";

import { SITE_URL } from "@/lib/agents";
import {
  checkIsLinearConfigured,
  createLinearFeedbackIssue,
  getLinearRoadmapProjects,
} from "@/lib/linear";

const FeedbackSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name.").max(100),
  lastName: z.string().trim().min(1, "Enter your last name.").max(100),
  email: z
    .string()
    .trim()
    .max(320)
    .pipe(z.email("Enter a valid email address.")),
  company: z.string().trim().max(200),
  itemId: z.string().max(100),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more, 10 characters at least.")
    .max(5000, "Keep it under 5,000 characters."),
});

type FeedbackValues = z.input<typeof FeedbackSchema>;

export type FeedbackField = keyof FeedbackValues;

export type FeedbackState =
  | { status: "idle" }
  | {
      status: "invalid";
      values: FeedbackValues;
      errors: Partial<Record<FeedbackField, string>>;
    }
  | { status: "error"; values: FeedbackValues; message: string }
  | { status: "sent"; firstName: string };

function readValues(formData: FormData): FeedbackValues {
  return Object.fromEntries(
    FeedbackSchema.keyof().options.map((field) => {
      const value = formData.get(field);
      return [field, typeof value === "string" ? value : ""];
    }),
  ) as FeedbackValues;
}

function quote(text: string): string {
  return text
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
}

function truncate(text: string, length: number): string {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > length
    ? `${line.slice(0, length - 1).trimEnd()}…`
    : line;
}

/**
 * Files feedback sent from /roadmap as an issue in Linear, in the roadmap
 * project it is about. A filled-in honeypot field (`website`, hidden from
 * people) means a bot: it gets the success state and nothing is filed.
 */
export async function submitRoadmapFeedback(
  _previous: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const values = readValues(formData);
  const parsed = FeedbackSchema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<FeedbackField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as FeedbackField;
      errors[field] ??= issue.message;
    }
    return { status: "invalid", values, errors };
  }
  const feedback = parsed.data;

  if (formData.get("website")) {
    return { status: "sent", firstName: feedback.firstName };
  }

  if (!checkIsLinearConfigured()) {
    return {
      status: "error",
      values,
      message:
        "The form can't send right now. Email us at contact@argos-ci.com instead.",
    };
  }

  try {
    // Only a project on the roadmap: the form must not reach the others.
    const project = feedback.itemId
      ? (await getLinearRoadmapProjects()).find(
          (candidate) => candidate.id === feedback.itemId,
        )
      : undefined;
    const name = `${feedback.firstName} ${feedback.lastName}`;
    await createLinearFeedbackIssue({
      title: `Roadmap feedback: ${truncate(feedback.message, 72)}`,
      projectId: project?.id ?? null,
      description: [
        `**From:** ${name} ([${feedback.email}](mailto:${feedback.email}))${feedback.company ? `, ${feedback.company}` : ""}`,
        `**About:** ${project ? project.name : "Something not on the roadmap"}`,
        `**Sent from:** ${SITE_URL}/roadmap`,
        "",
        quote(feedback.message),
      ].join("\n"),
    });
  } catch (error) {
    console.error("Filing roadmap feedback in Linear failed", error);
    return {
      status: "error",
      values,
      message:
        "Something went wrong and your feedback wasn't sent. Try again, or email us at contact@argos-ci.com.",
    };
  }

  return { status: "sent", firstName: feedback.firstName };
}
