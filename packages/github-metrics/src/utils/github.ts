import type { Iteration, IterationBasedMetricOptions } from "../types.js";

/**
 * Finds the iteration where the given date is part of.
 *
 * @throws Error if no iteration was found matching the given date.
 */
export function findIterationByDate(iterations: Iteration[], date: Date) {
  const iteration = iterations.find((iteration) => {
    const start = new Date(iteration.startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + iteration.duration - 1);
    end.setHours(23, 59, 59, 999);
    return date >= start && date <= end;
  });

  if (!iteration) {
    throw new Error(`No iteration found for the given date: ${date}`);
  }

  return iteration;
}

/**
 * Calculates the start and end dates for a sprint based on the iteration and optional
 * configurations.
 */
export function getSprintDates(
  iteration: Iteration,
  options?: Pick<IterationBasedMetricOptions, "startDate" | "endDate">,
): { startDate: Date; endDate: Date } {
  let startDate: Date;
  if (options?.startDate) {
    startDate = new Date(options.startDate);
  } else {
    startDate = new Date(iteration.startDate);
    startDate.setHours(0, 0, 0, 0);
  }

  let endDate: Date;
  if (options?.endDate) {
    endDate = new Date(options.endDate);
  } else {
    endDate = new Date(iteration.startDate);
    endDate.setHours(0, 0, 0, 0);
    endDate.setDate(endDate.getDate() + iteration.duration - 1);
    endDate.setHours(23, 59, 59, 999);
  }

  return { startDate, endDate };
}
