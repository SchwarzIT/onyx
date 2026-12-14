# @sit-onyx/playwright-utils

## 1.3.1

### Patch Changes

- 687b12e: bump `engines.node` definition from `>=20` to `>=22` since Node version 20 is end of life

## 1.3.0

### Minor Changes

- 1fbdb44: feat(useMatrixScreenshotTest): add `fastNoIsolation` flag for `useMatrixScreenshotTest`

  Usually `useMatrixScreenshotTest` creates a combined matrix screenshot that includes the screenshots for every column-row combination. Every combination is mounted individually, which allows to perform pointer or keyboard interactions before taking a screenshot.
  If the isolation is not necessary, consider enabling `fastNoIsolation` which is way faster, as it mounts all combinations together. On the downside the hooks will not be executed.

## 1.2.2

### Patch Changes

- 3976c55: fix(useMatrixScreenshotTest): Reduce flakiness by waiting for all images to have been loaded before performing the matrix screenshot comparison
- 3976c55: fix(expectEmit): Reduce flakiness by performing retries when checking for the emit

## 1.2.1

### Patch Changes

- b62e57c: fix(expectEmit): Improve error/failure messages

## 1.2.0

### Minor Changes

- 919731c: feat(executeMatrixScreenshotTest): Added new option `screenshotOptions` to pass playwright LocatorScreenshotOptions

## 1.1.1

### Patch Changes

- 0b13ab6: fix(screenshot-matrix): support using UTF-16 characters for rows and columns

  You can now use UTF-16 characters for row and column names when capturing screenshot matrix tests since they will now be escaped with `String.codePointAt()` so the resulting CSS grid layout areas have valid values in such cases.

## 1.1.0

### Minor Changes

- effbc01: feat(useMatrixScreenshotTest): support passing a custom `test` function

  This allows e.g. to pass in custom text [fixtures](https://playwright.dev/docs/test-fixtures#creating-a-fixture).
  Example:

  ```ts
  import { test } from "./custom-fixtures";

  export const { executeMatrixScreenshotTest } = useMatrixScreenshotTest({ test });
  ```

## 1.0.0

### Major Changes

- 7fde5eb: We proudly announce:

  ## 🎉 Major release of version 1.0.0 🎉

  _There are no changes to the latest `beta` version._

  Thanks for all your help, bug reports and feature requests that made this possible.
  Our work still continues, we are actively working on new and more features and bug-fixes.

  Meet us at the [SITCON.perform](https://sitcon.schwarz/) in our UXDS Design room.

  With the **1.0.0** release the package API is stable and there won't be any breaking changes until the next major release.
  We don't expect more then one major release per year.

## 1.0.0-beta.5

### Minor Changes

- 17edbba: feat: implemented emit spy helper functions: `createEmitSpy` and `expectEmit`

## 1.0.0-beta.4

### Major Changes

- 1911f6c: feat(dist)!: Removed commonjs builds
  - **BREAKING CHANGE:** We dropped commonjs (cjs) builds and packages are now shipped as a [pure esm package](https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c#pure-esm-package). Node >= 18 is required.

## 1.0.0-beta.3

### Minor Changes

- ec6e617: feat: add utility `useFocusStateHooks`

## 1.0.0-beta.2

### Patch Changes

- db28d04: fix: prevent `Unknown file extension ".ts"` error

## 1.0.0-beta.1

### Major Changes

- 6709c88: release version `1.0.0-beta.1`

  There are no changes in this version. We only bumped/fixed the package version to `1.0.0-beta.1` to be aligned with other packages.

## 0.1.0-beta.0

### Minor Changes

- ad309b3: feat: implement `useMatrixScreenshotTest` and `adjustSizeToAbsolutePosition`

  See our [docs](https://onyx.schwarz/development/packages/playwright-utils.html) for further information.
