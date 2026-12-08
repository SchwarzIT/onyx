import type { GenerateDataGridPayload } from "../../ui/types/index.js";
import { DEFAULT_DATA_GRID_WIDTH } from "../constants.js";
import {
  alignHugColumns,
  applyCellWidth,
  createBodyCell,
  createHeaderCell,
  type CellComponents,
} from "./cell.js";
import { saveConfig } from "./storage.js";

/**
 * Creates the (empty) parent frame of the data grid that contains all rows below each other.
 */
export function createDataGridFrame() {
  const dataGrid = figma.createFrame();
  dataGrid.name = "DataGrid";
  dataGrid.layoutMode = "VERTICAL";
  dataGrid.fills = [];
  dataGrid.resize(DEFAULT_DATA_GRID_WIDTH, dataGrid.height);
  // width is fixed, height grows with the rows
  dataGrid.counterAxisSizingMode = "FIXED";
  dataGrid.primaryAxisSizingMode = "AUTO";
  return dataGrid;
}

/**
 * Builds (or rebuilds) the rows of the given data grid frame and stores the configuration on it.
 * All existing rows are replaced. The frame itself (position, size, parent) is not changed.
 */
export function buildDataGrid(
  dataGrid: FrameNode,
  options: GenerateDataGridPayload,
  components: CellComponents,
) {
  // build the new rows first so the old rows are only removed if building succeeds
  const rows: FrameNode[] = [];

  try {
    for (let index = 0; index <= options.rows.count; index++) {
      // the first row is the header row
      const rowIndex = index === 0 ? undefined : index - 1;
      rows.push(createRow(options, components, rowIndex));
    }
  } catch (e) {
    rows.forEach((row) => row.remove());
    throw e;
  }

  dataGrid.children.forEach((child) => child.remove());

  rows.forEach((row) => {
    dataGrid.appendChild(row);
    row.layoutSizingHorizontal = "FILL";
    row.layoutSizingVertical = "HUG";
  });

  // must be done after all rows are added to the data grid so the "fill" widths are calculated
  alignHugColumns(rows, options.columns);
  saveConfig(dataGrid, options);
}

/**
 * Creates a row that contains one cell for every column.
 *
 * @param rowIndex Index of the body row (starting at 0), `undefined` for the header row.
 */
function createRow(
  options: GenerateDataGridPayload,
  components: CellComponents,
  rowIndex?: number,
) {
  const row = figma.createFrame();
  const isHeader = rowIndex == undefined;
  row.name = isHeader ? "Header Row" : "Row";
  row.layoutMode = "HORIZONTAL";
  row.fills = [];

  options.columns.forEach((column) => {
    const cell = isHeader
      ? createHeaderCell(column, options, components)
      : createBodyCell(column, options, components, rowIndex);
    row.appendChild(cell);
    applyCellWidth(cell, column.width);
  });

  return row;
}
