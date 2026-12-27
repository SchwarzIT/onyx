---
"@sit-onyx/country-map": minor
---

feat: add new package with the `OnyxCountryMap` and `OnyxCountryMapItem` components and country outline data

- `OnyxCountryMap` renders an SVG map with hover, focus and selection state, tooltips, auto-fit and zoom by `viewBox`
- `OnyxCountryMapItem` renders a single country as a child of `OnyxCountryMap`
- country outlines are provided as JSON files (`data/default.json`, `data/lidl.json`, `data/single.json`) that are only loaded when imported
