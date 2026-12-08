import type { UpdateDataGridPayload } from "../../ui/types/index.js";
import { buildDataGrid } from "../data-grid/build.js";
import { importCellComponents } from "../data-grid/cell.js";
import { readConfig } from "../data-grid/storage.js";
import { showToast } from "../utils/toast.js";

/**
 * Rebuilds an existing data grid with the given configuration.
 * The data grid frame keeps its position, size and parent, only its rows are replaced.
 */
export async function updateDataGrid(payload: UpdateDataGridPayload) {
  if (!payload?.config?.columns?.length) {
    throw new Error("Please define at least one column");
  }

  const dataGrid = await figma.getNodeByIdAsync(payload.id);
  if (dataGrid?.type !== "FRAME" || !readConfig(dataGrid)) {
    throw new Error("The data grid could not be found. It may have been deleted.");
  }

  // the components are imported upfront so there is no "await" while the data grid is rebuilt
  const components = await importCellComponents(payload.config.columns);
  buildDataGrid(dataGrid, payload.config, components);

  figma.currentPage.selection = [dataGrid];
  showToast("Data grid updated");
}
