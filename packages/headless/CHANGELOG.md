# @sit-onyx/headless

## 0.12.1

### Patch Changes

- 687b12e: bump `engines.node` definition from `>=20` to `>=22` since Node version 20 is end of life

## 0.12.0

### Minor Changes

- fe9b472: feat: implement `createDragAndDrop` composable

## 0.11.0

### Minor Changes

- 7910ed8: feat: Implemented `createTreeView` and `createTreeViewItem` composables

## 0.10.0

### Minor Changes

- f240bd5: feat(createListbox, createCombobox): expose triggering event for `onSelect` hook handler

## 0.9.0

### Minor Changes

- 4df1b8c: refactor: rename `_unstableCreateCalendar` to `createCalendar`

### Patch Changes

- 3a757e8: fix(createSlider): allow ref with `undefined` value for `shiftStep` property

## 0.8.0

### Minor Changes

- 8551d9a: feat(createCalendar): viewMonth updates after selecting a date
- fc16972: feat(createSlider): Removed non-headless elements and properties

  - Added `getValueInPercentage` to exposed internals, which allows converting a value to a percentage value.
  - Added `track` to state, which exposes the following values:
    - start
    - startPercentage
    - end
    - endPercentage

  **BREAKING CHANGE**:

  - Removed `track` element, use the computed `track` state for rendering a track element if needed.
  - Removed `thumbContainer` element, if necessary the relative position can be calculated using `getValueInPercentage`.

  The concept of _marks_ was removed form the headless slider, as they don't have any special accessibility properties or meaning.

  - Removed option property `marks`
  - Removed type `SliderMark`
  - Removed `mark` element
  - Removed `marks` state

## 0.7.1

### Patch Changes

- f61969f: fix(createSlider): correctly center first and last mark label
- 3084837: refactor(useOutsideClick): update `inside` type to also allow `Element`

## 0.7.0

### Minor Changes

- df4fa65: feat(createSlider): adapt `mark` left position style calculation

  There is no additional `transform` necessary to align the marks, instead the necessary calculations parameters changed:

  - `positionOffset` is removed
  - `padding` is added to allow for the definition of safe-zones at the start and beginning of the trail.
  - `markWidth` is added to account it's width in the calculation and no additional transform is necessary.

  E.g.

  ```ts
  mark({
    value: markItem.value,
    label: markItem.label,
    positionOffset: "0.25rem",
  });
  ```

  is now

  ```ts
  mark({
    value: markItem.value,
    label: markItem.label,
    padding: "0.1rem",
    markWidth: "0.375rem",
  });
  ```

## 0.6.0

### Minor Changes

- 5e70c53: feat(createToggleButton): implement createToggleButton composable and testing helper

## 0.5.0

### Minor Changes

- 439809f: `_unstableCreateSlider` is renamed to `createSlider`. Additionally, a new `internals.updateValueByStep` utility is exposed now.
- 5c2bd74: feat(useOutsideClick): support passing component refs to inside option
- ff44b67: feat(createDataGrid): first implementation

### Patch Changes

- 4e7daca: fix(createElRef): make returned ref nullable

  When using `createElRef()`, the returned ref was typed to be always defined. This is not true since the element can not be mounted yet. This fix adds `| null` to the type definition. This also aligns with the behavior of Vue's `useTemplateRef`.

## 0.4.0

### Minor Changes

- fe7b384: feat: expose internals.getOptionValueById for createListbox and createComboBox
- 523b7b9: refactor `createSlider` implementation

  Breaking changes: This change includes breaking changes. Since the `createSlider` is marked as unstable, we allow for breaking changes within minor versions.

  - update and optimize internal implementation
  - remove `onCommit` option, use `onChange` instead
  - prevent thumbs from overlapping each other in range mode
  - remove `rail` element since it is not needed
  - removed unnecessary exposed states: isDragging, activeThumbIndex, isRange, trackOffset, trackLength
  - renamed exposed states: marksList => marks, normalizedValues => normalizedValues
  - removed unnecessary exposed internals: clampValue and roundToStep, use the new unified `updateValue` instead
  - removed `discrete` option. Pass a corresponding `step` value if you only want to allow certain discrete values
  - export `singleSliderTesting` and `rangeSliderTesting` Playwright test utils

### Patch Changes

- b3cb469: refactor(useOutsideClick): replace setTimeout with event-driven approach

## 0.3.0

### Minor Changes

- a2aa7c7: feat(OnyxCalendar): implemented individual disabled dates
- 13f8d31: feat: implement `_unstableCreateSlider` composable

  Special thanks to [lovelycentury](https://github.com/lovelycentury) for contributing the slider to onyx 🎉

  For now, the slider is marked as experimental/unstable which means that it is still under active development and the API might change in patch or minor releases. Keep an eye on the [changelog](https://onyx.schwarz/development/packages/changelogs/sit-onyx.html) when using the slider.

- 7817640: feat(OnyxCalendar):
  - implemented week select for range select-mode
  - implemented style improvements
  - implemented tests for range select-mode and keyboard navigation

## 0.2.0

### Minor Changes

- 86b5fc7: feat(OnyxCalendar):
  - implement `selectionMode` property for single, multi and range selection
  - replaced `initialDate` property with `v-model:viewMonth`
  - implement `modelValue / v-model` for selection (depending on selectionMode property)
  - implement `day` slot for custom content
  - implement `showCalendarWeeks` property week numbers

## 0.1.0

### Minor Changes

- 7fde5eb: Development Release

  This package is not yet stable and the API might change multiple times before the `1.0.0` release.

  There are no changes to the latest `beta` version.

## 1.0.0-beta.24

### Minor Changes

- 51889c7: feat(isPrintableCharacter): making now use of the Segmenter Intl API for detection of printable keyboard characters, replacing the static NAMED_KEYS_SET lookup.

## 1.0.0-beta.23

### Minor Changes

- 941b4a3: feat: export "useOutsideClick" composable

## 1.0.0-beta.22

### Major Changes

- 4018961: feat(dist)!: Added esm build
  - **BREAKING CHANGE:** Actual esm dist build was added. So far only typescript was provided.

## 1.0.0-beta.21

### Major Changes

- 1911f6c: feat(dist)!: Removed commonjs builds
  - **BREAKING CHANGE:** We dropped commonjs (cjs) builds and packages are now shipped as a [pure esm package](https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c#pure-esm-package). Node >= 18 is required.

## 1.0.0-beta.20

### Minor Changes

- ec6e617: feat(createMenuButton): add `position` option to support flyouts that open to the top

## 1.0.0-beta.19

### Minor Changes

- d22943e: - feat(onOutsideClick): support `checkOnTab` option to also check the outside focus when pressing the Tab key
  - feat(createMenuButton): support keyboard navigation when menuitems with nested children exist
  - fix(createMenButton): correctly apply trigger events when changing between hover and click trigger dynamically

## 1.0.0-beta.18

### Minor Changes

- 43df367: added disabled prop in OnyxMobileNavButton, OnyxFlyout, OnyxFlyoutMenu, OnyxUserMenu

## 1.0.0-beta.17

### Patch Changes

- ece5641: chore: replace redundant useManagedState with defineModel

  The changes are mostly internal, but the typings were of `OnyxSelect` were improved:

  - The `modelValue` now infers a specific subtype of `SelectOptionValue` and the `options` values must match.
  - `withSearch`: Filtering of the options will not automatically disabled anymore when `searchTerm` is bound. Instead `noFilter` must be set.

## 1.0.0-beta.16

### Minor Changes

- 5210eb5: fix(OnyxFlyoutMenu): When the flyout menu opens on click, should be closed on the second click of the button. Decreased the gap between "more button" and flyout to 8px (0.5 rem)

## 1.0.0-beta.15

### Patch Changes

- b01942c: fix(createListbox): do not scroll whole page when opening with selected value

## 1.0.0-beta.14

### Minor Changes

- b76647b: feat(createMenuButton): add new trigger property that enables the flyout to be expanded on click, not on hover. The default behavior is on hover

## 1.0.0-beta.13

### Patch Changes

- b4c466f: fix: fix navigation menu opening with delay

## 1.0.0-beta.12

### Minor Changes

- a3eb7d0: feat(createTabs): support skipping disabled tabs for keyboard navigation

  Disabled tabs will now be skipped/ignored when navigating via keyboard.
  You need to provide the disabled state when calling the `tabs()` element, e.g.:

  ```vue
  <button v-bind="tab({ value: 'tab-1', disabled: true })" />
  ```

## 1.0.0-beta.11

### Minor Changes

- 8421235: feat(tabs): support keyboard navigation
  - Arrow left/right: Focus previous/next tab
  - Home: Focus first tab
  - End: Focus last tab
  - Enter/space: Select currently focused tab

## 1.0.0-beta.10

### Patch Changes

- fda8a30: fix(tabsTesting): correctly test switching to second tab

## 1.0.0-beta.9

### Minor Changes

- 616550f: feat(headless): implement basic tabs composable #2038

  The package now supports a `createTabs` composable and `tabsTesting()` Playwright utility.

## 1.0.0-beta.8

### Major Changes

- dc00809: feat: support SSR for OnyxSelect, OnyxNavButton, OnyxUserMenu and more components

  Removed `createId()` utility. Use Vue's new `useId()` utility which is SSR safe and supported since Vue `>= 3.5.0`.

## 1.0.0-beta.7

### Patch Changes

- 410064e: fix(OnyxSelect, listbox): Fix auto scroll behavior with search input

## 1.0.0-beta.6

### Patch Changes

- 820e63a: fix(listbox): Fix listbox auto scrolling behavior when it's closed

## 1.0.0-beta.5

### Major Changes

- 349f412: - breaking change: `useOutsideClick` - renamed `element` to `inside`: Can now accept multiple element refs
  - split `createTooltip` into `createTooltip` and `createToggletip` headless functions, as these implement different accessibility concepts: See https://inclusive-components.design/tooltips-toggletips/
  - Therefore, the `OnyxTooltip` had to be reworked:
    - on hover, the tooltip pattern is used
    - on click the toggletip pattern is used
    - the default slot now provides a `trigger` property, which needs to be bound by the user
  - Also, the `OnyxInfoTooltip` component has been updated to be accessible.

## 1.0.0-beta.4

### Major Changes

- 7ea9194: - Replaced incorrect `HtmlHTMLAttributes` with the correct supertype `HTMLAttributes`
  - implemented `createElRef`, which creates a special writeable computed that references a DOM Element and unwraps components.
    - `createElRef` returns a `HeadlessElRef`, which is a special subtype of `WritableComputedRef`. It uses a type differentiator, so no other `Ref` types can be assigned to it.
  - updated `createBuilder` `HeadlessElement` typings to only accept `HeadlessElRef` for `ref` keys. So `createElRef` must be used to create these.

## 1.0.0-beta.3

### Major Changes

- cae1e24: fix(OnyxSelect): fix cursor always jumping to the end of the search input
  feat(createComboBox): remove required, but redundant inputValue prop

## 1.0.0-beta.2

### Major Changes

- c2a6447: - implemented headless feature: `createNavigationMenu`
  - headless MenuButton:
    - now takes an `isExpandedRef` and `onToggle` via it's options
    - `flyout` element is removed as it is not needed
    - removed hover and focus toggle features and moved them to the onyx component directly as these are non spec features
  - update headless implementation in `sit-onyx`

## 1.0.0-beta.1

### Major Changes

- 2e29c45: - BREAKING CHANGE: `createTooltip` now provides a `root` element, which is used to listen for outside clicks
  - new `useGlobalListener` composable helper

## 1.0.0-beta.0

### Major Changes

- bf3ea0a: release beta version

  🎉 onyx is now beta! There are no breaking changes to the last `1.0.0.-alpha.*` version

## 1.0.0-alpha.12

### Patch Changes

- c79e491: fix(createComboBox): prevent submitting form when pressing enter

## 1.0.0-alpha.11

### Minor Changes

- 0bdb49a: feat(createComboBox): open flyout on text input for searchable combo boxes. Fix close/open bug when selecting with space

## 1.0.0-alpha.10

### Minor Changes

- d3e9321: Add new createMenuButton composable

## 1.0.0-alpha.9

### Patch Changes

- 6059d12: fix keyboard support for the select

## 1.0.0-alpha.8

### Major Changes

- 19011d6: feat(createComboBox): implement combobox

## 0.1.0-alpha.7

### Minor Changes

- 1377af6: feat(OnyxListbox): implement multiselect. Extend headless listbox to have an array modelValue if multiselect is used.

## 0.1.0-alpha.6

### Minor Changes

- 43a8616: feat(listbox): support multiple characters for type-ahead

## 0.1.0-alpha.5

### Patch Changes

- 4747445: fix(OnyxTooltip): prevent "document not defined" error in server side rendering

## 0.1.0-alpha.4

### Minor Changes

- 3d3e728: feat: support listbox keyboard shortcuts

## 0.1.0-alpha.3

### Minor Changes

- da20153: feat: add `createTooltip` composable

## 0.1.0-alpha.2

### Minor Changes

- 668d5fe: feat: add `createListbox` composable

## 0.1.0-alpha.1

### Patch Changes

- a190f80: fix: prevent type error when importing as library

## 0.1.0-alpha.0

### Minor Changes

- f427105: Enable export of headless testing util
