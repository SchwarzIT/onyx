# Component Group: Multi-Step Process & Wizard Navigation Group

## Involved Onyx Components & Hierarchy

```text
Wizard Container
├── Wizard Header (Title & cancel action)
├── Step Indicator: OnyxStepper (Horizontal progress display)
├── Step Canvas (Active step, e.g. in an OnyxCard)
│   ├── OnyxHeadline (is="h2", step title)
│   └── Input forms for the individual step
└── Sticky Action Bar: OnyxBottomBar (Fixed at the bottom)
    ├── Left: OnyxButton (mode="plain", "Back")
    └── Right:
        ├── OnyxButton (mode="outline", color="neutral", "Save as draft")
        └── OnyxButton (mode="primary", "Next" / "Finish")
```

## Typical Use Case

- `wizard-multistep-flow.md`
- Guided configurations and booking processes

## Composition Rules

- **Bottom bar fixation:** `OnyxBottomBar` keeps the forward/back actions permanently at the bottom edge of the viewport.
- **Step focus:** Always only one step editable at a time; already completed steps can be jumped to via the stepper.
- **Validation lock:** The "Next" CTA is only enabled once all required fields of the active step are valid.
- **Cancel confirmation:** The wizard header's "Cancel"/close action opens `OnyxAlertModal` if the user has unsaved progress — state exactly what will be lost.

## Vue 3 Composition Pattern

```vue
<template>
  <div class="wizard-container">
    <header class="wizard-container__header">
      <OnyxHeadline is="h1">Create New Audit</OnyxHeadline>
      <OnyxStepper :steps="steps" :active-step="currentStep" />
    </header>

    <main class="wizard-container__step-canvas">
      <OnyxCard>
        <slot :name="`step-${currentStep}`" />
      </OnyxCard>
    </main>

    <OnyxBottomBar class="wizard-container__bottom-bar">
      <OnyxButton
        v-if="currentStep > 1"
        label="Back"
        mode="plain"
        color="neutral"
        @click="currentStep--"
      />
      <div class="wizard-container__right-actions">
        <OnyxButton label="Cancel" mode="outline" color="neutral" @click="confirmCancel" />
        <OnyxButton
          :label="isLastStep ? 'Start audit' : 'Next'"
          mode="primary"
          :disabled="!isCurrentStepValid"
          @click="proceedStep"
        />
      </div>
    </OnyxBottomBar>
  </div>
</template>
```
