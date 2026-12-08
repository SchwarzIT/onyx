import type { SelectedDataGrid } from "../../ui/types/index.js";
import { readConfig } from "../data-grid/storage.js";

/**
 * Sends the data grid of the current selection (or `null` if none is selected) to the UI
 * so its configuration can be loaded for editing.
 */
export function sendSelectedDataGrid() {
  const dataGrid = getSelectedDataGrid();
  const config = dataGrid ? readConfig(dataGrid) : undefined;

  const data: SelectedDataGrid = dataGrid && config ? { id: dataGrid.id, config } : null;
  figma.ui.postMessage({ type: "selected-data-grid", data });
}

/**
 * Finds the data grid frame that the given node belongs to (the node itself or one of its parents).
 * This allows editing a data grid when e.g. one of its cells or rows is selected.
 */
export function findDataGrid(node: BaseNode | null): FrameNode | undefined {
  let current = node;

  while (current && current.type !== "PAGE" && current.type !== "DOCUMENT") {
    if (current.type === "FRAME" && readConfig(current)) return current;
    current = current.parent;
  }
}

/**
 * Gets the data grid that the current selection belongs to (if exactly one node is selected).
 */
export function getSelectedDataGrid() {
  const selection = figma.currentPage.selection;
  if (selection.length !== 1) return;
  return findDataGrid(selection[0]);
}
