import type { GenerateDataGridPayload } from "../../ui/types/index.js";
import { buildDataGrid, createDataGridFrame } from "../data-grid/build.js";
import { importCellComponents } from "../data-grid/cell.js";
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
  const dataGrid = createDataGridFrame();

  try {
    buildDataGrid(dataGrid, payload, components);
    placeDataGrid(dataGrid, target);
  } catch (e) {
    dataGrid.remove();
    throw e;
  }

  figma.currentPage.selection = [dataGrid];
  figma.viewport.scrollAndZoomIntoView([dataGrid]);
  showToast("Data grid generated");
}
