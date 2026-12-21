# Archetype: Settings / Configuration Page

## Business Purpose & Intent

Configuration of system parameters, business rules, user roles, notifications, or interfaces. Low daily interaction frequency, but high requirements for comprehensibility, protection against misuse, and clarity of states.

## Zone Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│ Page Header: "Settings", tenant selector (if multi-tenant)             │
├────────────────────────────────────────────────────────────────────────┤
│ Layout structure:                                                       │
│ ┌──────────────────────┬─────────────────────────────────────────────┐ │
│ │ Vertical anchor      │ Section container (main area):              │ │
│ │ navigation           │ - OnyxHeadline (section title) + subtext    │ │
│ │ - General            │ - Form grid: input, select, switches        │ │
│ │ - Permissions        │ - InfoCards for contextual explanations     │ │
│ │ - Integrations       │ - Danger zone: red-marked delete area       │ │
│ └──────────────────────┴─────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────────────────────────┤
│ Optional: Sticky Action Bar (Save / discard for unsaved changes)      │
│ OR direct autosave indicators                                          │
└────────────────────────────────────────────────────────────────────────┘
```

## Design Latitude & Anti-Template Rules

- **Combined configuration modes:** For complex systems (such as JSON editors or parameter lists), choose side-by-side views.
- **Clear marking of default values:** If parameters deviate, highlight them visually (e.g. via "Customized" badges).
- **Explicit danger zone:** Always place destructive actions (e.g. deleting an instance, revoking API keys) in a separated, clearly delimited area at the end of the page.

## Overlay Note

Any action inside the danger zone (delete instance, revoke keys, reset to defaults) must use `OnyxAlertModal` with the full destructive-action pattern from `SKILL.md` Section 3.2 — never a plain in-page toggle for irreversible changes.

## Typical Onyx Component Groups

- `form-section-configuration.md`
- `entity-detail-header.md`
- `zero-data-feedback.md`
