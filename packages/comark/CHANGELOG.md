# @sit-onyx/comark

## 0.4.0

### Minor Changes

- 5c60539: - docs: Fix misnamed component in README.md
  - fix: Fix shiki dark-mode not working in some cases
  - feat: Set-up and exposed `shikiPlugin`
  - feat: `createSerializedMarkdownParser`, `createMarkdownParser` and `parseMarkdown` are pre-configured and exposed

### Patch Changes

- b6e4c52: support comark 0.10
- 687b12e: bump `engines.node` definition from `>=20` to `>=22` since Node version 20 is end of life

## 0.3.0

### Minor Changes

- d9d7a53: feat: include component meta via `@sit-onyx/comark/component-meta.json` export

## 0.2.0

### Minor Changes

- a939e3a: update to Comark 0.6.0 (which is a breaking change). See the [Comark changelog](https://github.com/comarkdown/comark/releases/tag/comark%400.6.0) for further information.

  Renamed components:

  | Removed              | Replacement            |
  | -------------------- | ---------------------- |
  | `OnyxComark`         | `OnyxMarkdown`         |
  | `OnyxComarkRenderer` | `OnyxMarkdownDocument` |

## 0.1.0

### Minor Changes

- 317e373: feat: Initial implementation of @sit-onyx/comark
