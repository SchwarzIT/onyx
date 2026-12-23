import type { IterationBasedMetricOptions } from "../types.js";
import { getAllItemsByIterationDate } from "../utils/client.js";

/**
 * Calculates the number of stories that were added after the sprint started.
 */
export async function getStoriesAddedAfterStart(options: IterationBasedMetricOptions) {
  const { items, iteration, startDate } = await getAllItemsByIterationDate(options);

  const addedItems = items.filter(
    (item) => item.iterationCreatedAt && new Date(item.iterationCreatedAt) > startDate,
  );

  return {
    addedStories: addedItems.length,
    items: items.length,
    iteration: iteration.title,
  };
}
