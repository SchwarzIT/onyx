# Component Group: High-Density Data Grid & Action Matrix

## Involved Onyx Components & Hierarchy

```text
Table / Grid Container
├── Bulk Action Bar (Conditionally rendered: v-if="selectedCount > 0")
│   ├── OnyxBadge ("X items selected")
│   ├── OnyxButton (Approve / assign)
│   └── OnyxButton (Delete, color="danger")
├── OnyxDataGrid (Main component)
│   ├── Checkbox column (Row selection via withSelection)
│   ├── Text/status columns (OnyxTag for status, formatted date/number)
│   └── Row actions (OnyxFlyoutMenu or OnyxIconButton)
├── OnyxSkeleton (Loading state via :skeleton="isLoading")
└── OnyxPagination (Page selection & page size)
```

## Typical Use Case

- `triage-data-explorer.md`
- Tabular overviews in `detail-object-view.md` (e.g. booking history)

## Composition Rules

- **No raw HTML tables:** Always use `OnyxDataGrid` (it brings A11y, column sorting, and virtualization).
- **Column alignment:** Text always left-aligned (`left`), currencies and quantities right-aligned (`right`), status badges left- or center-aligned.
- **Bulk actions:** Appear smoothly, directly above the table header, as soon as at least one row is selected.
- **Bulk delete:** Clicking "Delete" in the bulk action bar opens `OnyxAlertModal`, stating the exact count of affected rows — see `SKILL.md` Section 3.1 and 3.2. Never delete immediately on click.

## Vue 3 Composition Pattern

```vue
<template>
  <div class="data-grid-container">
    <div v-if="selectedRowsCount > 0" class="data-grid-container__bulk-bar">
      <OnyxBadge :label="`${selectedRowsCount} selected`" color="primary" />
      <OnyxButton label="Approve" mode="outline" @click="handleBulkApprove" />
      <OnyxButton label="Delete" color="danger" mode="plain" @click="openBulkDeleteConfirmation" />
    </div>

    <OnyxDataGrid
      :headline="{ text: 'Order overview', rowCount: totalCount }"
      :columns="columnDefinitions"
      :data="tableData"
      :features="gridFeatures"
      :skeleton="isLoading"
    />

    <OnyxAlertModal label="Delete selected orders" v-model:open="isBulkDeleteConfirmOpen">
      <p>
        This will permanently delete {{ selectedRowsCount }} orders. This action cannot be undone.
      </p>
      <template #actions>
        <OnyxButton label="Cancel" color="neutral" mode="plain" autofocus />
        <OnyxButton
          :label="`Delete ${selectedRowsCount} orders`"
          color="danger"
          @click="handleBulkDelete"
        />
      </template>
    </OnyxAlertModal>
  </div>
</template>
```
