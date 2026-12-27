<script lang="ts" setup>
import { OnyxCountryMap, OnyxCountryMapItem, type CountryMapData } from "@sit-onyx/country-map";
import data from "@sit-onyx/country-map/data/default.json";

const countries = data as CountryMapData;
const codes = ["DE", "FR", "IT", "ES", "PL"];
</script>

<template>
  <OnyxCountryMap class="map" with-hover auto-fit>
    <OnyxCountryMapItem
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="countries[code]!.path"
      :style="
        code === 'DE'
          ? '--onyx-country-map-item-fill: var(--onyx-color-base-primary-500)'
          : undefined
      "
    />
  </OnyxCountryMap>
</template>

<style scoped>
.map {
  height: 24rem;
  --onyx-country-map-item-fill: var(--onyx-color-base-neutral-300);
  --onyx-country-map-item-fill-hover: var(--onyx-color-base-primary-300);
  --onyx-country-map-item-stroke: var(--onyx-color-base-background-blank);
}
</style>
