---
title: Map
componentName: OnyxMap
---

Maps display countries as an interactive SVG. Each country is an `OnyxMapCountry` inside an `OnyxMap`, so you decide which countries are shown, in which order and with which content.

## Installation

The components contain no map data. Install the official map data package with the country outlines:

:npm-install-code-tabs{packages="@sit-onyx/map-data"}

It contains three files: `default.json` (all countries of the world map), `lidl.json` (a subset of 54 countries) and `single.json` (every country with its own `viewBox`). Import only the file you need.

## Examples

### Basic

Render one `OnyxMapCountry` per country. Set `with-hover` to highlight the country under the pointer and `auto-fit` to scale the visible countries to the available space.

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

Countries are styled with CSS variables such as `--onyx-map-country-fill`, `--onyx-map-country-fill-hover`, `--onyx-map-country-fill-selected` and `--onyx-map-country-stroke`. Set them on the map to style all countries, or on a single country to override them.

<<< ./examples/Styling.example.vue preview=true layout="fullWidth"
