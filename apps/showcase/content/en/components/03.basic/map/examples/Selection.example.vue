<script lang="ts" setup>
import type { MapData } from "@sit-onyx/map-data";
import data from "@sit-onyx/map-data/default.json";
import { OnyxMap, OnyxMapCountry } from "sit-onyx";
import { ref } from "vue";

const countries = data as MapData;
const codes = ["DE", "FR", "IT", "ES", "PT", "AT", "CH", "PL", "NL", "BE"];
const selection = ref<string[]>(["DE"]);
</script>

<template>
  <OnyxMap
    v-model="selection"
    class="map"
    with-hover
    with-focus
    with-selection
    auto-fit
    :max-selections="3"
  >
    <OnyxMapCountry
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="countries[code]!.path"
      :disabled="code === 'CH'"
    />
  </OnyxMap>

  <p>Selected: {{ selection.join(", ") || "none" }}</p>
</template>

<style scoped>
.map {
  height: 24rem;
}
</style>
