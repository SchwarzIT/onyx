# Archetype: Overview / Analytical Dashboard

## Business Purpose & Intent

Analysis, monitoring, and decision support. The user needs a condensed overview of system states, business statistics, or performance indicators. The goal is to recognize priorities at a glance and jump into detail areas when anomalies arise.

## Zone Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│ Main Navigation (OnyxNavBar / OnyxSidebar)                              │
├────────────────────────────────────────────────────────────────────────┤
│ Page Header: Title, context variable (e.g. tenant/branch), time range  │
├────────────────────────────────────────────────────────────────────────┤
│ Filter bar / control zone: quick filters, date range picker            │
├────────────────────────────────────────────────────────────────────────┤
│ Primary visual center: metric summary OR main chart                   │
│ (Asymmetric layout: e.g. 8 cols chart + 4 cols alert feed)             │
├────────────────────────────────────────────────────────────────────────┤
│ Secondary zone: breakdown / trend tables / task queue                  │
└────────────────────────────────────────────────────────────────────────┘
```

## Design Latitude & Anti-Template Rules

- **NO reflexive "4 cards on top" scheme:** If time-series analysis is the focus, the main chart belongs in the strongest visual position at the top left; KPIs can be placed as a vertical sidebar or inline badges.
- **Asymmetric weighting:** Use the Onyx 12-column grid (`.onyx-grid`). Combine, for example, a wide data visualization (`.onyx-grid-span-8`) with a compact action/alert list (`.onyx-grid-span-4`).
- **Progressive disclosure:** Only show core metrics permanently. Make further dimensions accessible via tabs (`OnyxTabs`) or flyouts.

## Typical Onyx Component Groups

- `app-shell-navigation.md`
- `metric-status-deck.md`
- `data-explorer-filterbar.md`
