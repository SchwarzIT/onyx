import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { createTestClient } from "../utils/client.spec.js";
import { getStoriesAddedAfterStart } from "./storiesAddedAfterStart.js";

describe("storiesAddedAfterStart.ts", () => {
  const mockClient = createTestClient();

  beforeEach(() => {
    vi.resetAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    // restoring date after each test run
    vi.useRealTimers();
  });

  test("should calculate stories added after sprint start", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      // Added before start -> not added after
      { iteration: "#1", iterationCreatedAt: "2025-08-10T10:00:00Z" },
      { iteration: "#1", iterationCreatedAt: "2025-08-13T00:00:00Z" },
      // Added after start -> counted
      { iteration: "#1", iterationCreatedAt: "2025-08-15T12:00:00Z" },
      { iteration: "#1", iterationCreatedAt: "2025-08-16T12:00:00Z" },
      // Another iteration -> ignored
      { iteration: "#2", iterationCreatedAt: "2025-08-28T12:00:00Z" },
    ]);

    // ACT
    const data = await getStoriesAddedAfterStart({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      stories: 2,
      addedStories: 2,
      items: 4,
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
      // Added on Aug 13 (before custom start on Aug 14) -> not added after
      { iteration: "#1", iterationCreatedAt: "2025-08-13T10:00:00Z" },
      // Added on Aug 15 -> counted
      { iteration: "#1", iterationCreatedAt: "2025-08-15T12:00:00Z" },
    ]);

    // ACT
    const data = await getStoriesAddedAfterStart({
      client: mockClient,
      startDate: new Date("2025-08-14T00:00:00Z"),
    });

    // ASSERT
    expect(data).toStrictEqual({
      stories: 1,
      addedStories: 1,
      items: 2,
      iteration: "#1",
    });
  });

  test("should return 0 if no stories added after start", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { iteration: "#1", iterationCreatedAt: "2025-08-10T10:00:00Z" },
    ]);

    // ACT
    const data = await getStoriesAddedAfterStart({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      stories: 0,
      addedStories: 0,
      items: 1,
      iteration: "#1",
    });
  });
});
