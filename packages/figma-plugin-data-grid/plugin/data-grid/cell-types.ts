import type {
  ColumnDefinition,
  ColumnType,
  GenerateDataGridPayload,
} from "../../ui/types/index.js";
import { COMPONENT_KEYS } from "../constants.js";

/**
 * Information that is passed to `BodyCellType.configure()`.
 */
export type BodyCellContext = {
  column: ColumnDefinition;
  options: GenerateDataGridPayload;
  /**
   * Index of the body row (starting at 0).
   */
  rowIndex: number;
  /**
   * Component set of the created cell, e.g. needed for `setVariantByPrefix()`.
   */
  componentSet: ComponentSetNode;
};

/**
 * Defines how the body cells of a column type are created.
 */
export type BodyCellType = {
  /**
   * Key of the component set from the Onyx library that is used for the cell.
   */
  componentKey: string;
  /**
   * Optionally applies type specific properties to the created cell (e.g. the checkbox state).
   * Properties that all body cells share (stroke and row style) are already applied.
   */
  configure?: (cell: InstanceNode, context: BodyCellContext) => void;
};

const TEXT_CELL: BodyCellType = { componentKey: COMPONENT_KEYS.textCell };

/**
 * Defines which Onyx library component is used for the body cells of each column type.
 *
 * To support a new cell component:
 *
 * 1. add its component set key to `COMPONENT_KEYS`
 * 2. replace the entry of the column type here (and optionally add a `configure` function)
 */
export const BODY_CELL_TYPES: Record<ColumnType, BodyCellType> = {
  text: TEXT_CELL,
  checkbox: TEXT_CELL,
  icon: TEXT_CELL,
  systemButton: TEXT_CELL,
  tag: TEXT_CELL,
};
