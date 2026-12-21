---
name: onyx-design
description: Procedural layout and composition knowledge for the Onyx Design System. Creates realistic, consistent business interfaces from verified Onyx components and archetypes. Load this skill before writing or editing any UI code, regardless of how short the prompt is.
---

# Onyx UI-Composition Skill

This skill provides the procedural layout and composition knowledge needed to compose complete, ergonomic, and consistent business web applications from the atomic building blocks of the **Onyx Design System**.

---

## 1. Role Distribution & Single Source of Truth

| Domain                              | Responsibility                                                                                                          | Source                                                                                   |
| :---------------------------------- | :---------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Foundations, Tokens & Core APIs** | Color variables (`--onyx-*`), font sizes, densities, breakpoints, exact props, slots, and events of all Onyx components | **Onyx MCP** (`onyx-onyx-foundation`, `onyx-onyx-components`, `onyx-get-component-docs`) |
| **Page Architecture & Composition** | Page archetypes, zone models, component groups (co-occurrence), layout hierarchies, responsive arrangement              | **This skill (`onyx-ui-composition`)** + `references/`                                   |
| **UX & Platform Guardrails**        | Overlay choice, destructive-action safety, focus/keyboard behavior, system-message tone                                 | **This skill — Section 3 (`ux_and_hig_rules`)**                                          |

> **Most important rule:** Never redefine tokens, colors, or component APIs. Always query current specifications live via the **Onyx MCP**.

---

## 2. `skill_protocol` — Mandatory Two-Phase Workflow

### Phase 1 — Plan & Clarify

1. **Clarify intent and pick exactly one archetype** from `references/archetypes/`:
   - `analytical-dashboard.md`
   - `triage-data-explorer.md`
   - `detail-object-view.md`
   - `settings-configuration.md`
   - `wizard-multistep-flow.md`
   - `empty-feedback-states.md`
2. **Select 2–4 matching component groups** from `references/component-groups/` (each archetype file lists its typical groups at the bottom).
3. **If the task involves an overlay, a destructive action, focus/keyboard behavior, or user-facing copy**, apply the full `ux_and_hig_rules` in Section 3 below.

### Phase 2 — Fetch, Compose, Verify

4. **Fetch specs & tokens via the Onyx MCP.** Call `tools.Onyx["onyx-get-component-docs"]` or `tools.Onyx["onyx-onyx-components"]` for every component involved. Never guess props, slots, or event names.
5. **Compose the view** using only the archetype's zone architecture and the selected component groups' verified patterns.
6. **Run the `self_critique_gate`** (Section 6) and print it as a Markdown block before the code.

### Hard Prohibitions (never do these)

- **No hardcoded colors or spacing.** Use only `var(--onyx-color-*)` and `var(--onyx-spacing-*)` tokens.
- **No stacked modals.** An `OnyxModal`/`OnyxAlertModal` must never open another `OnyxModal`/`OnyxAlertModal`.
- **No silent custom variants.** Never invent a visual variant, color, or density that isn't a documented Onyx option.
- **No more than one dominant primary action per view.** Exactly one `OnyxButton color="primary" mode="default"` (or equivalent FAB) may be the visually dominant call-to-action on a given screen or modal.
- **No card-in-card nesting.** Never place an `OnyxCard` inside another `OnyxCard`.
- **No invented domain components.** Don't define project-specific components like `AssetItem` or `CustomerRow` — always compose from official Onyx components.

---

## 3. `ux_and_hig_rules` — Overlay, Destructive-Action, Focus & Copy Guardrails

These rules close the gap found when comparing Apple's Human Interface Guidelines (HIG) against the Onyx component documentation. They are enforceable if/then rules, not prose. Apply them whenever a task involves an overlay, a destructive action, keyboard/focus behavior, or user-facing error/status copy.

> Out of scope by explicit decision: minimum touch/click target sizing is **not** enforced by this skill.

### 3.1 Overlay Hierarchy — Which Onyx Overlay to Use

Three Onyx overlay components exist. Choosing the wrong one is the single most common composition mistake — use this decision table every time an overlay is needed.

| Component            | Use when                                                                                                                                                                     | Anchoring                                                        | Backdrop                                                                           | Example                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **`OnyxDialog`**     | A lightweight, contextual expansion of something already visible — effectively an "expanded tooltip". The user stays oriented in the page; nothing is blocked.               | Anchored to the trigger element (appears next to/below/above it) | None by default                                                                    | Hovering/clicking a user's name shows a user card; clicking an info icon expands a short explanation.        |
| **`OnyxModal`**      | A focused task that needs the user's full, undivided attention, detached from any single trigger. The task is more complex than a quick glance but is not a yes/no decision. | Centered on screen                                               | Always (`backdrop="soft"` default, `"medium"` for higher focus such as onboarding) | Selecting one or more items from a large list, uploading a file, editing a multi-field settings sub-section. |
| **`OnyxAlertModal`** | An explicit decision or confirmation is required before the system performs an action — including delete, add, replace/swap, and bulk operations on multiple items.          | Centered on screen                                               | Always                                                                             | "Delete 12 selected orders?", "Replace existing file?", "Add 5 users to this group?"                         |

**Rules:**

- **Never stack overlays.** An `OnyxModal` or `OnyxAlertModal` must never open another `OnyxModal` or `OnyxAlertModal` on top of itself. If a nested decision is required, close the first overlay before opening the second, or restructure the flow (e.g. inline step within the same modal).
- **`OnyxDialog` is not a confirmation surface.** Never put a destructive or irreversible action inside an `OnyxDialog` — escalate to `OnyxAlertModal`.
- **Match color and icon to the scenario for `OnyxAlertModal`:**
  - Destructive (delete, remove, revoke) → `color="danger"`, icon communicates removal (e.g. trash).
  - Neutral confirmation (add, assign, proceed) → `color="primary"` or `"info"`, icon communicates the action (e.g. plus, check).
  - Replace/swap → `color="warning"` when the existing item is lost as a side effect, otherwise `"primary"`.
  - Bulk actions use the same rules as their single-item equivalent — the only difference is the message states the count (e.g. "Delete 12 items?").

### 3.2 Destructive Action Pattern (adopted from HIG)

Applies to any `OnyxAlertModal` (or in-page action) that is irreversible or hard to undo (delete, revoke access, discard unsaved changes, reset to defaults).

- **Name the consequence explicitly in the body text.** Never just "Are you sure?" — state what will happen: _"This will permanently delete 12 orders. This action cannot be undone."_
- **The default-focused action is always the safe one** (typically "Cancel"), so an accidental Enter/double-click cannot trigger the destructive action.
- **The destructive action button is always `color="danger"`** and labeled with a verb + object (e.g. "Delete 12 orders"), never a bare "OK" or "Yes".
- **Bulk destructive actions** must state the exact count affected and, where feasible, allow the user to review the affected items before confirming.

### 3.3 Focus Management & Keyboard Navigation (adopted from HIG)

Applies to all overlays (`OnyxDialog`, `OnyxModal`, `OnyxAlertModal`) and to in-page flyouts/menus.

- **On open:** focus moves into the overlay, landing on the first logical interactive element (for destructive confirmations, this is the safe/cancel action per the rule above).
- **While open:** focus is trapped inside the overlay — Tab/Shift+Tab cycles only through elements inside it, never back to the underlying page.
- **`Escape` always closes the topmost overlay** (unless `nonDismissible` is explicitly required, in which case a visible, keyboard-reachable close/cancel action must still exist).
- **On close:** focus returns to the exact trigger element that opened the overlay — never left on the page body or a now-removed node.
- **Tab order inside the overlay** follows the same strict left-to-right, top-to-bottom reading order as the rest of the layout — never reorder visually vs. logically.

### 3.4 User-Facing System Messages & Copy (adopted from HIG)

Applies to toasts (`OnyxToast`), inline form errors, `OnyxInfoCard`, empty/error states, and any other user-visible status text.

- **Never expose raw system internals:** no stack traces, HTTP status codes as the headline, exception class names, or backend jargon (e.g. "NullPointerException", "500 Internal Server Error" as the main message).
- **Every message follows the 3-part structure:**
  1. **What happened** — in plain, user-oriented language ("Your changes couldn't be saved.").
  2. **Why (optional)** — only if it helps the user and stays understandable without technical background ("The connection was interrupted.").
  3. **How to resolve it now** — a concrete next step, ideally as an actionable button ("Try again", "Check your connection", "Contact support").
- **Button and action labels are always verb + object**, never a bare "OK"/"Yes"/"Submit" when a more specific label is possible (e.g. "Retry upload" instead of "OK").
- **Technical identifiers (error codes, request IDs) may be shown**, but only as small, subordinate text — never as the primary message a user reads first.

---

## 4. General UI & Styling Guidelines (Global Onyx Rules)

The following design and component standards apply universally to all generated Onyx interfaces:

### 4.1 Typography & Heading Hierarchy (Strict H1–H5 Structure)

- **Never skip levels:** Strictly follow the HTML heading hierarchy (no H4 directly after H2).
  - **H1 (`is="h1"`):** Exactly once per page as the main title in the page header.
  - **H2 (`is="h2"`):** Top-level major sections, main sections, or wizard steps.
  - **H3 (`is="h3"`):** **Standard for tab headlines, card headers, and detail sections.**
  - **H4 (`is="h4"`):** Subsections within cards or form clusters.
  - **H5 (`is="h5"`):** Compact widgets, kickers, or minimal groupings.
- **Sublines, meta info & descriptions:** Styled subtly in **`neutral-medium`**:
  - Use `color="neutral-medium"` on `OnyxText` or `var(--onyx-color-text-icons-neutral-medium)`.

### 4.2 Default Density & Component Mode

- **Default mode as law:** **ALL** components run in **default mode** by default (standard size / 40px height).
- **Exceptions (`compact` / `cozy`):**
  - `.onyx-density-compact` (32px): Only for high-density data grids, compact filter toolbars, or bulk-data-heavy table rows.
  - `.onyx-density-cozy` (48px): Only for touch terminals, kiosk systems, or airy marketing/onboarding screens.

### 4.3 Icon Sizing (`@sit-onyx/icons`)

- **Standard size 24px:** Icons are rendered by default at **24x24 pixels** / `1.5rem` (`size="24px"`).
- **Prominent hero icons:** Only when an element is deliberately meant to stand out (e.g. empty states, onboarding hero, success dialogs), scale up to **48px** (`size="48px"` / `3rem`).

### 4.4 Color Philosophy & Accessibility Contrast on Tiles

- **Default is neutral:** Displayed information, labels, icons, and data values are kept **neutral** by default:
  - Text color: `var(--onyx-color-text-icons-primary-intense)` or `primary-soft` for body text.
  - Icons: `color="neutral"`.
  - Badges/tags: `color="neutral"` for purely informational status without alarm.
- **Contrast rule on colored tiles/backgrounds (A11y):**
  - If a tile has a tinted background color (e.g. brand `primary-100` or `warning-100`), do **NOT** place same-colored primary buttons or primary badges on it (risk of contrast loss).
  - Inside colored tiles, use high-contrast **neutral components** instead (e.g. `OnyxButton mode="outline" color="neutral"` or text in `neutral-intense`) to ensure WCAG AA contrast.
- **Colors only for targeted highlighting:**
  - Primary colors (`color="primary"` / `--onyx-color-base-primary-*`) are reserved for the page's main CTA or the active selection state.
  - Semantic colors (`success`, `warning`, `danger`) are used **exclusively** when a system state strictly requires it (e.g. escalation, error, successful check). Never as pure decoration!

### 4.5 Subtle Actions: `OnyxSystemButton`

- **Subtle inline interactions:** For secondary helper actions such as **"copy value"**, **"open info tooltip"**, **"expand row"**, or **"edit entry"** on labels/metadata, always use the compact, borderless **`OnyxSystemButton`** (or `OnyxIconButton color="neutral"`).
- Never use large standard `OnyxButton`s for such fine-grained actions.

### 4.6 Form Ergonomics: Consistent Widths & Layout Stability (No Jumping)

- **Equal lengths within groupings (no staircase effect):**
  - Form elements within a shared row or column group must have **exactly the same width** (e.g. via `.onyx-grid-span-12 .onyx-grid-md-span-6` or `width: 100%`).
  - Avoid inconsistent widths of adjacent fields (e.g. a 200px input next to a 350px select) to create a clean, calm alignment.
- **Layout stability during input/validation (anti-layout-shift):**
  - **Reserve space for validation messages:** Form fields must not push the surrounding layout down when errors or helper texts appear.
  - Always reserve the required space for helper or error messages (e.g. fixed container heights or standardized message props of Onyx inputs).
  - No dynamically popping-up elements that shift sibling components; use inline indicators or reserved zones instead.

---

## 5. Design Guardrails & Harmonization with the Onyx Foundation

### Basic Page Anatomy

Every Onyx application is divided into four strictly separated zones:

1. **Root & Shell (`OnyxAppLayout`):** Global frame at the root (`App.vue`), holds navigation and toasts/flyouts.
2. **Main Navigation (`OnyxNavBar` / `OnyxSidebar`):** Persistent navigation (horizontal at the top or vertical on the left), independent of content scroll areas.
3. **Page Content (`OnyxPageLayout`):** Central scroll container for each individual page. Automatically sets `container-type: inline-size` for responsive container queries (`.onyx-grid`).
4. **Bottom Bar (`OnyxBottomBar`):** Scroll-independent, fixed action bar for primary screen actions or wizard steps (`OnyxPageLayout #footer`).

### DO (Ergonomics & Best Practices)

- **One clear visual center per view:** Every page has exactly one primary focus area (e.g. the data grid in triage views or the main chart in a dashboard).
- **Onyx compositions instead of raw HTML:** Always use `OnyxDataGrid` instead of `<table>` / `<OnyxTable>`, `OnyxButton` instead of `<button>`, `OnyxInput` instead of `<input>`.
- **Bind links via props:** Use the `link` prop on `OnyxButton`, `OnyxNavItem`, `OnyxMenuItem`. Never wrap them in raw `<a>` tags.
- **Always account for loading, empty, and error states:**
  - Represent loading states via `:skeleton="true"` on the data grid/page layout or `OnyxSkeleton`.
  - Handle empty search results with the `Zero-Data & Feedback State Group` (including an actionable CTA).
- **Strict left alignment:** All labels, text, and components in the content area start strictly left-aligned (exception: numeric columns and currencies in data grids are right-aligned).
- **Container queries & grid:** Structure columns responsively via `.onyx-grid` and `.onyx-grid-span-*` (or breakpoint spans like `.onyx-grid-md-span-6`).

### DON'T (Strict Prohibitions)

- **NO CARD-IN-CARD NESTING:** Never nest an `OnyxCard` inside another `OnyxCard`! Use `OnyxDivider`, semantic spacing (`--onyx-spacing-*`), or `OnyxAccordion` for subdivisions instead.
- **NO reflexive default templates:** Don't blindly generate 4 KPI cards on top + a table below every time! Always adapt the layout to the determined business intent.
- **NO unsolicited custom animations:** Never add CSS animations without being asked. If needed, use only `--onyx-duration-sm/md/lg`.
- **NO token deviations:** Never use static colors (hex, RGB, HSL) or static pixel paddings. Use only semantic Onyx variables (`var(--onyx-color-*)`, `var(--onyx-spacing-*)`).
- **NO invented domain components:** Don't define project-specific components like `AssetItem`, `CustomerRow`, or `OrderTable`. Always abstract to the official Onyx patterns.

---

## 6. `self_critique_gate` — Mandatory Pre-Flight Verification

Before code is output, run through this checklist and print it as a Markdown block directly before the code:

```markdown
### 🛡️ Pre-Flight Verification Protocol

- [x] 1. Archetype & zones: chosen to match references/archetypes/<file>.md.
- [x] 2. Shell architecture: OnyxAppLayout as the shell, OnyxPageLayout as the page container.
- [x] 3. Overlay choice: OnyxDialog (anchored) / OnyxModal (focused task) / OnyxAlertModal (decision) matched correctly; no stacked modals.
- [x] 4. Destructive actions: consequence named, safe action focused by default, danger button color="danger".
- [x] 5. Focus & keyboard: focus enters on open, trapped while open, returns to trigger on close; Escape closes it.
- [x] 6. Anti-card-in-card: no cards nested inside cards.
- [x] 7. H1–H5 heading hierarchy: strict order without omissions (sections/tabs = H3).
- [x] 8. Default mode: all components in default mode (no unjustified compact/cozy).
- [x] 9. Subtle actions: OnyxSystemButton for copying, tooltips, or inline help.
- [x] 10. A11y & contrast on tiles: neutral components on tinted tiles (e.g. no primary button on primary-100).
- [x] 11. Required states: loading (skeleton), empty (OnyxEmpty), error, and disabled states are all handled.
- [x] 12. System messages: user-facing copy states what happened, why (optional), and how to resolve it — no raw system/stack-trace text.
- [x] 13. Form lengths (no staircase effect): grouped fields with consistent width (grid spans); layout stable during validation.
- [x] 14. Strict left alignment & neutrality: default data neutral, sublines neutral-medium, strictly left-aligned.
- [x] 15. One dominant primary action: exactly one color="primary" mode="default" CTA per view/modal.
- [x] 16. MCP & token fidelity: all props and --onyx-\* variables verified via the Onyx MCP.
```
