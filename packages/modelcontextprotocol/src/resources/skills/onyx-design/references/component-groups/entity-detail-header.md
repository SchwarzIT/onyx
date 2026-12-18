# Component Group: Entity Detail Header & Inspector Group

## Involved Onyx Components & Hierarchy

```text
Entity Header Container
├── Breadcrumb line: OnyxBreadcrumb (e.g. Vehicles > VIN-982173)
├── Header title row:
│   ├── [Type icon / avatar]
│   ├── OnyxHeadline (is="h1", object name)
│   ├── OnyxBadge (Status: "Active", "Under review", "Blocked")
│   └── Action buttons (right):
│       ├── OnyxButton (mode="outline", e.g. "Export")
│       └── OnyxButton (mode="primary", e.g. "Edit")
├── Sub-navigation:
│   └── OnyxTabs (Overview | Master data | History | Documents)
└── Content canvas:
    ├── OnyxCard (Metadata grid)
    └── OnyxAccordion (Collapsible domain sections)
```

## Typical Use Case

- `detail-object-view.md`
- Object inspector / modal dossier

## Composition Rules

- **Clear separation:** The header is visually clearly separated from the content by tabs or spacing.
- **No page reloads on tabs:** Tab switches toggle sub-views locally without rebuilding the shell.
- **Key-value pairs:** Master data is displayed in a 2- or 3-column grid as `Label` (neutral-medium) above `Value` (primary-intense).
- **One dominant action:** Only one of the header action buttons may be `mode="primary"` — all others use `mode="outline"` or `"plain"`.
- **Related entity preview:** Hovering/clicking a related entity's name/avatar in the header opens an `OnyxDialog`, not `OnyxModal`.

## Vue 3 Composition Pattern

```vue
<template>
  <header class="entity-header">
    <OnyxBreadcrumb :items="breadcrumbs" />

    <div class="entity-header__main">
      <div class="entity-header__title-block">
        <OnyxHeadline is="h1">{{ entity.name }}</OnyxHeadline>
        <OnyxBadge :label="entity.statusLabel" :color="entity.statusColor" />
      </div>

      <div class="entity-header__actions">
        <OnyxButton label="Export" mode="outline" color="neutral" />
        <OnyxButton label="Edit" mode="primary" />
      </div>
    </div>

    <OnyxTabs v-model="activeTab" :items="tabItems" />
  </header>
</template>
```
