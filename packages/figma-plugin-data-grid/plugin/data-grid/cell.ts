import type { ColumnDefinition, GenerateDataGridPayload } from "../../ui/types/index.js";
import { COMPONENT_KEYS } from "../constants.js";
import { setPropertyByName, setVariantByPrefix } from "../utils/components.js";
import { BODY_CELL_TYPES } from "./cell-types.js";

/**
 * Imported cell component sets from the Onyx library, mapped by their component set key.
 */
export type CellComponents = Map<string, ComponentSetNode>;

/**
 * Imports all cell components from the Onyx library that are needed for the given columns.
 */
export async function importCellComponents(columns: ColumnDefinition[]): Promise<CellComponents> {
  const keys = new Set<string>([COMPONENT_KEYS.headerCell]);
  columns.forEach((column) => keys.add(BODY_CELL_TYPES[column.type].componentKey));

  try {
    const entries = await Promise.all(
      Array.from(keys).map(async (key) => {
        return [key, await figma.importComponentSetByKeyAsync(key)] as const;
      }),
    );
    return new Map(entries);
  } catch {
    throw new Error(
      'Could not import the cell components. Please make sure that the "Onyx Components" library is enabled for this file.',
    );
  }
}

/**
 * Creates a "HeaderCell" instance from the Onyx library for the given column.
 */
export function createHeaderCell(
  column: ColumnDefinition,
  options: GenerateDataGridPayload,
  components: CellComponents,
) {
  const componentSet = getComponentSet(components, COMPONENT_KEYS.headerCell);
  const cell = createCellInstance(componentSet, options);
  setPropertyByName(cell, "text", "TEXT", column.headline);
  return cell;
}

/**
 * Creates a body cell instance from the Onyx library for the given column.
 * The component depends on the column type and is defined in `BODY_CELL_TYPES`.
 *
 * @param rowIndex Index of the body row (starting at 0).
 */
export function createBodyCell(
  column: ColumnDefinition,
  options: GenerateDataGridPayload,
  components: CellComponents,
  rowIndex: number,
) {
  const cellType = BODY_CELL_TYPES[column.type];
  const componentSet = getComponentSet(components, cellType.componentKey);
  const cell = createCellInstance(componentSet, options);

  // shared by all body cells
  const isStripe = options.rows.style === "striped" && rowIndex % 2 === 1;
  setVariantByPrefix(cell, componentSet, "row style", isStripe ? "crosswalk" : "flat");

  cellType.configure?.(cell, { column, options, rowIndex, componentSet });

  return cell;
}

/**
 * Gets an imported component set. Throws if it was not imported via `importCellComponents()`.
 */
function getComponentSet(components: CellComponents, key: string) {
  const componentSet = components.get(key);
  if (!componentSet) throw new Error(`Cell component with key "${key}" has not been imported`);
  return componentSet;
}

/**
 * Creates an instance of the given cell component and applies the options that all cells share.
 */
function createCellInstance(componentSet: ComponentSetNode, options: GenerateDataGridPayload) {
  const cell = componentSet.defaultVariant.createInstance();
  // the variant options are named e.g. "grid strokes" (HeaderCell) or "grid stroke" (TextCell)
  setVariantByPrefix(cell, componentSet, "stroke style", options.rows.stroke);
  return cell;
}

/**
 * Applies the column width to the given cell.
 * Must be called after the cell is appended to its (auto layout) row.
 */
export function applyCellWidth(cell: InstanceNode, width: ColumnDefinition["width"]) {
  if (typeof width === "number") {
    cell.resize(width, cell.height);
    cell.layoutSizingHorizontal = "FIXED";
  } else {
    cell.layoutSizingHorizontal = width === "hug" ? "HUG" : "FILL";
  }
}

/**
 * Gives all cells of "hug" columns the same width (the widest cell of the column).
 * Needed because the layout is row based, so every cell would otherwise only fit its own content
 * and the columns would not be aligned across rows.
 */
export function alignHugColumns(rows: FrameNode[], columns: ColumnDefinition[]) {
  columns.forEach((column, index) => {
    if (column.width !== "hug") return;

    const cells = rows.map((row) => row.children[index] as InstanceNode);
    const width = Math.max(...cells.map((cell) => cell.width));

    cells.forEach((cell) => {
      cell.resize(width, cell.height);
      cell.layoutSizingHorizontal = "FIXED";
    });
  });
}
