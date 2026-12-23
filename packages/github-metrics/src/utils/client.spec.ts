import { beforeEach, describe, expect, test, vi } from "vitest";
import { CreateClientOptions } from "../types.js";
import { createClient } from "./client.js";

const mockOptions: CreateClientOptions = {
  organization: "test-org",
  projectId: 1,
  authToken: "test-token",
  iteration: new Date("2025-08-27T00:00:00.000Z"),
  fields: {
    effort: "test-effort",
    iteration: "test-iteration",
    status: {
      fieldName: "test-status",
      options: {
        finished: "test-finished",
      },
    },
  },
};

/**
 * Creates a client with a copy of the mock options so tests can safely mutate `client.options`.
 */
export function createTestClient() {
  return createClient({
    ...mockOptions,
    fields: {
      ...mockOptions.fields,
      status: {
        ...mockOptions.fields.status,
        options: { ...mockOptions.fields.status.options },
      },
    },
  });
}

describe("createClient", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  test("should create client", () => {
    // ACT
    const client = createTestClient();

    // ASSERT
    expect(client.options).toStrictEqual(mockOptions);
  });

  describe("runQuery", () => {
    test("should return response data", async () => {
      // ARRANGE
      const client = createTestClient();

      const fetchSpy = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({ data: { foo: "bar" } }),
      });

      client.options.fetch = fetchSpy;

      // ACT
      const data = await client.runQuery({ query: "test-query", variables: { a: "foo" } });

      // ASSERT
      expect(data).toStrictEqual({ foo: "bar" });

      expect(fetchSpy).toHaveBeenCalledExactlyOnceWith(
        "https://api.github.com/graphql",
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            Authorization: "Bearer test-token",
          }),
          body: '{"query":"test-query","variables":{"a":"foo"}}',
        }),
      );
    });

    test("should throw error if response is not ok", async () => {
      // ARRANGE
      const client = createTestClient();

      const fetchSpy = vi.fn().mockResolvedValue({
        ok: false,
        text: vi.fn().mockResolvedValue("test-error"),
      });

      client.options.fetch = fetchSpy;

      // ACT
      const queryPromise = client.runQuery({ query: "test-query", variables: { a: "foo" } });

      // ASSERT
      await expect(queryPromise).rejects.toThrowError("test-error");
    });

    test("should throw error if query contains errors", async () => {
      // ARRANGE
      const client = createTestClient();

      const fetchSpy = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({ errors: ["test-error"] }),
      });

      client.options.fetch = fetchSpy;

      // ACT
      const queryPromise = client.runQuery({ query: "test-query", variables: { a: "foo" } });

      // ASSERT
      await expect(queryPromise).rejects.toThrowError("test-error");
    });

    test("should only fetch once for identical queries", async () => {
      // ARRANGE
      const client = createTestClient();

      const fetchSpy = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({ data: { foo: "bar" } }),
      });

      client.options.fetch = fetchSpy;

      // ACT
      const [first, second] = await Promise.all([
        client.runQuery({ query: "test-query", variables: { a: "foo" } }),
        client.runQuery({ query: "test-query", variables: { a: "foo" } }),
      ]);

      // ASSERT
      expect(first).toStrictEqual({ foo: "bar" });
      expect(second).toStrictEqual({ foo: "bar" });
      expect(fetchSpy).toHaveBeenCalledOnce();
    });

    test("should not share cached results between clients", async () => {
      // ARRANGE
      const clientA = createTestClient();
      const clientB = createTestClient();

      clientA.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({ data: { client: "a" } }),
      });
      clientB.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({ data: { client: "b" } }),
      });

      // ACT
      const dataA = await clientA.runQuery({ query: "test-query" });
      const dataB = await clientB.runQuery({ query: "test-query" });

      // ASSERT
      expect(dataA).toStrictEqual({ client: "a" });
      expect(dataB).toStrictEqual({ client: "b" });
    });
  });

  describe("getAllIterations", () => {
    test("should get all iterations", async () => {
      // ARRANGE
      const client = createTestClient();

      const fetchSpy = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: {
                field: {
                  configuration: {
                    completedIterations: [
                      {
                        title: "#1 STARTING ONYXVER",
                        startDate: "2024-02-07",
                        duration: 14,
                      },
                      {
                        title: "#0 INCEPTIONYX",
                        startDate: "2024-01-24",
                        duration: 14,
                      },
                    ],
                    iterations: [
                      {
                        title: "#2 THE CHAMBER OF SECRONYX",
                        startDate: "2024-02-21",
                        duration: 14,
                      },
                      {
                        title: "#3 THE FELLOWSHIP OF THE RONYX",
                        startDate: "2024-03-06",
                        duration: 14,
                      },
                    ],
                  },
                },
              },
            },
          },
        }),
      });

      client.options.fetch = fetchSpy;

      // ACT
      const iterations = await client.getAllIterations();

      // ASSERT
      expect(iterations).toStrictEqual([
        {
          title: "#0 INCEPTIONYX",
          startDate: "2024-01-24",
          duration: 14,
        },
        {
          title: "#1 STARTING ONYXVER",
          startDate: "2024-02-07",
          duration: 14,
        },
        {
          title: "#2 THE CHAMBER OF SECRONYX",
          startDate: "2024-02-21",
          duration: 14,
        },
        {
          title: "#3 THE FELLOWSHIP OF THE RONYX",
          startDate: "2024-03-06",
          duration: 14,
        },
      ]);
    });

    test("should return the same order when called twice", async () => {
      // ARRANGE
      const client = createTestClient();

      client.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: {
                field: {
                  configuration: {
                    completedIterations: [
                      { title: "#1", startDate: "2024-02-07", duration: 14 },
                      { title: "#0", startDate: "2024-01-24", duration: 14 },
                    ],
                    iterations: [{ title: "#2", startDate: "2024-02-21", duration: 14 }],
                  },
                },
              },
            },
          },
        }),
      });

      // ACT
      const first = await client.getAllIterations();
      const second = await client.getAllIterations();

      // ASSERT
      expect(first.map(({ title }) => title)).toStrictEqual(["#0", "#1", "#2"]);
      expect(second).toStrictEqual(first);
    });

    test("should throw descriptive error when projectV2 is null", async () => {
      // ARRANGE
      const client = createTestClient();

      client.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: null,
            },
          },
        }),
      });

      // ACT & ASSERT
      await expect(client.getAllIterations()).rejects.toThrowError(
        /could not be found or is not accessible/,
      );
    });

    test("should throw descriptive error when the iteration field does not exist", async () => {
      // ARRANGE
      const client = createTestClient();

      client.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: { field: null },
            },
          },
        }),
      });

      // ACT & ASSERT
      await expect(client.getAllIterations()).rejects.toThrowError(/was not found/);
    });
  });

  describe("getAllItems", () => {
    test("should get and map all items", async () => {
      // ARRANGE
      const client = createTestClient();

      const fetchSpy = vi.fn().mockResolvedValue({
        ok: true,
        json: vi
          .fn()
          .mockResolvedValueOnce({
            data: {
              organization: {
                projectV2: {
                  items: {
                    nodes: [
                      {
                        content: {
                          issueType: {
                            name: "Bug",
                          },
                        },
                        fieldValues: {
                          nodes: [
                            {},
                            {
                              title: "Sprint 1",
                              __typename: "ProjectV2ItemFieldIterationValue",
                              field: {
                                name: "Sprint",
                              },
                            },
                            {
                              title: "#1",
                              __typename: "ProjectV2ItemFieldIterationValue",
                              field: {
                                name: mockOptions.fields.iteration,
                              },
                            },
                            {
                              number: 5,
                              __typename: "ProjectV2ItemFieldNumberValue",
                              field: {
                                name: "Effort",
                              },
                            },
                            {
                              number: 1.5,
                              __typename: "ProjectV2ItemFieldNumberValue",
                              field: {
                                name: mockOptions.fields.effort,
                              },
                            },
                            {
                              __typename: "ProjectV2ItemFieldSingleSelectValue",
                              name: mockOptions.fields.status.options.finished,
                              field: {
                                name: mockOptions.fields.status.fieldName,
                              },
                            },
                          ],
                        },
                      },
                    ],
                    pageInfo: {
                      hasNextPage: true,
                      endCursor: "test-cursor",
                    },
                  },
                },
              },
            },
          })
          .mockResolvedValueOnce({
            data: {
              organization: {
                projectV2: {
                  items: {
                    nodes: [
                      {
                        content: {},
                        fieldValues: {
                          nodes: [
                            {
                              title: "#2",
                              __typename: "ProjectV2ItemFieldIterationValue",
                              field: {
                                name: mockOptions.fields.iteration,
                              },
                            },
                            {
                              number: 42,
                              __typename: "ProjectV2ItemFieldNumberValue",
                              field: {
                                name: mockOptions.fields.effort,
                              },
                            },
                            {
                              __typename: "ProjectV2ItemFieldSingleSelectValue",
                              name: "something-else",
                              field: {
                                name: mockOptions.fields.status.fieldName,
                              },
                            },
                          ],
                        },
                      },
                    ],
                    pageInfo: {
                      hasNextPage: false,
                    },
                  },
                },
              },
            },
          }),
      });

      client.options.fetch = fetchSpy;

      // ACT
      const items = await client.getAllItems();

      // ASSERT
      expect(items).toStrictEqual([
        { iteration: "#1", effort: 1.5, type: "Bug", status: "finished" },
        { iteration: "#2", effort: 42 },
      ]);
    });

    test("should map the timestamp of when the item was assigned to the iteration", async () => {
      // ARRANGE
      const client = createTestClient();

      const fetchSpy = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: {
                items: {
                  nodes: [
                    {
                      content: {
                        issueType: { name: "Feature" },
                      },
                      fieldValues: {
                        nodes: [
                          {
                            title: "#1",
                            createdAt: "2025-08-02T10:00:00Z",
                            __typename: "ProjectV2ItemFieldIterationValue",
                            field: { name: mockOptions.fields.iteration },
                          },
                        ],
                      },
                    },
                  ],
                  pageInfo: { hasNextPage: false },
                },
              },
            },
          },
        }),
      });

      client.options.fetch = fetchSpy;

      // ACT
      const items = await client.getAllItems();

      // ASSERT
      expect(items).toStrictEqual([
        {
          iteration: "#1",
          type: "Feature",
          iterationCreatedAt: "2025-08-02T10:00:00Z",
        },
      ]);
    });

    test("should request the next page with the end cursor of the previous page", async () => {
      // ARRANGE
      const client = createTestClient();

      const page = (hasNextPage: boolean) => ({
        data: {
          organization: {
            projectV2: {
              items: {
                nodes: [],
                pageInfo: { hasNextPage, endCursor: "test-cursor" },
              },
            },
          },
        },
      });

      const fetchSpy = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValueOnce(page(true)).mockResolvedValueOnce(page(false)),
      });

      client.options.fetch = fetchSpy;

      // ACT
      await client.getAllItems();

      // ASSERT
      expect(fetchSpy).toHaveBeenCalledTimes(2);

      const getCursor = (call: number) =>
        JSON.parse(fetchSpy.mock.calls[call]![1].body).variables.after;

      expect(getCursor(0)).toBeUndefined();
      expect(getCursor(1)).toBe("test-cursor");
    });

    test("should map an effort of zero", async () => {
      // ARRANGE
      const client = createTestClient();

      client.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: {
                items: {
                  nodes: [
                    {
                      fieldValues: {
                        nodes: [
                          {
                            number: 0,
                            __typename: "ProjectV2ItemFieldNumberValue",
                            field: { name: mockOptions.fields.effort },
                          },
                        ],
                      },
                    },
                  ],
                  pageInfo: { hasNextPage: false },
                },
              },
            },
          },
        }),
      });

      // ACT
      const items = await client.getAllItems();

      // ASSERT
      expect(items).toStrictEqual([{ effort: 0 }]);
    });

    test("should map the removed status", async () => {
      // ARRANGE
      const client = createTestClient();
      client.options.fields.status.options.removed = "test-removed";

      client.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: {
                items: {
                  nodes: [
                    {
                      fieldValues: {
                        nodes: [
                          {
                            __typename: "ProjectV2ItemFieldSingleSelectValue",
                            name: "test-removed",
                            field: { name: mockOptions.fields.status.fieldName },
                          },
                        ],
                      },
                    },
                  ],
                  pageInfo: { hasNextPage: false },
                },
              },
            },
          },
        }),
      });

      // ACT
      const items = await client.getAllItems();

      // ASSERT
      expect(items).toStrictEqual([{ status: "removed" }]);
    });

    test("should map actual effort when field is configured", async () => {
      // ARRANGE
      const client = createTestClient();
      client.options.fields.actualEffort = "test-actual-effort";

      client.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: {
                items: {
                  nodes: [
                    {
                      fieldValues: {
                        nodes: [
                          {
                            number: 2,
                            __typename: "ProjectV2ItemFieldNumberValue",
                            field: { name: mockOptions.fields.effort },
                          },
                          {
                            number: 3.5,
                            __typename: "ProjectV2ItemFieldNumberValue",
                            field: { name: "test-actual-effort" },
                          },
                        ],
                      },
                    },
                  ],
                  pageInfo: { hasNextPage: false },
                },
              },
            },
          },
        }),
      });

      // ACT
      const items = await client.getAllItems();

      // ASSERT
      expect(items).toStrictEqual([{ effort: 2, actualEffort: 3.5 }]);
    });

    test("should throw descriptive error when projectV2 is null", async () => {
      // ARRANGE
      const client = createTestClient();

      client.options.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          data: {
            organization: {
              projectV2: null,
            },
          },
        }),
      });

      // ACT & ASSERT
      await expect(client.getAllItems()).rejects.toThrowError(
        /could not be found or is not accessible/,
      );
    });
  });
});
