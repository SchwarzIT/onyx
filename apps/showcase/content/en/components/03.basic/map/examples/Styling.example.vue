<script lang="ts" setup>
import type { MapData } from "@sit-onyx/map-data";
import data from "@sit-onyx/map-data/default.json";
import { OnyxMap, OnyxMapCountry } from "sit-onyx";

const countries = data as MapData;
const codes = ["DE", "FR", "IT", "ES", "PL"];
</script>

<template>
  <OnyxMap class="map" with-hover auto-fit>
    <OnyxMapCountry
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="countries[code]!.path"
      :style="
        code === 'DE' ? '--onyx-map-country-fill: var(--onyx-color-base-primary-500)' : undefined
      "
    />
  </OnyxMap>
</template>

<style scoped>
.map {
  height: 24rem;
  --onyx-map-country-fill: var(--onyx-color-base-neutral-300);
  --onyx-map-country-fill-hover: var(--onyx-color-base-primary-300);
  --onyx-map-country-stroke: var(--onyx-color-base-background-blank);
}
</style>
