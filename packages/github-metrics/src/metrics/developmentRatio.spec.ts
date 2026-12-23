import { beforeEach, describe, expect, test, vi } from "vitest";
import { createTestClient } from "../utils/client.spec.js";
import { getDevelopmentRatio } from "./developmentRatio.js";

describe("developmentRatio.ts", () => {
  const mockClient = createTestClient();

  beforeEach(() => {
    vi.resetAllMocks();
  });

  test("should calculate the development ratio for the current sprint", async () => {
    // ARRANGE
    mockClient.options.iteration = new Date("2025-08-20T00:00:00.000Z");

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { effort: undefined, iteration: "#1" },
      { effort: 1, iteration: "#1", type: "Task" },
      { effort: 3, iteration: "#1", type: "Feature" },
      { effort: 2, iteration: "#1", type: "Bug" },
      { effort: 5, iteration: "#2" },
    ]);

    // ACT
    const data = await getDevelopmentRatio({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      ratio: 0.5,
      development: 1,
      developmentItems: 1,
      items: 3,
      iteration: "#1",
    });
  });

  test("should calculate the development ratio for a specific sprint", async () => {
    // ARRANGE
    mockClient.options.iteration = new Date("2025-08-27T00:00:00.000Z");

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { effort: 1, iteration: "#1" },
      { effort: 2, iteration: "#2", type: "Feature" },
      { effort: 2, iteration: "#2", type: "Bug" },
    ]);

    // ACT
    const data = await getDevelopmentRatio({
      client: mockClient,
    });

    // ASSERT
    expect(data).toStrictEqual({
      ratio: 0.5,
      development: 1,
      developmentItems: 1,
      items: 2,
      iteration: "#2",
    });
  });

  test("should support custom development issue types", async () => {
    // ARRANGE
    mockClient.options.iteration = new Date("2025-08-20T00:00:00.000Z");

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { effort: 2, iteration: "#1", type: "Task" },
      { effort: 3, iteration: "#1", type: "Feature" },
      { effort: 5, iteration: "#1", type: "Bug" },
    ]);

    // ACT
    const data = await getDevelopmentRatio({
      client: mockClient,
      type: ["Feature", "Task"],
    });

    // ASSERT
    expect(data).toStrictEqual({
      ratio: 0.5,
      development: 2,
      developmentItems: 2,
      items: 3,
      iteration: "#1",
    });
  });

  test("should calculate the development ratio when the data is empty", async () => {
    // ARRANGE
    mockClient.options.iteration = new Date("2025-08-20T00:00:00.000Z");

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([{ effort: undefined, iteration: "#1" }]);

    // ACT
    const data = await getDevelopmentRatio({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      ratio: 0,
      development: 0,
      developmentItems: 0,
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
    const promise = getDevelopmentRatio({ client: mockClient });

    // ASSERT
    await expect(promise).rejects.toThrowError();
  });
});
