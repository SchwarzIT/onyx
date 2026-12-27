<script setup lang="ts">
import OnyxCountryMapItem from "../OnyxCountryMapItem/OnyxCountryMapItem.vue";
import OnyxCountryMap from "./OnyxCountryMap.vue";
import { MAP_SAMPLE_DATA } from "./sampleData.js";

const codes = ["DE", "FR", "IT"];
const names: Record<string, string> = { DE: "Germany", FR: "France", IT: "Italy" };
</script>

<template>
  <OnyxCountryMap class="tooltip-harness" with-hover auto-fit :tooltip-offset="{ x: 12, y: 12 }">
    <template #tooltip="{ code }">
      <div class="tooltip-harness__content">
        <strong>{{ names[code] }}</strong>
        <span>{{ code }}</span>
      </div>
    </template>
    <OnyxCountryMapItem
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="MAP_SAMPLE_DATA[code]!.path"
    />
  </OnyxCountryMap>
</template>

<style>
.tooltip-harness {
  width: 20rem;
  height: 16rem;
}

.tooltip-harness__content {
  display: flex;
  flex-direction: column;
  max-width: 19rem;
  padding: var(--onyx-density-2xs) var(--onyx-density-sm);
  border-radius: var(--onyx-radius-sm);
  background-color: var(--onyx-color-base-neutral-900);
  color: var(--onyx-color-text-icons-neutral-inverted);
  font-family: var(--onyx-font-family-paragraph);
  font-size: 0.875rem;
  line-height: 1.5rem;
}
</style>
