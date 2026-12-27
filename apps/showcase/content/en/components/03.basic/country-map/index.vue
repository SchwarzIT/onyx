<script lang="ts" setup>
import { OnyxCountryMap, OnyxCountryMapItem, type CountryMapData } from "@sit-onyx/country-map";
import data from "@sit-onyx/country-map/data/default.json";

const countries = data as CountryMapData;
</script>

<template>
  <OnyxCountryMap class="map">
    <OnyxCountryMapItem
      v-for="(country, code) in countries"
      :key="code"
      :code="String(code)"
      :path="country.path"
    />
  </OnyxCountryMap>
</template>

<style scoped>
.map {
  width: 100%;
  height: 100%;
}
</style>
