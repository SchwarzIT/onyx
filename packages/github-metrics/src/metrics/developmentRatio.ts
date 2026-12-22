import type { IssueType, IterationBasedMetricOptions } from "../types.js";
import { getAllItemsByIterationDate } from "../utils/client.js";

export type DevelopmentRatioOptions = IterationBasedMetricOptions & {
  /**
   * The issue type(s) that represent development activities.
   *
   * @default "Feature"
   */
  type?: IssueType | IssueType[];
};

/**
 * Calculates the development ratio in the given iteration (how much work a team spends on
 * development activities). Items without an assigned size will be ignored.
 */
export async function getDevelopmentRatio(options: DevelopmentRatioOptions) {
  const { items: allItems, iteration } = await getAllItemsByIterationDate(options.client, options);

  const items = allItems.filter(
    (item): item is typeof item & Required<Pick<typeof item, "effort">> =>
      item.iteration === iteration.title && item.effort != undefined,
  );

  const devTypes = options.type
    ? Array.isArray(options.type)
      ? options.type
      : [options.type]
    : ["Feature"];

  const devItems = items.filter((item) => item.type && devTypes.includes(item.type));

  const totalDevSize = devItems.reduce((total, current) => total + current.effort, 0);
  const totalSize = items.reduce((total, current) => total + current.effort, 0);

  return {
    ratio: totalSize ? totalDevSize / totalSize : 0,
    development: devItems.length,
    developmentItems: devItems.length,
    items: items.length,
    iteration: iteration.title,
  };
}
