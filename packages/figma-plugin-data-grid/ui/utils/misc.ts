import { nanoid } from "nanoid";
import type { ColumnDefinition, ColumnType } from "../types/index.js";

/**
 * Column types whose content has a small fixed size, so stretching them would only add empty space.
 */
const HUG_BY_DEFAULT_COLUMN_TYPES: ColumnType[] = ["checkbox", "systemButton"];

/**
 * Gets the default width for the given column type.
 */
export function getDefaultColumnWidth(type: ColumnType): ColumnDefinition["width"] {
  return HUG_BY_DEFAULT_COLUMN_TYPES.includes(type) ? "hug" : "auto";
}

/**
 * Gets a new column definition with default values.
 */
export function getDefaultColumnDefinition(): ColumnDefinition {
  const type: ColumnType = "text";

  return {
    id: nanoid(),
    headline: "Headline",
    type,
    width: getDefaultColumnWidth(type),
  };
}
