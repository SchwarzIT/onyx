import { beforeEach, describe, expect, test, vi } from "vitest";
import { createTestClient } from "../utils/client.spec.js";
import { getPlanningReliability } from "./planningReliability.js";

describe("planningReliability.ts", () => {
  const mockClient = createTestClient();

  beforeEach(() => {
    vi.resetAllMocks();
  });

  test("should calculate the planning reliability of the selected iteration", async () => {
    // ARRANGE
    mockClient.options.iteration = new Date("2025-08-20T00:00:00.000Z");

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { effort: undefined, iteration: "#1" },
      { effort: 2, iteration: "#1", status: "finished" },
      { effort: 3, iteration: "#1", status: "finished" },
      { effort: 5, iteration: "#1" },
      { effort: 5, iteration: "#2" },
    ]);

    // ACT
    const data = await getPlanningReliability({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      reliability: 50,
      finishedItems: 2,
      items: 3,
      iteration: "#1",
    });
  });

  test("should calculate the planning reliability when data is empty", async () => {
    // ARRANGE
    mockClient.options.iteration = new Date("2025-08-20T00:00:00.000Z");

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([{ effort: undefined, iteration: "#1" }]);

    // ACT
    const data = await getPlanningReliability({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      reliability: 0,
      finishedItems: 0,
      items: 0,
      iteration: "#1",
    });
  });

  test("should throw error if iteration is not found", async () => {
    // ARRANGE
    mockClient.options.iteration = new Date("2025-08-10T00:00:00.000Z");

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([]);

    // ACT
    const promise = getPlanningReliability({ client: mockClient });

    // ASSERT
    await expect(promise).rejects.toThrowError();
  });
});
