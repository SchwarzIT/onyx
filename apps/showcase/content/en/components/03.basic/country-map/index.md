---
title: Country map
componentName: OnyxCountryMap
package: "@sit-onyx/country-map"
---

Country maps display countries as an interactive SVG. Each country is an `OnyxCountryMapItem` inside an `OnyxCountryMap`, so you decide which countries are shown, in which order and with which content.

## Installation

Install the npm package into your project:

:npm-install-code-tabs{packages="@sit-onyx/country-map"}

Then import the styles. We recommend to import them globally in the root of your application, after the general `sit-onyx` styles:

```ts
import "sit-onyx/style.css";
import "@sit-onyx/country-map/style.css";
```

The package also contains the country outlines as JSON files that are only loaded when you import them: `data/default.json` (all countries of the world map), `data/lidl.json` (a subset of 54 countries) and `data/single.json` (every country with its own `viewBox`). Import only the file you need.

## Examples

### Basic

Render one `OnyxCountryMapItem` per country. Set `with-hover` to highlight the country under the pointer and `auto-fit` to scale the visible countries to the available space.

<<< ./examples/Basic.example.vue preview=true layout="fullWidth"

### Selection

Set `with-selection` and bind `v-model` to let users select countries by click or with Enter / Space. `max-selections` limits the number of selected countries. Single countries can be excluded with `disabled`.

<<< ./examples/Selection.example.vue preview=true layout="fullWidth"

### Tooltip and labels

The `tooltip` slot of the map is shown for the hovered or focused country. A country can override it with its own `tooltip` slot. The `polylabel` slot places content at the point where it fits best into the country, in a constant size regardless of the zoom.

To display localized country names, use the native [Intl.DisplayNames](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames) API.

<<< ./examples/Tooltip.example.vue preview=true layout="fullWidth"

### Single country

To show a single country, pass its `viewBox` from `single.json` to the map.

<<< ./examples/SingleCountry.example.vue preview=true

### Styling

Countries are styled with CSS variables such as `--onyx-country-map-item-fill`, `--onyx-country-map-item-fill-hover`, `--onyx-country-map-item-fill-selected` and `--onyx-country-map-item-stroke`. Set them on the map to style all countries, or on a single country to override them.

<<< ./examples/Styling.example.vue preview=true layout="fullWidth"
