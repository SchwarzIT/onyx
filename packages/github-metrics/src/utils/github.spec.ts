import { describe, expect, test } from "vitest";
import { Iteration } from "../types.js";
import { findIterationByDate, getSprintDates } from "./github.js";

describe("findIterationByDate", () => {
  test.each<{
    date: Date;
    expected: Iteration["title"];
  }>([
    { date: new Date(2025, 7, 13, 0, 0, 0, 0), expected: "#1" },
    { date: new Date(2025, 7, 20, 0, 0, 0, 0), expected: "#1" },
    { date: new Date(2025, 7, 26, 23, 59, 59, 999), expected: "#1" },
    { date: new Date(2025, 7, 27, 0, 0, 0, 0), expected: "#2" },
    { date: new Date(2025, 8, 9, 23, 59, 59, 999), expected: "#2" },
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
        new Date(2025, 7, 12, 23, 59, 59, 999),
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
    expect(dates.startDate).toStrictEqual(new Date(2025, 7, 13, 0, 0, 0, 0));
    expect(dates.endDate).toStrictEqual(new Date(2025, 7, 26, 23, 59, 59, 999));
  });

  test("should use clientConfig function to configure sprint dates", () => {
    // ACT
    const dates = getSprintDates(iteration, undefined, {
      startDate: (it) => {
        const d = new Date(it.startDate);
        d.setDate(d.getDate() + 1);
        return d;
      },
      endDate: (it) => {
        const d = new Date(it.startDate);
        d.setDate(d.getDate() + it.duration);
        return d;
      },
    });

    // ASSERT
    expect(dates.startDate).toStrictEqual(new Date("2025-08-14"));
    expect(dates.endDate).toStrictEqual(new Date("2025-08-27"));
  });

  test("should prefer options over clientConfig", () => {
    // ACT
    const customStart = new Date("2025-08-15");
    const customEnd = new Date("2025-08-28");
    const dates = getSprintDates(
      iteration,
      { startDate: customStart, endDate: customEnd },
      {
        startDate: new Date("2025-08-14"),
        endDate: new Date("2025-08-27"),
      },
    );

    // ASSERT
    expect(dates.startDate).toStrictEqual(customStart);
    expect(dates.endDate).toStrictEqual(customEnd);
  });
});
