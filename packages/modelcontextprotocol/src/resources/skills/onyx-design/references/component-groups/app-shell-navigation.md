# Component Group: Application Shell & Navigation Frame

## Involved Onyx Components & Hierarchy

```text
OnyxAppLayout (Root)
├── OnyxSidebar (Persistent, collapsible – primary navigation)
│   ├── OnyxAppArea (Brand logo / workspace switcher)
│   ├── OnyxNavItem[] (Main domains / modules)
│   └── OnyxNavButton / user profile trigger
└── OnyxPageLayout (Central scroll container & container-query parent)
    ├── OnyxNavBar (Top bar for breadcrumb & context actions)
    │   ├── OnyxBreadcrumb (Orientation in the navigation tree)
    │   └── OnyxFlyoutMenu (User menu / notifications)
    └── [Page Content]
```

## Typical Use Case

All business layouts and archetypes (standard foundation of every application).

## Composition Rules

- **Parent container:** `OnyxPageLayout` must be the root element of every individual page; it automatically sets `container-type: inline-size;` for responsive container queries.
- **Scroll behavior:** `OnyxSidebar` and `OnyxNavBar` remain fixed (sticky/persistent). Screen content scrolls within `OnyxPageLayout`.
- **Left alignment:** Navigation elements and breadcrumbs start left-aligned and line up exactly with the main content.
- **Navigation items:** Use `OnyxNavItem` exclusively for navigation inside `OnyxNavBar`/`OnyxSidebar` — never `OnyxButton`. Prefer `drilldownMode="internal"` for sub-navigation.
- **User menu overlay:** The account/user menu triggered from `contextArea` uses `OnyxFlyoutMenu`, not `OnyxDialog` or `OnyxModal`.

## Vue 3 Composition Pattern

```vue
<template>
  <div class="app-shell">
    <!-- Optional in a global Nuxt/App layout -->
    <OnyxPageLayout>
      <header class="app-shell__topbar">
        <OnyxBreadcrumb :items="breadcrumbItems" />
        <div class="app-shell__actions">
          <OnyxIconButton :icon="iconBell" label="Notifications" color="neutral" />
          <OnyxFlyoutMenu :label="userName">
            <OnyxMenuItem label="Profile" />
            <OnyxMenuItem label="Log out" color="danger" />
          </OnyxFlyoutMenu>
        </div>
      </header>

      <main class="app-shell__content">
        <slot />
      </main>
    </OnyxPageLayout>
  </div>
</template>
```
