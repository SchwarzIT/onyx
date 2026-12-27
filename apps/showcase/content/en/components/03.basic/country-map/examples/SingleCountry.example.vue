<script lang="ts" setup>
import { OnyxCountryMap, OnyxCountryMapItem, type CountryMapData } from "@sit-onyx/country-map";
import data from "@sit-onyx/country-map/data/single.json";

const germany = (data as CountryMapData).DE!;
</script>

<template>
  <OnyxCountryMap class="map" :view-box="germany.viewBox">
    <OnyxCountryMapItem code="DE" :path="germany.path" />
  </OnyxCountryMap>
</template>

<style scoped>
.map {
  height: 16rem;
}
</style>
