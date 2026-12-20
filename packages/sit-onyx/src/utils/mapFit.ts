export const MAP_SCALE = 10;

export const MAP_VIEWBOX_DEFAULT = { width: 1009.34, height: 665.6 };

type Box = { x: number; y: number; width: number; height: number };

export type FitTransform = { x: number; y: number; k: number };

export const formatTransform = ({ x, y, k }: FitTransform): string =>
  `translate(${x},${y}) scale(${k})`;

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
