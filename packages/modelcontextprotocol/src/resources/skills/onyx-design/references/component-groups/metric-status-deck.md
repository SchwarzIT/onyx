# Component Group: Metric & Status Summary Deck

## Involved Onyx Components & Hierarchy

```text
Grid Container (.onyx-grid)
└── OnyxCard (.onyx-grid-span-4 / .onyx-grid-md-span-3)
    ├── Header Row
    │   ├── OnyxHeadline (is="h3", kicker/category label)
    │   └── OnyxIconButton (Context menu / info tooltip)
    ├── Metric Value
    │   └── OnyxText (Large, intense value: e.g. "98.4%" or "1,240")
    └── Footer / Trend Indicator
        ├── OnyxTag / OnyxBadge (e.g. "+4.2%", color="success" / "danger")
        └── OnyxText (neutral-medium: "vs. previous month")
```

## Typical Use Case

- `analytical-dashboard.md`
- Upper status area in `detail-object-view.md`

## Composition Rules

- **NO CARD-IN-CARD NESTING:** Cards must never be embedded in other cards! Structure multiple metrics side by side within the `.onyx-grid`.
- **Consistent hierarchy:** Category small at the top -> number dominant in the middle -> trend/context subtle at the bottom.
- **No color overload:** Use semantic colors (`success`, `warning`, `danger`) sparingly and only where a real target value is exceeded or undercut.
- **Info expansion:** Use `OnyxDialog` (anchored) for a quick explanation of how a metric is calculated — never `OnyxModal` for this lightweight case.

## Vue 3 Composition Pattern

```vue
<template>
  <section class="onyx-grid kpi-deck">
    <OnyxCard
      v-for="kpi in kpiItems"
      :key="kpi.id"
      class="onyx-grid-span-12 onyx-grid-sm-span-6 onyx-grid-md-span-3 kpi-card"
    >
      <div class="kpi-card__header">
        <OnyxHeadline is="h3" class="kpi-card__label">{{ kpi.title }}</OnyxHeadline>
        <OnyxIconButton :icon="iconInfo" label="Info" color="neutral" />
      </div>
      <div class="kpi-card__value">{{ kpi.formattedValue }}</div>
      <div class="kpi-card__footer">
        <OnyxTag :label="kpi.trend" :color="kpi.isPositive ? 'success' : 'danger'" />
        <OnyxText color="neutral-medium" class="kpi-card__context">{{ kpi.comparison }}</OnyxText>
      </div>
    </OnyxCard>
  </section>
</template>

<style lang="scss" scoped>
.kpi-card {
  display: flex;
  flex-direction: column;
  gap: var(--onyx-spacing-xs);

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__value {
    font-size: 2rem;
    font-weight: 700;
    line-height: 1.2;
    color: var(--onyx-color-text-icons-primary-intense);
  }

  &__footer {
    display: flex;
    align-items: center;
    gap: var(--onyx-spacing-xs);
    margin-top: var(--onyx-spacing-2xs);
  }
}
</style>
```
