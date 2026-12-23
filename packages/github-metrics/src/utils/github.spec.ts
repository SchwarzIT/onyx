import { describe, expect, test } from "vitest";
import { Iteration } from "../types.js";
import { findIterationByDate, getSprintStartDate } from "./github.js";

describe("findIterationByDate", () => {
  test.each<{
    date: Date;
    expected: Iteration["title"];
  }>([
    { date: new Date("2025-08-13T00:00:00.000Z"), expected: "#1" },
    { date: new Date("2025-08-20T00:00:00.000Z"), expected: "#1" },
    { date: new Date("2025-08-26T23:59:59.999Z"), expected: "#1" },
    { date: new Date("2025-08-27T00:00:00.000Z"), expected: "#2" },
    { date: new Date("2025-09-09T23:59:59.999Z"), expected: "#2" },
  ])("should find the iteration $expected for date $date", ({ date, expected }) => {
    // ACT
    const iteration = findIterationByDate(
      [
        { title: "#1", duration: 14, startDate: "2025-08-13" },
        { title: "#2", duration: 14, startDate: "2025-08-27" },
      ],
      date,
    );

    // ASSERT
    expect(iteration.title).toBe(expected);
  });

  test("should throw error if no iteration is found", () => {
    // ASSERT
    expect(() =>
      findIterationByDate(
        [{ title: "#1", duration: 14, startDate: "2025-08-13" }],
        new Date("2025-08-12T23:59:59.999Z"),
      ),
    ).toThrowError();
  });
});

describe("getSprintStartDate", () => {
  const iteration: Iteration = {
    title: "#1",
    duration: 14,
    startDate: "2025-08-13",
  };

  test("should use the start date of the iteration by default", () => {
    // ACT
    const startDate = getSprintStartDate(iteration);

    // ASSERT
    expect(startDate).toStrictEqual(new Date("2025-08-13T00:00:00.000Z"));
  });

  test("should prefer a custom start date over the iteration start date", () => {
    // ARRANGE
    const customStart = new Date("2025-08-15T00:00:00.000Z");

    // ACT
    const startDate = getSprintStartDate(iteration, { startDate: customStart });

    // ASSERT
    expect(startDate).toStrictEqual(customStart);
  });
});
