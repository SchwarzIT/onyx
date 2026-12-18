# Archetype: Empty / Onboarding / Error States

## Business Purpose & Intent

Guiding the user through exceptional situations: first-time use of an application (onboarding), filtered queries without results (zero search results), missing permissions, or server/system errors. The goal is to prevent frustration and immediately offer a clear course of action.

## Zone Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│ Main Shell (nav & header are preserved to maintain orientation)        │
├────────────────────────────────────────────────────────────────────────┤
│ Centered state container (aligned vertically & horizontally):          │
│                                                                        │
│                [ Visual icon / status illustration ]                   │
│                                                                        │
│                     OnyxHeadline (is="h2" / "h3")                      │
│                     "No matching orders found"                         │
│                                                                        │
│                   OnyxText (color: neutral-medium)                     │
│          "Adjust your filter settings or reset the filters             │
│           to display all data."                                        │
│                                                                        │
│            [ Button: Reset filters ]  [ Button: New entry ]            │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

## Design Latitude & Anti-Template Rules

- **No dead ends:** Every empty state must offer at least one action (`OnyxButton`) (e.g. "Reset filters", "Create new object", "Open documentation", "Try again").
- **Distinguish between first-time use and zero results:**
  - _First-time use:_ Explanatory text, onboarding aids, prominent CTA "Create first object".
  - _Zero results after filtering:_ Focus on "Reset filters" or a tip for adjusting the search.
  - _Error 403 / 500:_ Error number subtle, understandable explanation, and CTA "Back to home" or "Contact support".

## Copy Note

All text in this archetype must follow the system-message rules in `SKILL.md` Section 3.4: state what happened, why (optional), and how to resolve it — never raw error codes as the headline.

## Typical Onyx Component Groups

- `zero-data-feedback.md`
- `app-shell-navigation.md`
