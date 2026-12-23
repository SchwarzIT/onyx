import type {
  Client,
  CreateClientOptions,
  GraphQLPageInfo,
  IssueType,
  ItemStatus,
  Iteration,
  ProjectItem,
  RunQueryOptions,
  IterationBasedMetricOptions,
} from "../types.js";
import { findIterationByDate, getSprintDates } from "./github.js";

/**
 * Creates a new client that can be used to collect metrics from a GitHub project / interact with
 * the GitHub GraphQL API.
 */
export function createClient(options: CreateClientOptions) {
  const cache = new Map<string, Promise<unknown>>();

  /**
   * Runs the given GraphQL query on the GitHub API.
   * Caches the fetch promises to ensure performance and avoid parallel reqeusts.
   */
  async function runQuery<T>(runOptions: RunQueryOptions) {
    const cacheKey = JSON.stringify(runOptions);
    if (!cache.has(cacheKey)) {
      const promise = queryGraphQl<T>(runOptions);
      cache.set(cacheKey, promise);
    }
    return cache.get(cacheKey) as Promise<T>;
  }

  async function queryGraphQl<T>(runOptions: RunQueryOptions) {
    const _fetch = options.fetch ?? global.fetch;

    const body = JSON.stringify(runOptions);
    const response = await _fetch("https://api.github.com/graphql", {
      method: "POST",
      body,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${options.authToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Error fetching data from GitHub: ${await response.text()}`);
    }

    const json = (await response.json()) as { data: T; errors?: unknown[] };

    if (json.errors?.length) {
      throw new Error(`GraphQL query failed: ${JSON.stringify(json.errors, null, 2)}`);
    }

    return json.data;
  }

  /**
   * Gets all available iterations sorted ascending from the oldest to the newest.
   */
  async function getAllIterations(): Promise<Iteration[]> {
    type QueryResult = {
      organization: {
        projectV2: {
          field: {
            configuration?: {
              completedIterations: Iteration[];
              iterations: Iteration[];
            };
          } | null;
        } | null;
      } | null;
    };

    const query = `
  query GetAllIterationsByField(
    $org: String!
    $projectId: Int!
    $fieldName: String!
  ) {
    organization(login: $org) {
      projectV2(number: $projectId) {
        field(name: $fieldName) {
          ... on ProjectV2IterationField {
            configuration {
              completedIterations {
                title
                startDate
                duration
              }
              iterations {
                title
                startDate
                duration
              }
            }
          }
        }
      }
    }
  }`;

    const data = await runQuery<QueryResult>({
      query,
      variables: {
        org: options.organization,
        projectId: options.projectId,
        fieldName: options.fields.iteration,
      },
    });

    const project = data.organization?.projectV2;
    if (!project) {
      throw new Error(
        `GitHub project #${options.projectId} in organization "${options.organization}" could not be found or is not accessible with the provided authToken. Ensure the token has the "read:project" scope (classic PAT) or organization "Projects: Read" access.`,
      );
    }

    if (!project.field?.configuration) {
      throw new Error(
        `Iteration field "${options.fields.iteration}" was not found on GitHub project #${options.projectId} in organization "${options.organization}".`,
      );
    }

    const iterations = [
      // in completedIterations, the latest iteration is the first item so we reverse
      // here to have all iterations be started from first to last.
      // copy before reversing so the cached query result is not mutated
      ...[...project.field.configuration.completedIterations].reverse(),
      ...project.field.configuration.iterations,
    ];

    return iterations;
  }

  /**
   * Gets a list of all available items in the project.
   */
  async function getAllItems(): Promise<ProjectItem[]> {
    type IterationField = {
      __typename: "ProjectV2ItemFieldIterationValue";
      title: string;
      createdAt?: string;
      field: {
        name: string;
      };
    };

    type NumberField = {
      __typename: "ProjectV2ItemFieldNumberValue";
      number: number;
      field: {
        name: string;
      };
    };

    type SingleSelectField = {
      __typename: "ProjectV2ItemFieldSingleSelectValue";
      name: string;
      field: {
        name: string;
      };
    };

    type ProjectItemsResult = {
      items: {
        nodes: {
          createdAt?: string;
          updatedAt?: string;
          isArchived?: boolean;
          content?: {
            issueType?: { name: IssueType };
            closedAt?: string;
            stateReason?: string;
          };
          fieldValues: {
            nodes: (IterationField | NumberField | SingleSelectField | { __typename?: never })[];
          };
        }[];
        pageInfo: GraphQLPageInfo;
      };
    };

    type QueryResult = {
      organization: {
        projectV2: ProjectItemsResult | null;
      } | null;
    };

    const query = `
query GetAllIssues(
  $org: String!
  $projectId: Int!
  $after: String
) {
  organization(login: $org) {
    projectV2(number: $projectId) {
      items(first: 100, after: $after, archivedStates: [ARCHIVED, NOT_ARCHIVED]) {
        nodes {
          createdAt
          updatedAt
          isArchived
          content {
            ... on Issue {
              issueType {
                name
              }
              closedAt
              stateReason
            }
          }
          fieldValues(first: 100) {
            nodes {
              ... on ProjectV2ItemFieldIterationValue {
                title
                createdAt
                __typename
                field {
                  ... on ProjectV2FieldCommon {
                    name
                  }
                }
              }
              ... on ProjectV2ItemFieldNumberValue {
                number
                __typename
                field {
                  ... on ProjectV2FieldCommon {
                    name
                  }
                }
              }
              ... on ProjectV2ItemFieldSingleSelectValue {
                __typename
                name
                field {
                  ... on ProjectV2FieldCommon {
                    name
                  }
                }
              }
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
}`;

    const results: ProjectItemsResult[] = [];
    let endCursor: string | undefined;

    // fetch all items
    while (true) {
      const data = await runQuery<QueryResult>({
        variables: {
          org: options.organization,
          projectId: options.projectId,
          after: endCursor,
        },
        query,
      });

      const project = data.organization?.projectV2;
      if (!project) {
        throw new Error(
          `GitHub project #${options.projectId} in organization "${options.organization}" could not be found or is not accessible with the provided authToken. Ensure the token has the "read:project" scope (classic PAT) or organization "Projects: Read" access.`,
        );
      }

      results.push(project);

      if (project.items.pageInfo.hasNextPage) {
        endCursor = project.items.pageInfo.endCursor;
      } else {
        break;
      }
    }

    // map data to fit our unified type
    return results.flatMap((result) => {
      return result.items.nodes.map<ProjectItem>((node) => {
        const iterationField = node.fieldValues.nodes.find(
          (field): field is IterationField =>
            field.__typename === "ProjectV2ItemFieldIterationValue" &&
            field.field.name === options.fields.iteration,
        );

        const effortField = node.fieldValues.nodes.find(
          (field): field is NumberField =>
            field.__typename === "ProjectV2ItemFieldNumberValue" &&
            field.field.name === options.fields.effort,
        );

        const actualEffortField = options.fields.actualEffort
          ? node.fieldValues.nodes.find(
              (field): field is NumberField =>
                field.__typename === "ProjectV2ItemFieldNumberValue" &&
                field.field.name === options.fields.actualEffort,
            )
          : undefined;

        const statusField = node.fieldValues.nodes.find(
          (field): field is SingleSelectField =>
            field.__typename === "ProjectV2ItemFieldSingleSelectValue" &&
            field.field.name === options.fields.status.fieldName,
        );

        const status = Object.entries(options.fields.status.options).find(
          ([_status, optionName]) => {
            return statusField?.name === optionName;
          },
        )?.[0] as ItemStatus | undefined;

        const item: ProjectItem = {
          iteration: iterationField?.title,
          effort: effortField?.number,
          actualEffort: actualEffortField?.number,
          type: node.content?.issueType?.name,
          status,
          iterationCreatedAt: iterationField?.createdAt,
          createdAt: node.createdAt,
          updatedAt: node.updatedAt,
          closedAt: node.content?.closedAt,
          stateReason: node.content?.stateReason,
          isArchived: node.isArchived,
        };

        // remove "undefined" values
        for (const key in item) {
          const _key = key as keyof typeof item;
          if (item[_key] == undefined) delete item[_key];
        }

        return item;
      });
    });
  }

  return {
    /**
     * Options passed when the client was created.
     */
    options,
    runQuery,
    getAllIterations,
    getAllItems,
  };
}

/**
 * Fetches all items and iterations and returns only the items that are part of the iteration
 * that the given date is in.
 */
export async function getAllItemsByIterationDate(
  client: Client,
  metricOptions?: Pick<IterationBasedMetricOptions, "startDate" | "endDate">,
) {
  // fetch iterations and items in parallel to speed up the process
  const [allIterations, allItems] = await Promise.all([
    client.getAllIterations(),
    client.getAllItems(),
  ]);

  const iteration = findIterationByDate(allIterations, client.options.iteration);
  const sprintDates = getSprintDates(iteration, metricOptions);
  const items = allItems.filter((item) => item.iteration === iteration.title);
  return { items, iteration, sprintDates };
}
