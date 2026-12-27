<script lang="ts" setup>
import { OnyxCountryMap, OnyxCountryMapItem, type CountryMapData } from "@sit-onyx/country-map";
import data from "@sit-onyx/country-map/data/default.json";

const countries = data as CountryMapData;
</script>

<template>
  <OnyxCountryMap class="map" with-hover auto-fit>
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
  height: 24rem;
}
</style>
