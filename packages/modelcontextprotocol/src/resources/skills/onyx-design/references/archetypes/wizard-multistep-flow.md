# Archetype: Wizard / Multi-Step Flow

## Business Purpose & Intent

Guided, multi-step data entry or step-by-step process execution (e.g. creating a new audit, booking a pool vehicle, promotional material configuration, space planning). Reduces cognitive load, prevents incomplete entries, and guides through validations.

## Zone Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│ Header: process title + cancel button ("Close & save as draft")       │
├────────────────────────────────────────────────────────────────────────┤
│ Progress zone: OnyxStepper (step indicator with state)                 │
│ [1. Basic data] ─── [2. Parameters] ─── [3. Assignment] ─── [4. Review]│
├────────────────────────────────────────────────────────────────────────┤
│ Central step canvas:                                                   │
│ Only show the inputs of the current step                               │
│ Form elements cleanly grouped, validation hints inline                 │
├────────────────────────────────────────────────────────────────────────┤
│ Sticky Bottom Bar (OnyxBottomBar):                                     │
│ [Back] (plain button)                   [Save]  [Next] (CTA)           │
└────────────────────────────────────────────────────────────────────────┘
```

## Design Latitude & Anti-Template Rules

- **Sticky footer bar:** The primary forward trigger (`OnyxButton` with `mode="primary"`) and the back button always sit in `OnyxBottomBar`, so the user doesn't have to scroll to find actions on long forms.
- **Step validation before proceeding:** The CTA button remains disabled or validates on click before switching steps.
- **Summary step:** The final step clearly summarizes all entered data (key-value lists in cards) before final submission.

## Overlay Note

"Close & save as draft" or "Discard changes and exit" from the wizard header must use `OnyxAlertModal` when unsaved input would be lost — see `SKILL.md` Section 3.2.

## Typical Onyx Component Groups

- `wizard-process-navigation.md`
- `form-section-configuration.md`
- `app-shell-navigation.md`
