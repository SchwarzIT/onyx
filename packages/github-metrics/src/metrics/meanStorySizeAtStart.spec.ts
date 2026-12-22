import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { createTestClient } from "../utils/client.spec.js";
import { getMeanStorySizeAtStart } from "./meanStorySizeAtStart.js";

describe("meanStorySizeAtStart.ts", () => {
  const mockClient = createTestClient();

  beforeEach(() => {
    vi.resetAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    // restoring date after each test run
    vi.useRealTimers();
  });

  test("should calculate mean story size at sprint start", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      // Added before start (on 2025-08-10) -> included
      { effort: 2, iteration: "#1", iterationCreatedAt: "2025-08-10T10:00:00Z" },
      // Added at start (on 2025-08-13 00:00:00) -> included
      { effort: 4, iteration: "#1", iterationCreatedAt: "2025-08-13T00:00:00Z" },
      // Added after start (on 2025-08-15) -> excluded
      { effort: 10, iteration: "#1", iterationCreatedAt: "2025-08-15T12:00:00Z" },
      // No effort -> excluded
      { effort: undefined, iteration: "#1", iterationCreatedAt: "2025-08-10T10:00:00Z" },
      // Another iteration -> excluded
      { effort: 5, iteration: "#2" },
    ]);

    // ACT
    const data = await getMeanStorySizeAtStart({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      mean: 3,
      items: 2,
      iteration: "#1",
    });
  });

  test("should support custom sprint start date", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      // Added on Aug 13 (iteration start) -> included if sprint starts on Aug 14
      { effort: 2, iteration: "#1", iterationCreatedAt: "2025-08-13T10:00:00Z" },
      // Added on Aug 14 08:00 (before sprint start on Aug 14 09:00) -> included
      { effort: 4, iteration: "#1", iterationCreatedAt: "2025-08-14T08:00:00Z" },
      // Added on Aug 15 -> excluded
      { effort: 8, iteration: "#1", iterationCreatedAt: "2025-08-15T12:00:00Z" },
    ]);

    // ACT
    const data = await getMeanStorySizeAtStart({
      client: mockClient,
      startDate: new Date("2025-08-14T09:00:00Z"),
    });

    // ASSERT
    expect(data).toStrictEqual({
      mean: 3,
      items: 2,
      iteration: "#1",
    });
  });

  test("should calculate mean story size at start when items have no iterationCreatedAt", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { effort: 2, iteration: "#1" },
      { effort: 4, iteration: "#1" },
    ]);

    // ACT
    const data = await getMeanStorySizeAtStart({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      mean: 3,
      items: 2,
      iteration: "#1",
    });
  });

  test("should return 0 when data is empty", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([]);

    // ACT
    const data = await getMeanStorySizeAtStart({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      mean: 0,
      items: 0,
      iteration: "#1",
    });
  });
});
