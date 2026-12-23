import type { createClient } from "./utils/client.js";

export type CreateClientOptions = {
  /**
   * Name of the GitHub organization
   *
   * @example
   *   "SchwarzIT";
   */
  organization: string;
  /**
   * ID of the GitHub project.
   */
  projectId: number;
  /**
   * GitHub token to use for authentication. It is recommended to use an environment variable for
   * this and NOT include it in any public code or commit.
   *
   * To get a GitHub token, go to: https://github.com/settings/tokens and create a new token with
   * scope "read:project".
   *
   * @example
   *   `authToken: process.env.GITHUB_TOKEN`;
   */
  authToken: string;
  /**
   * Only items that are assigned to this iteration will be considered.
   * Any date can be passed, the matching iteration will be determined automatically.
   */
  iteration: Date;
  /**
   * Maps your custom project field names to functional names used by this client.
   */
  fields: ClientProjectFields;
  /**
   * Fetch function to use for making HTTP requests.
   *
   * @private Only intended for internal usage / testing
   * @default `global.fetch`
   */
  fetch?: typeof global.fetch;
};

export type ClientProjectFields = {
  /**
   * Name of the numeric field that represents your Story effort/size/estimation.
   *
   * @example
   *   "Effort";
   */
  effort: string;
  /**
   * Name of the numeric field that represents the actual effort spent on a Story.
   * Required for the `getEstimationDeviation` metric.
   *
   * @example
   *   "Actual effort (d)";
   */
  actualEffort?: string;
  /**
   * Name of the iteration field that represents your iteration/sprint.
   *
   * @example
   *   "Iteration";
   */
  iteration: string;
  /**
   * Maps your custom status field names to functional names used by this client.
   */
  status: ClientProjectStatusFields;
};

export type ClientProjectStatusFields = {
  /**
   * The field name that represents the status of an item.
   */
  fieldName: string;
  /**
   * Maps your custom select option values to functional values used by this client.
   */
  options: {
    finished: string;
    removed?: string;
  };
};

export const ITEM_STATUS = ["finished", "removed"] as const;
export type ItemStatus = (typeof ITEM_STATUS)[number];

export type RunQueryOptions = {
  query: string;
  variables?: Record<string, unknown>;
};

export type Client = ReturnType<typeof createClient>;

export type GraphQLPageInfo = {
  hasNextPage: boolean;
  endCursor?: string;
};

export type Iteration = {
  title: string;
  startDate: DateString;
  duration: number;
};

export type DateString = `${string}-${string}-${string}`;

export type ProjectItem = {
  /**
   * Title of the iteration that the item is assigned to.
   */
  iteration?: string;
  /**
   * Story effort/size/estimation.
   */
  effort?: number;
  /**
   * Actual effort spent on the item.
   */
  actualEffort?: number;
  /**
   * Type of the issue.
   */
  type?: IssueType;
  status?: ItemStatus;
  /**
   * Timestamp when the item was assigned to the iteration.
   */
  iterationCreatedAt?: string;
  /**
   * Timestamp when the project item was created.
   */
  createdAt?: string;
  /**
   * Timestamp when the project item was last updated.
   */
  updatedAt?: string;
  /**
   * Timestamp when the content (issue) was closed.
   */
  closedAt?: string;
  /**
   * State reason when the issue was closed (e.g. "NOT_PLANNED" or "COMPLETED").
   */
  stateReason?: string;
  /**
   * Whether the project item is archived.
   */
  isArchived?: boolean;
};

export type IssueType = "Task" | "Feature" | "Bug";

export type IterationBasedMetricOptions = {
  client: Client;
  /**
   * Custom start date of the sprint. If not provided, client options or the iteration start date
   * will be used.
   */
  startDate?: Date;
  /**
   * Custom end date of the sprint. If not provided, client options or the iteration end date will
   * be used.
   */
  endDate?: Date;
};
