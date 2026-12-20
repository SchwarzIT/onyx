<script setup lang="ts">
import OnyxMapCountry from "../OnyxMapCountry/OnyxMapCountry.vue";
import OnyxMap from "./OnyxMap.vue";
import { MAP_SAMPLE_DATA } from "./sampleData.js";

const codes = ["DE", "FR", "IT"];
</script>

<template>
  <OnyxMap class="scoped-map" with-hover with-focus>
    <OnyxMapCountry
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="MAP_SAMPLE_DATA[code]!.path"
      :class="code === 'DE' ? 'scoped-fill' : undefined"
    />
  </OnyxMap>
</template>

<style scoped>
.scoped-map {
  display: block;
  width: 1000px;
  height: 800px;
}

.scoped-fill {
  --onyx-map-country-fill: rgb(0, 128, 0);
}
</style>
