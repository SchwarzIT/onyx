<script lang="ts" setup>
import { OnyxCountryMap, OnyxCountryMapItem, type CountryMapData } from "@sit-onyx/country-map";
import data from "@sit-onyx/country-map/data/default.json";
import { ref } from "vue";

const countries = data as CountryMapData;
const codes = ["DE", "FR", "IT", "ES", "PT", "AT", "CH", "PL", "NL", "BE"];
const selection = ref<string[]>(["DE"]);
</script>

<template>
  <OnyxCountryMap
    v-model="selection"
    class="map"
    with-hover
    with-focus
    with-selection
    auto-fit
    :max-selections="3"
  >
    <OnyxCountryMapItem
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="countries[code]!.path"
      :disabled="code === 'CH'"
    />
  </OnyxCountryMap>

  <p>Selected: {{ selection.join(", ") || "none" }}</p>
</template>

<style scoped>
.map {
  height: 24rem;
}
</style>
