import type { IterationBasedMetricOptions } from "../types.js";
import { getAllItemsByIterationDate } from "../utils/client.js";

/**
 * Calculates the planning reliability in the given iteration (how accurate a team is able to plan
 * the Sprint). Defines the percentage ratio between the sum of estimations of Stories with status
 * "finished" and the sum of estimations of all Stories. Items without an assigned size will be
 * ignored.
 */
export async function getPlanningReliability(options: IterationBasedMetricOptions) {
  const { items: allItems, iteration } = await getAllItemsByIterationDate(options.client, options);

  const items = allItems.filter(
    (item): item is typeof item & Required<Pick<typeof item, "effort">> =>
      item.iteration === iteration.title && item.effort != undefined,
  );

  const finishedItems = items.filter((item) => item.status === "finished");

  const totalFinishedEffort = finishedItems.reduce((total, current) => total + current.effort, 0);
  const totalEffort = items.reduce((total, current) => total + current.effort, 0);

  return {
    reliability: totalEffort ? (totalFinishedEffort / totalEffort) * 100 : 0,
    finishedItems: finishedItems.length,
    items: items.length,
    iteration: iteration.title,
  };
}
