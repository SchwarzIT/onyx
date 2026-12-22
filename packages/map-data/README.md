<div align="center" style="text-align: center">
<img alt="Onyx logo" src="https://raw.githubusercontent.com/SchwarzIT/onyx/main/packages/assets/src/onyx-brand/signet.svg" height="96px">
</div>

<br>

# onyx map data

Country outline data for the `OnyxMap` / `OnyxMapCountry` components of the onyx design system created by [Schwarz Digits](https://schwarz-digits.de).

The files are JSON and are not part of `sit-onyx`, so they are only loaded when you import them.

| File           | Content                                                                                                                                               |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `default.json` | All countries in the coordinate system of the world map                                                                                               |
| `lidl.json`    | 54 countries (Europe, North Africa, Middle East, US, RU) in the same coordinate system. `US` and `CS` have a different outline than in `default.json` |
| `single.json`  | All countries, each with its own `viewBox` to show it as a single map                                                                                 |

## Usage

```vue
<script lang="ts" setup>
import type { MapData } from "@sit-onyx/map-data";
import data from "@sit-onyx/map-data/default.json";
import { OnyxMap, OnyxMapCountry } from "sit-onyx";

const countries = data as MapData;
</script>

<template>
  <OnyxMap with-hover auto-fit>
    <OnyxMapCountry
      v-for="(country, code) in countries"
      :key="code"
      :code="code"
      :path="country.path"
      :polylabel="country.polylabel"
    />
  </OnyxMap>
</template>
```

For a single country, pass the `viewBox` of `single.json` to `OnyxMap`:

```vue
<OnyxMap :view-box="single.DE.viewBox">
  <OnyxMapCountry code="DE" :path="single.DE.path" />
</OnyxMap>
```
