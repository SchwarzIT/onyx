import type { SkeletonInjected } from "../../composables/useSkeletonState.js";

export type OnyxHeadlineProps = {
  /**
   * Semantical headline type. Should match the page hierarchy and should not skip hierarchies (e.g.
   * h2 should be followed by h3 etc.).
   */
  is: HeadlineType;
  /**
   * Visual size of the headline (`h1`-`h4` or display styles `d1`-`d4`). Defaults to the
   * semantic `is` property, but can differ visually.
   *
   * Please note that only h1-h4 are intended to be used from UX perspective, h5 and
   * h6 will have the same styles as h4.
   *
   * Display styles (`d1`-`d4`) are intended for high-impact, single-line moments such as
   * hero statements, landing page banners, or primary KPI/dashboard metrics, and should be
   * used sparingly.
   */
  showAs?: Exclude<HeadlineType, "h5" | "h6"> | DisplayType;
  /**
   * Unique headline hash/ID (without "#") that is used to show a "#" icon on hover. Makes the
   * headline clickable and a URL that points to this headline is copied to the users clipboard.
   * Will be automatically normalized when containing non URL-safe characters.
   *
   * @example
   *   "about-us";
   */
  hash?: string;
  /**
   * Whether to show a skeleton headline.
   */
  skeleton?: SkeletonInjected;
};

export const HEADLINE_TYPES = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;
export type HeadlineType = (typeof HEADLINE_TYPES)[number];
export const DISPLAY_TYPES = ["d1", "d2", "d3", "d4"] as const;
export type DisplayType = (typeof DISPLAY_TYPES)[number];
