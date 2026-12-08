import { PLACEMENT_GAP } from "../constants.js";

/**
 * Node in which the data grid can be inserted.
 */
export type DataGridTarget = PageNode | FrameNode | ComponentNode;

/**
 * Gets the node in which the data grid should be inserted.
 * This is the currently selected frame or the current page if no single frame is selected.
 */
export function getTarget(): DataGridTarget {
  const selection = figma.currentPage.selection;

  if (selection.length === 1) {
    const node = selection[0];
    if (node.type === "FRAME" || node.type === "COMPONENT") return node;
  }

  return figma.currentPage;
}

/**
 * Inserts the data grid into the given target.
 */
export function placeDataGrid(dataGrid: FrameNode, target: DataGridTarget) {
  // pages have no layout, so the data grid is centered in the current viewport
  if (target.type === "PAGE") {
    target.appendChild(dataGrid);
    dataGrid.x = Math.round(figma.viewport.center.x - dataGrid.width / 2);
    dataGrid.y = Math.round(figma.viewport.center.y - dataGrid.height / 2);
    return;
  }

  if (target.layoutMode !== "NONE") {
    target.appendChild(dataGrid);
    dataGrid.layoutSizingHorizontal = "FILL";
    return;
  }

  // place below the existing content of the frame
  const contentBottom = target.children.reduce((bottom, child) => {
    return Math.max(bottom, child.y + child.height);
  }, 0);

  target.appendChild(dataGrid);
  dataGrid.x = PLACEMENT_GAP;
  dataGrid.y = contentBottom + PLACEMENT_GAP;
  dataGrid.resize(Math.max(target.width - 2 * PLACEMENT_GAP, 1), dataGrid.height);
  // must be set after "resize()" since it resets the sizing mode to "FIXED"
  dataGrid.layoutSizingVertical = "HUG";

  const requiredHeight = dataGrid.y + dataGrid.height + PLACEMENT_GAP;
  if (requiredHeight > target.height) {
    target.resize(target.width, requiredHeight);
  }
}
