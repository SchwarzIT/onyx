import type { IterationBasedMetricOptions } from "../types.js";
import { getAllItemsByIterationDate } from "../utils/client.js";

/**
 * Calculates the estimation deviation in the given iteration (the ratio at which the actual effort
 * deviates from the estimate). Defines the percentage ratio between the sum of actual efforts and
 * the sum of estimations of Stories with status "finished". A value below 100 means the team stays
 * below its estimate, a value above 100 means it exceeds it. Items without an estimation or actual
 * effort will be ignored.
 *
 * Requires `fields.actualEffort` to be configured in the client options.
 */
export async function getEstimationDeviation(options: IterationBasedMetricOptions) {
  if (!options.client.options.fields.actualEffort) {
    throw new Error(
      'The "fields.actualEffort" client option must be set to calculate the estimation deviation.',
    );
  }

  const { items: allItems, iteration } = await getAllItemsByIterationDate(options.client, options);

  const items = allItems.filter(
    (item): item is typeof item & Required<Pick<typeof item, "effort" | "actualEffort">> =>
      item.status === "finished" && item.effort != undefined && item.actualEffort != undefined,
  );

  const totalEstimation = items.reduce((total, current) => total + current.effort, 0);
  const totalActualEffort = items.reduce((total, current) => total + current.actualEffort, 0);

  return {
    deviation: totalEstimation ? (totalActualEffort / totalEstimation) * 100 : 0,
    totalEstimation,
    totalActualEffort,
    items: items.length,
    iteration: iteration.title,
  };
}
