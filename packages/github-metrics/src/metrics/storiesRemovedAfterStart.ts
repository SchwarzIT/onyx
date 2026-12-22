import type { IterationBasedMetricOptions, ProjectItem } from "../types.js";
import { getAllItemsByIterationDate } from "../utils/client.js";

export type StoriesRemovedAfterStartOptions = IterationBasedMetricOptions & {
  /**
   * Optional custom predicate function to determine if an item was removed.
   */
  isRemoved?: (item: ProjectItem) => boolean;
};

/**
 * Calculates the number of stories that were removed after the sprint started.
 */
export async function getStoriesRemovedAfterStart(options: StoriesRemovedAfterStartOptions) {
  const { items, iteration, sprintDates } = await getAllItemsByIterationDate(
    options.client,
    options,
  );

  const removedItems = items.filter((item) => {
    if (options.isRemoved) return options.isRemoved(item);

    const isRemoved =
      item.status === "removed" || item.isArchived || item.stateReason === "NOT_PLANNED";
    if (!isRemoved) return false;

    // Check if it was removed after sprint start (if updatedAt or closedAt is available)
    const timestamp = item.closedAt ?? item.updatedAt;
    if (timestamp) {
      return new Date(timestamp) > sprintDates.startDate;
    }
    return true;
  });

  return {
    stories: removedItems.length,
    removedStories: removedItems.length,
    items: items.length,
    iteration: iteration.title,
  };
}
