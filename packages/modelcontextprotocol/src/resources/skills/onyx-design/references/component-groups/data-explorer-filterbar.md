# Component Group: Data Explorer & Filter Bar Group

## Involved Onyx Components & Hierarchy

```text
Filter Bar (Toolbar Container)
├── OnyxInput (Full-text search with magnifier icon)
├── OnyxSelect (Multi- or single-selection for status / type / category)
├── OnyxDatepicker (Date range restriction)
├── OnyxBadge / OnyxTag (Display of active filters, clickable to remove)
└── Action Cluster (Right-aligned)
    ├── OnyxButton (Reset / apply filters)
    └── OnyxIconButton (Column configuration / export)
```

## Typical Use Case

- `triage-data-explorer.md`
- `analytical-dashboard.md` (time range and segment filters)

## Composition Rules

- **Toolbar height & density:** `onyx-density-default` or `onyx-density-compact` by default. The toolbar should not take up more than one row; if space is limited, advanced filters wrap into a modal flyout.
- **Anchor search:** The search field is always positioned first, on the far left.
- **Visualize active filters:** Selected filters are shown as clickable `OnyxTag` elements below or inline.
- **Advanced filter panel (if needed):** When filters are too complex for a single row, open them in `OnyxModal` (a focused task), never in `OnyxDialog`.

## Vue 3 Composition Pattern

```vue
<template>
  <section class="filter-toolbar">
    <div class="filter-toolbar__inputs">
      <OnyxInput
        v-model="searchQuery"
        placeholder="Search for a case or keyword..."
        label="Search"
        label-position="hidden"
        class="filter-toolbar__search"
      />
      <OnyxSelect
        v-model="selectedStatus"
        label="Status"
        label-position="hidden"
        placeholder="All statuses"
        :options="statusOptions"
      />
      <OnyxDatepicker
        v-model="dateRange"
        label="Date range"
        label-position="hidden"
        placeholder="Select date range"
      />
    </div>

    <div class="filter-toolbar__actions">
      <OnyxButton
        v-if="hasActiveFilters"
        label="Reset filters"
        mode="plain"
        color="neutral"
        @click="resetFilters"
      />
      <OnyxIconButton :icon="iconColumns" label="Adjust columns" color="neutral" />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.filter-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--onyx-spacing-md);
  margin-bottom: var(--onyx-spacing-md);
  flex-wrap: wrap;

  &__inputs {
    display: flex;
    gap: var(--onyx-spacing-sm);
    flex-wrap: wrap;
    align-items: center;
  }

  &__search {
    min-width: 16rem;
  }

  &__actions {
    display: flex;
    gap: var(--onyx-spacing-xs);
    align-items: center;
  }
}
</style>
```
