import { describe, expect, test } from "vitest";
import { Iteration } from "../types.js";
import { findIterationByDate, getSprintDates } from "./github.js";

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

describe("getSprintDates", () => {
  const iteration: Iteration = {
    title: "#1",
    duration: 14,
    startDate: "2025-08-13",
  };

  test("should calculate default sprint start and end dates from iteration", () => {
    // ACT
    const dates = getSprintDates(iteration);

    // ASSERT
    expect(dates.startDate).toStrictEqual(new Date("2025-08-13T00:00:00.000Z"));
    expect(dates.endDate).toStrictEqual(new Date("2025-08-26T23:59:59.999Z"));
  });

  test("should prefer custom sprint dates over the iteration dates", () => {
    // ARRANGE
    const customStart = new Date("2025-08-15T00:00:00.000Z");
    const customEnd = new Date("2025-08-28T00:00:00.000Z");

    // ACT
    const dates = getSprintDates(iteration, { startDate: customStart, endDate: customEnd });

    // ASSERT
    expect(dates.startDate).toStrictEqual(customStart);
    expect(dates.endDate).toStrictEqual(customEnd);
  });
});
