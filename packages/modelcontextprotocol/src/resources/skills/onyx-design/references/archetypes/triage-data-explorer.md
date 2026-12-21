# Archetype: List / Triage & Data Explorer

## Business Purpose & Intent

Processing work queues, triaging tasks, deep filtering, searching, and batch-processing large data sets (e.g. audit checks, open tickets, product master data, incidents).

## Zone Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│ Page Header: view title, counter ("1,420 entries"), primary action    │
├────────────────────────────────────────────────────────────────────────┤
│ Filter & Search Toolbar: quick search, filter dropdowns, column choice│
├────────────────────────────────────────────────────────────────────────┤
│ Optional: Bulk Action Bar (appears only when >0 rows are selected)    │
├────────────────────────────────────────────────────────────────────────┤
│ Central data canvas: OnyxDataGrid                                      │
│ - Checkbox selection, sticky columns, sortable headers                 │
│ - Status badges, action icons per row                                  │
├────────────────────────────────────────────────────────────────────────┤
│ Pagination / footer zone: OnyxPagination (page selection & page size) │
└────────────────────────────────────────────────────────────────────────┘
```

## Design Latitude & Anti-Template Rules

- **No static table:** Always use `OnyxDataGrid`. Equip column widths with `minmax` or `max-content`.
- **Dynamic selection modes:** For large data sets, rely on the data grid's include/exclude logic so "select all" also works logically across pagination.
- **Integrated master-detail option:** When needed, use a split screen (table on the left, preview on the right via `OnyxCard`) instead of forcing a page change.

## Overlay Note

Bulk destructive actions (e.g. "Delete 12 selected items") triggered from this archetype's bulk action bar must use `OnyxAlertModal` — see `SKILL.md` Section 3.1 and 3.2.

## Typical Onyx Component Groups

- `data-explorer-filterbar.md`
- `high-density-datagrid.md`
- `app-shell-navigation.md`
