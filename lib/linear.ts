import { z } from "zod";

/**
 * The few calls the site makes to Linear's GraphQL API
 * (https://linear.app/developers/graphql): reading the projects shown on
 * /roadmap, and filing the feedback sent from it. Authenticated with
 * `LINEAR_API_KEY`, a personal API key with the Read and Create issues
 * permissions. Without it the roadmap shows the changelog alone and the
 * feedback form says it can't send.
 */

const LINEAR_API_URL = "https://api.linear.app/graphql";

/**
 * The project label that puts a Linear project on the public roadmap. Opt-in,
 * so an internal project never shows up by accident.
 */
const ROADMAP_LABEL = "Roadmap";

/** The team that receives roadmap feedback, by its key. */
const FEEDBACK_TEAM_KEY = "ARG";

/** The issue label added to feedback, when the workspace has one. */
const FEEDBACK_LABEL = "Feedback";

/**
 * How long the roadmap projects are cached, in seconds. Well under the page's
 * hourly revalidation, so the page is at most a little over an hour behind.
 */
const ROADMAP_REVALIDATE = 600;

/** The feedback team and label barely ever change: cache them for a day. */
const FEEDBACK_TARGET_REVALIDATE = 86_400;

function getApiKey(): string | null {
  return process.env.LINEAR_API_KEY || null;
}

export function checkIsLinearConfigured(): boolean {
  return getApiKey() !== null;
}

async function linearRequest<T>(input: {
  query: string;
  variables?: Record<string, unknown>;
  schema: z.ZodType<T>;
  /** Cache the response for this many seconds; omit for no cache. */
  revalidate?: number;
}): Promise<T> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("LINEAR_API_KEY is not set.");
  }
  const response = await fetch(LINEAR_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Personal API keys go in as is, without a "Bearer" prefix.
      Authorization: apiKey,
    },
    body: JSON.stringify({ query: input.query, variables: input.variables }),
    ...(input.revalidate
      ? { cache: "force-cache", next: { revalidate: input.revalidate } }
      : { cache: "no-store" }),
  });
  const json = (await response.json().catch(() => null)) as {
    data?: unknown;
    errors?: { message: string }[];
  } | null;
  if (!response.ok || !json || json.errors?.length) {
    const messages = json?.errors?.map((error) => error.message).join("; ");
    throw new Error(
      `Linear API request failed (${response.status})${messages ? `: ${messages}` : ""}`,
    );
  }
  return input.schema.parse(json.data);
}

const LinearProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  /** Linear's short summary, the one public line about the project. */
  description: z.string(),
  /** A Linear icon name ("Rocket") or an emoji shortcode (":rocket:"). */
  icon: z.string().nullable(),
  color: z.string(),
  /** Completion, from 0 to 1. */
  progress: z.number(),
  targetDate: z.string().nullable(),
  targetDateResolution: z
    .enum(["month", "quarter", "halfYear", "year"])
    .nullable(),
  sortOrder: z.number(),
  status: z.object({ type: z.enum(["planned", "started"]) }),
});

export type LinearProject = z.infer<typeof LinearProjectSchema>;

const RoadmapProjectsSchema = z.object({
  projects: z.object({ nodes: z.array(LinearProjectSchema) }),
});

const ROADMAP_PROJECTS_QUERY = /* GraphQL */ `
  query RoadmapProjects($label: String!) {
    projects(
      first: 50
      filter: {
        labels: { some: { name: { eqIgnoreCase: $label } } }
        status: { type: { in: ["planned", "started"] } }
      }
    ) {
      nodes {
        id
        name
        description
        icon
        color
        progress
        targetDate
        targetDateResolution
        sortOrder
        status {
          type
        }
      }
    }
  }
`;

let warnedMissingKey = false;

/**
 * The planned and in-progress projects labeled for the roadmap. Without an
 * API key, none. When Linear fails, none either: a Linear outage must not
 * fail a deploy or the markdown twin. Once cached, a failed refresh keeps
 * serving the projects the data cache has.
 */
export async function getLinearRoadmapProjects(): Promise<LinearProject[]> {
  if (!checkIsLinearConfigured()) {
    if (!warnedMissingKey) {
      warnedMissingKey = true;
      console.warn(
        "LINEAR_API_KEY is not set: the roadmap shows shipped updates only.",
      );
    }
    return [];
  }
  try {
    const data = await linearRequest({
      query: ROADMAP_PROJECTS_QUERY,
      variables: { label: ROADMAP_LABEL },
      schema: RoadmapProjectsSchema,
      revalidate: ROADMAP_REVALIDATE,
    });
    return data.projects.nodes;
  } catch (error) {
    console.error("Reading the roadmap projects from Linear failed", error);
    return [];
  }
}

const FeedbackTargetSchema = z.object({
  teams: z.object({ nodes: z.array(z.object({ id: z.string() })) }),
  issueLabels: z.object({
    nodes: z.array(
      z.object({
        id: z.string(),
        team: z.object({ id: z.string() }).nullable(),
      }),
    ),
  }),
});

const FEEDBACK_TARGET_QUERY = /* GraphQL */ `
  query FeedbackTarget($teamKey: String!, $label: String!) {
    teams(filter: { key: { eq: $teamKey } }) {
      nodes {
        id
      }
    }
    issueLabels(filter: { name: { eqIgnoreCase: $label } }) {
      nodes {
        id
        team {
          id
        }
      }
    }
  }
`;

const CreateIssueSchema = z.object({
  issueCreate: z.object({ success: z.boolean() }),
});

const CREATE_ISSUE_MUTATION = /* GraphQL */ `
  mutation CreateFeedbackIssue($input: IssueCreateInput!) {
    issueCreate(input: $input) {
      success
    }
  }
`;

/**
 * Files feedback as an issue of the feedback team, in the roadmap project it
 * is about (if any), with the feedback label when the workspace has it.
 */
export async function createLinearFeedbackIssue(input: {
  title: string;
  description: string;
  projectId: string | null;
}): Promise<void> {
  const target = await linearRequest({
    query: FEEDBACK_TARGET_QUERY,
    variables: { teamKey: FEEDBACK_TEAM_KEY, label: FEEDBACK_LABEL },
    schema: FeedbackTargetSchema,
    revalidate: FEEDBACK_TARGET_REVALIDATE,
  });
  const team = target.teams.nodes[0];
  if (!team) {
    throw new Error(`Linear team ${FEEDBACK_TEAM_KEY} not found.`);
  }
  // A workspace label, or one of the feedback team's own.
  const label = target.issueLabels.nodes.find(
    (candidate) => !candidate.team || candidate.team.id === team.id,
  );
  const result = await linearRequest({
    query: CREATE_ISSUE_MUTATION,
    variables: {
      input: {
        teamId: team.id,
        title: input.title,
        description: input.description,
        ...(input.projectId ? { projectId: input.projectId } : {}),
        ...(label ? { labelIds: [label.id] } : {}),
      },
    },
    schema: CreateIssueSchema,
  });
  if (!result.issueCreate.success) {
    throw new Error("Linear did not create the feedback issue.");
  }
}
