# Component Group: Form Section & Configuration Group

## Involved Onyx Components & Hierarchy

```text
Form Section
├── OnyxHeadline (is="h2", section title)
├── OnyxText (Explanation / helper text for the section)
├── Form Grid (.onyx-grid)
│   ├── OnyxInput (Text / number / email)
│   ├── OnyxSelect (Catalog / selection values)
│   ├── OnyxDatepicker (Appointment / validity dates)
│   ├── OnyxSwitch (Enable/disable boolean features)
│   └── OnyxTextarea (Free text / notes)
├── OnyxInfoCard (Contextual warning or policy note)
└── Form Footer (Save / cancel)
```

## Typical Use Case

- `settings-configuration.md`
- Edit forms in `detail-object-view.md`

## Composition Rules

- **Always bind labels:** Form elements must always have explicit labels and, where applicable, helper texts (`message`) via the Onyx props.
- **2-column logic:** On desktop, form fields typically span 6 columns (`.onyx-grid-md-span-6`), full-width elements (e.g. textarea) span 12 columns.
- **Isolate destructive sections:** Place dangerous settings (e.g. "Delete account") in a separate section with a clear red warning info card and `color="danger"`.
- **Discard unsaved changes:** If the user tries to leave the form with unsaved changes, confirm via `OnyxAlertModal` — never discard silently.

## Vue 3 Composition Pattern

```vue
<template>
  <form class="config-section" @submit.prevent="saveSettings">
    <div class="config-section__intro">
      <OnyxHeadline is="h2">Notification Settings</OnyxHeadline>
      <OnyxText color="neutral-medium">
        Define how and when notifications are sent to the responsible reviewers.
      </OnyxText>
    </div>

    <div class="onyx-grid">
      <OnyxSelect
        v-model="notificationFrequency"
        label="Delivery frequency"
        :options="frequencyOptions"
        class="onyx-grid-span-12 onyx-grid-md-span-6"
      />
      <OnyxInput
        v-model="targetEmail"
        label="Collective email"
        type="email"
        class="onyx-grid-span-12 onyx-grid-md-span-6"
      />
      <div class="onyx-grid-span-12 config-section__switch">
        <OnyxSwitch v-model="sendEscalations" label="Automatic escalation on missed deadline" />
      </div>
      <OnyxInfoCard headline="Important note" color="warning" class="onyx-grid-span-12">
        Escalations are sent directly to the audit management team.
      </OnyxInfoCard>
    </div>

    <div class="config-section__actions">
      <OnyxButton label="Discard changes" mode="plain" color="neutral" />
      <OnyxButton label="Save" mode="primary" type="submit" />
    </div>
  </form>
</template>
```
