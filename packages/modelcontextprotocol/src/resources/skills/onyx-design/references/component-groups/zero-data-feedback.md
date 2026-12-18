# Component Group: Zero-Data & Feedback State Group

## Involved Onyx Components & Hierarchy

```text
State Container (Centered in the content area)
├── Visual anchor: Icon (@sit-onyx/icons) or OnyxAvatar
├── Text group:
│   ├── OnyxHeadline (is="h2" or "h3", name the state concisely)
│   └── OnyxText (color="neutral-medium", explain the cause & offer guidance)
└── Action cluster:
    ├── OnyxButton (mode="primary", primary recovery action)
    └── OnyxButton (mode="plain", secondary helper action or "Reset filters")
```

## Typical Use Case

- `empty-feedback-states.md`
- Empty states in tables (`OnyxDataGrid`), search results, or favorites

## Composition Rules

- **Never a dead end:** An empty state must always enable a direct action.
- **Clear tone:** Friendly and supportive; keep technical error codes subtly subordinate. Follow the 3-part message structure in `SKILL.md` Section 3.4 (what happened, why, how to resolve).
- **Centering:** Align vertically and horizontally within the respective content area (minimum height e.g. `20rem`).

## Vue 3 Composition Pattern

```vue
<template>
  <div class="empty-state">
    <div class="empty-state__icon-wrapper">
      <OnyxIcon :icon="iconSearch" size="48px" color="neutral-medium" />
    </div>

    <OnyxHeadline is="h2" class="empty-state__title">
      {{ title || "No results found" }}
    </OnyxHeadline>

    <OnyxText color="neutral-medium" class="empty-state__description">
      {{
        description ||
        "No data is available for your search query. Please check your filter settings."
      }}
    </OnyxText>

    <div class="empty-state__actions">
      <OnyxButton v-if="showReset" label="Reset filters" mode="outline" @click="$emit('reset')" />
      <OnyxButton
        v-if="primaryActionLabel"
        :label="primaryActionLabel"
        mode="primary"
        @click="$emit('action')"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--onyx-spacing-2xl) var(--onyx-spacing-md);
  min-height: 22rem;

  &__icon-wrapper {
    margin-bottom: var(--onyx-spacing-md);
  }

  &__title {
    margin-bottom: var(--onyx-spacing-2xs);
  }

  &__description {
    max-width: 32rem;
    margin-bottom: var(--onyx-spacing-lg);
  }

  &__actions {
    display: flex;
    gap: var(--onyx-spacing-sm);
  }
}
</style>
```
