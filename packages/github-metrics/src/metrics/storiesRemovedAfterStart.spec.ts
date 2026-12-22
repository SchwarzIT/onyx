import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { createTestClient } from "../utils/client.spec.js";
import { getStoriesRemovedAfterStart } from "./storiesRemovedAfterStart.js";

describe("storiesRemovedAfterStart.ts", () => {
  const mockClient = createTestClient();

  beforeEach(() => {
    vi.resetAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    // restoring date after each test run
    vi.useRealTimers();
  });

  test("should calculate stories removed after sprint start with status removed", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      // Normal active story
      { iteration: "#1", status: "finished", updatedAt: "2025-08-15T10:00:00Z" },
      // Story removed after start (updatedAt > sprint start)
      { iteration: "#1", status: "removed", updatedAt: "2025-08-16T12:00:00Z" },
      // Story with stateReason NOT_PLANNED closed after start
      { iteration: "#1", stateReason: "NOT_PLANNED", closedAt: "2025-08-18T12:00:00Z" },
      // Story archived after start
      { iteration: "#1", isArchived: true, updatedAt: "2025-08-17T12:00:00Z" },
      // Story in another iteration
      { iteration: "#2", status: "removed", updatedAt: "2025-08-28T12:00:00Z" },
    ]);

    // ACT
    const data = await getStoriesRemovedAfterStart({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      stories: 3,
      removedStories: 3,
      items: 4,
      iteration: "#1",
    });
  });

  test("should support custom isRemoved predicate", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { iteration: "#1", effort: 5 },
      { iteration: "#1", effort: 3, type: "Task" },
    ]);

    // ACT
    const data = await getStoriesRemovedAfterStart({
      client: mockClient,
      isRemoved: (item) => item.type === "Task",
    });

    // ASSERT
    expect(data).toStrictEqual({
      stories: 1,
      removedStories: 1,
      items: 2,
      iteration: "#1",
    });
  });

  test("should return 0 when no stories are removed", async () => {
    // ARRANGE
    const mockDate = new Date(2025, 7, 20);
    vi.setSystemTime(mockDate);

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { iteration: "#1", status: "finished" },
    ]);

    // ACT
    const data = await getStoriesRemovedAfterStart({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      stories: 0,
      removedStories: 0,
      items: 1,
      iteration: "#1",
    });
  });
});
