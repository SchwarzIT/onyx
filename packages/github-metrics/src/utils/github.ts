import type { Iteration, IterationBasedMetricOptions } from "../types.js";

/**
 * Gets the start of the given iteration.
 *
 * Iteration start dates are calendar dates without a time or timezone (e.g. "2025-08-13") while
 * all timestamps returned by the GitHub API are in UTC, so they are interpreted as UTC midnight
 * to keep all calculations independent of the timezone that the metrics are collected in.
 */
function getIterationStart(iteration: Iteration) {
  return new Date(`${iteration.startDate}T00:00:00.000Z`);
}

/**
 * Gets the (inclusive) end of the given iteration.
 */
function getIterationEnd(iteration: Iteration) {
  const end = getIterationStart(iteration);
  end.setUTCDate(end.getUTCDate() + iteration.duration);
  // the iteration ends right before the day after its last day starts
  end.setUTCMilliseconds(end.getUTCMilliseconds() - 1);
  return end;
}

/**
 * Finds the iteration where the given date is part of.
 *
 * @throws Error if no iteration was found matching the given date.
 */
export function findIterationByDate(iterations: Iteration[], date: Date) {
  const iteration = iterations.find((iteration) => {
    return date >= getIterationStart(iteration) && date <= getIterationEnd(iteration);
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
  const startDate = options?.startDate ? new Date(options.startDate) : getIterationStart(iteration);

  const endDate = options?.endDate ? new Date(options.endDate) : getIterationEnd(iteration);

  return { startDate, endDate };
}
