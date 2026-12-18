# Archetype: Detail / Object View

## Business Purpose & Intent

Inspection, management, and maintenance of a single business object (e.g. vehicle, employee, security incident, product master, audit report). The user wants to read master data, adjust attributes, check linked documents, and trace activity histories.

## Zone Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│ Breadcrumb Nav: back to the parent work queue                         │
├────────────────────────────────────────────────────────────────────────┤
│ Entity Header:                                                         │
│ [Icon/Avatar]  Title / Object ID  [Status Badge]       [Action Buttons│
│ Short metadata: created on, owner, tenant                              │
├────────────────────────────────────────────────────────────────────────┤
│ Sub-Navigation: OnyxTabs (e.g. Overview | Details | History | Files)   │
├────────────────────────────────────────────────────────────────────────┤
│ Main area (grid-based):                                                │
│ ┌────────────────────────────────────────┬───────────────────────────┐ │
│ │ Main content (e.g. 8 columns)          │ Sidebar (4 columns)       │ │
│ │ - Key-value metadata in OnyxCard        │ - Status log/audit log    │ │
│ │ - Domain sections with OnyxAccordion    │ - Linked relations        │ │
│ └────────────────────────────────────────┴───────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
```

## Design Latitude & Anti-Template Rules

- **Strictly avoid card-in-card:** Never nest cards within cards! Use dividers (`OnyxDivider`), semantic spacing, or `OnyxAccordion` for structuring instead.
- **Maintain left alignment:** Keep all labels, values, and form fields consistently left-aligned (scannability).
- **Context-sensitive sidebar:** The right companion column serves quick meta information (e.g. activity feed, contact person) and should wrap below the main content on mobile devices.

## Overlay Note

Quick, anchored previews (e.g. hovering a related entity's name to see a summary card) use `OnyxDialog`. Editing a full attribute set in a focused sub-flow uses `OnyxModal`. Deleting or archiving the object uses `OnyxAlertModal` — see `SKILL.md` Section 3.1.

## Typical Onyx Component Groups

- `entity-detail-header.md`
- `form-section-configuration.md`
- `app-shell-navigation.md`
