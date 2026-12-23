import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { createTestClient } from "../utils/client.spec.js";
import { getEstimationDeviation } from "./estimationDeviation.js";

describe("estimationDeviation.ts", () => {
  const mockClient = createTestClient();

  beforeEach(() => {
    vi.resetAllMocks();
    vi.useFakeTimers();
    mockClient.options.fields.actualEffort = "test-actual-effort";
  });

  afterEach(() => {
    // restoring date after each test run
    vi.useRealTimers();
    delete mockClient.options.fields.actualEffort;
  });

  test("should calculate the estimation deviation for the current sprint", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { effort: 2, actualEffort: 3, iteration: "#1", status: "finished" },
      { effort: 3, actualEffort: 3, iteration: "#1", status: "finished" },
      // ignored: not finished
      { effort: 5, actualEffort: 1, iteration: "#1" },
      // ignored: missing actual effort
      { effort: 5, iteration: "#1", status: "finished" },
      // ignored: missing estimation
      { actualEffort: 5, iteration: "#1", status: "finished" },
      // ignored: other iteration
      { effort: 1, actualEffort: 10, iteration: "#2", status: "finished" },
    ]);

    // ACT
    const data = await getEstimationDeviation({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      deviation: 120,
      totalEstimation: 5,
      totalActualEffort: 6,
      items: 2,
      iteration: "#1",
    });
  });

  test("should calculate the estimation deviation for a specific sprint", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { effort: 1, actualEffort: 1, iteration: "#1", status: "finished" },
      { effort: 4, actualEffort: 3, iteration: "#2", status: "finished" },
    ]);

    // ACT
    const data = await getEstimationDeviation({
      client: mockClient,
      iteration: new Date(2025, 7, 27),
    });

    // ASSERT
    expect(data).toStrictEqual({
      deviation: 75,
      totalEstimation: 4,
      totalActualEffort: 3,
      items: 1,
      iteration: "#2",
    });
  });

  test("should calculate the estimation deviation when data is empty", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([{ iteration: "#1" }]);

    // ACT
    const data = await getEstimationDeviation({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      deviation: 0,
      totalEstimation: 0,
      totalActualEffort: 0,
      items: 0,
      iteration: "#1",
    });
  });

  test("should throw error if actual effort field is not configured", async () => {
    // ARRANGE
    delete mockClient.options.fields.actualEffort;

    // ACT
    const promise = getEstimationDeviation({ client: mockClient });

    // ASSERT
    await expect(promise).rejects.toThrowError(/fields\.actualEffort/);
  });

  test("should throw error if iteration is not found", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 10);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([]);

    // ACT
    const promise = getEstimationDeviation({ client: mockClient });

    // ASSERT
    await expect(promise).rejects.toThrowError();
  });
});
