<script setup lang="ts">
import OnyxCountryMapItem from "../OnyxCountryMapItem/OnyxCountryMapItem.vue";
import OnyxCountryMap from "./OnyxCountryMap.vue";
import { MAP_SAMPLE_DATA } from "./sampleData.js";

const codes = ["DE", "FR", "IT"];
</script>

<template>
  <OnyxCountryMap class="scoped-map" with-hover with-focus>
    <OnyxCountryMapItem
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="MAP_SAMPLE_DATA[code]!.path"
      :class="code === 'DE' ? 'scoped-fill' : undefined"
    />
  </OnyxCountryMap>
</template>

<style scoped>
.scoped-map {
  display: block;
  width: 1000px;
  height: 800px;
}

.scoped-fill {
  --onyx-country-map-item-fill: rgb(0, 128, 0);
}
</style>
