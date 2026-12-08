import type { GenerateDataGridPayload } from "../../ui/types/index.js";
import { DEFAULT_DATA_GRID_WIDTH } from "../constants.js";
import {
  alignHugColumns,
  applyCellWidth,
  createBodyCell,
  createHeaderCell,
  importCellComponents,
  type CellComponents,
} from "../data-grid/cell.js";
import { getTarget, placeDataGrid } from "../data-grid/placement.js";
import { showToast } from "../utils/toast.js";

export async function generateDataGrid(payload: GenerateDataGridPayload) {
  if (!payload?.columns?.length) {
    throw new Error("Please define at least one column");
  }

  // the components are imported upfront so there is no "await" while the data grid is built
  // (otherwise Figma would render the half-built data grid in between)
  const components = await importCellComponents(payload.columns);

  const target = getTarget();
  const dataGrid = createDataGrid();

  try {
    const rows: FrameNode[] = [];

    for (let index = 0; index <= payload.rows.count; index++) {
      // the first row is the header row
      const rowIndex = index === 0 ? undefined : index - 1;
      const row = createRow(payload, components, rowIndex);
      dataGrid.appendChild(row);
      row.layoutSizingHorizontal = "FILL";
      row.layoutSizingVertical = "HUG";
      rows.push(row);
    }

    alignHugColumns(rows, payload.columns);
    placeDataGrid(dataGrid, target);
  } catch (e) {
    dataGrid.remove();
    throw e;
  }

  figma.currentPage.selection = [dataGrid];
  figma.viewport.scrollAndZoomIntoView([dataGrid]);
  showToast("Data grid generated");
}

/**
 * Creates the (empty) parent frame of the data grid that contains all rows below each other.
 */
function createDataGrid() {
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
