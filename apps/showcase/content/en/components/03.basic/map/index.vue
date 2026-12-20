<script lang="ts" setup>
import type { MapData } from "@sit-onyx/map-data";
import data from "@sit-onyx/map-data/default.json";
import { OnyxMap, OnyxMapCountry } from "sit-onyx";

const countries = data as MapData;
</script>

<template>
  <OnyxMap class="map">
    <OnyxMapCountry
      v-for="(country, code) in countries"
      :key="code"
      :code="String(code)"
      :path="country.path"
    />
  </OnyxMap>
</template>

<style scoped>
.map {
  width: 100%;
  height: 100%;
}
</style>
