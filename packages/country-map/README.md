<div align="center" style="text-align: center">
<img alt="Onyx logo" src="https://raw.githubusercontent.com/SchwarzIT/onyx/main/packages/assets/src/onyx-brand/signet.svg" height="96px">
</div>

<br>

# @sit-onyx/country-map

Interactive country map components and country outline data using the onyx design system created by [Schwarz Digits](https://schwarz-digits.de).

The package contains the `OnyxCountryMap` and `OnyxCountryMapItem` components. The country outlines are JSON files that are not part of the bundle, so they are only loaded when you import them.

| File                | Content                                                                                                                                               |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data/default.json` | All countries in the coordinate system of the world map                                                                                               |
| `data/lidl.json`    | 54 countries (Europe, North Africa, Middle East, US, RU) in the same coordinate system. `US` and `CS` have a different outline than in `default.json` |
| `data/single.json`  | All countries, each with its own `viewBox` to show it as a single map                                                                                 |

## Documentation

You can find our documentation [here](https://onyx.schwarz/components/basic/country-map).
