/**
 * Factor by which map data units are scaled in the rendered SVG. Paths, view box and polylabels of
 * the map data are multiplied by it.
 */
export const MAP_SCALE = 10;

/**
 * Size of the world map in map data units. Used as the default `viewBox` of `OnyxCountryMap`.
 */
export const MAP_VIEWBOX_DEFAULT = { width: 1009.34, height: 665.6 };

type Box = { x: number; y: number; width: number; height: number };

/**
 * Translation (`x`, `y`) and uniform scale (`k`) that fit the map content into the view box.
 */
export type FitTransform = { x: number; y: number; k: number };

/**
 * Formats a fit transform as value of the SVG `transform` attribute.
 *
 * @example
 *   formatTransform({ x: 10, y: 20, k: 2 }); // "translate(10,20) scale(2)"
 */
export const formatTransform = ({ x, y, k }: FitTransform): string =>
  `translate(${x},${y}) scale(${k})`;

/**
 * Computes the transform that scales and moves the given boxes so that they fill the view box,
 * keeping their aspect ratio. Vertically the content is always centered.
 *
 * @param boxes - Bounding boxes of the countries in map data units (e.g. from `getBBox()`).
 * @param viewBox - Size of the target view box in rendered (scaled) units.
 * @param options.align - Whether the content is aligned to the left or centered horizontally.
 * @param options.minimumBBSize - Boxes that are not larger than this in both directions are
 *   ignored.
 * @returns The transform, or `null` if no box is large enough.
 */
export const computeFitTransform = (
  boxes: Box[],
  viewBox: { width: number; height: number },
  { align, minimumBBSize }: { align: "left" | "center"; minimumBBSize: number },
): FitTransform | null => {
  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;

  for (const box of boxes) {
    if (box.width > minimumBBSize && box.height > minimumBBSize) {
      minX = Math.min(minX, box.x * MAP_SCALE);
      minY = Math.min(minY, box.y * MAP_SCALE);
      maxX = Math.max(maxX, (box.x + box.width) * MAP_SCALE);
      maxY = Math.max(maxY, (box.y + box.height) * MAP_SCALE);
    }
  }

  if (minX === Infinity) return null;

  const boxWidth = maxX - minX;
  const boxHeight = maxY - minY;
  const k = Math.min(viewBox.width / boxWidth, viewBox.height / boxHeight);

  return {
    x: align === "left" ? -k * minX : viewBox.width / 2 - k * (minX + boxWidth / 2),
    y: viewBox.height / 2 - k * (minY + boxHeight / 2),
    k,
  };
};
