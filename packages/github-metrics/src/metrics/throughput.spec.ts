import { beforeEach, describe, expect, test, vi } from "vitest";
import { createTestClient } from "../utils/client.spec.js";
import { getThroughput } from "./throughput.js";

describe("throughput.ts", () => {
  const mockClient = createTestClient();

  beforeEach(() => {
    vi.resetAllMocks();
  });

  test("should calculate the throughput of the selected iteration", async () => {
    // ARRANGE
    mockClient.options.iteration = new Date("2025-08-20T00:00:00.000Z");

    vi.spyOn(mockClient, "getAllIterations").mockResolvedValue([
      { title: "#1", duration: 14, startDate: "2025-08-13" },
      { title: "#2", duration: 14, startDate: "2025-08-27" },
    ]);
    vi.spyOn(mockClient, "getAllItems").mockResolvedValue([
      { status: "finished", iteration: "#1" },
      { status: "finished", iteration: "#1" },
      { status: undefined, iteration: "#1" },
      { status: "finished", iteration: "#2" },
    ]);

    // ACT
    const data = await getThroughput({ client: mockClient });

    // ASSERT
    expect(data).toStrictEqual({
      throughput: 2,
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
    const promise = getThroughput({ client: mockClient });

    // ASSERT
    await expect(promise).rejects.toThrowError();
  });
});
