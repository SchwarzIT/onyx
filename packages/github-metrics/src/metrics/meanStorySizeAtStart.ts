import type { IterationBasedMetricOptions } from "../types.js";
import { getAllItemsByIterationDate } from "../utils/client.js";

/**
 * Calculates the mean / average story size of an item at the start of the given iteration.
 * Only stories that were present at sprint start will be considered.
 * Items without an assigned size will be ignored.
 */
export async function getMeanStorySizeAtStart(options: IterationBasedMetricOptions) {
  const { items, iteration, sprintDates } = await getAllItemsByIterationDate(
    options.client,
    options,
  );

  const startItems = items.filter(
    (item) =>
      !item.iterationCreatedAt || new Date(item.iterationCreatedAt) <= sprintDates.startDate,
  );

  const storySizes = startItems.map((item) => item.effort).filter((size) => size != undefined);
  const totalCount = storySizes.length;
  const totalSize = storySizes.reduce((total, current) => total + current, 0);

  return {
    mean: totalCount > 0 ? totalSize / totalCount : 0,
    items: totalCount,
    iteration: iteration.title,
  };
}
