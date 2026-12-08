import type { HeadlineType } from "sit-onyx";

export type GenerateDataGridPayload = {
  mode: "basic" | "advanced";
  columns: ColumnDefinition[];
  rows: RowDefinition;
  headline?: Exclude<HeadlineType, "h5" | "h6">;
  pagination?: "select" | "button";
};

export type ColumnDefinition = {
  id: string;
  headline: string;
  type: ColumnType;
  width: "hug" | "auto" | number;
};

export type ColumnType = "text" | "checkbox" | "icon" | "systemButton" | "tag";

export type RowDefinition = {
  count: number;
  style: "flat" | "striped";
  stroke: "horizontal" | "grid";
};

/**
 * Payload for updating an existing (previously generated) data grid.
 */
export type UpdateDataGridPayload = {
  /**
   * Figma node ID of the data grid frame.
   */
  id: string;
  config: GenerateDataGridPayload;
};

/**
 * Data grid that is currently selected in Figma or `null` if no data grid is selected.
 */
export type SelectedDataGrid = UpdateDataGridPayload | null;
