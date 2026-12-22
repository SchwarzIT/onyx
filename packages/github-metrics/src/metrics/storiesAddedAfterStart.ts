import type { IterationBasedMetricOptions } from "../types.js";
import { getAllItemsByIterationDate } from "../utils/client.js";

/**
 * Calculates the number of stories that were added after the sprint started.
 */
export async function getStoriesAddedAfterStart(options: IterationBasedMetricOptions) {
  const { items, iteration, sprintDates } = await getAllItemsByIterationDate(
    options.client,
    options,
  );

  const addedItems = items.filter(
    (item) => item.iterationCreatedAt && new Date(item.iterationCreatedAt) > sprintDates.startDate,
  );

  return {
    stories: addedItems.length,
    addedStories: addedItems.length,
    items: items.length,
    iteration: iteration.title,
  };
}
