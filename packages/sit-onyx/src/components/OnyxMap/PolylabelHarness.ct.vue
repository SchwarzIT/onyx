<script setup lang="ts">
import OnyxBadge from "../OnyxBadge/OnyxBadge.vue";
import OnyxMapCountry from "../OnyxMapCountry/OnyxMapCountry.vue";
import OnyxMap from "./OnyxMap.vue";
import { MAP_SAMPLE_DATA } from "./sampleData.js";
import type { OnyxMapProps } from "./types.js";

const props = defineProps<Pick<OnyxMapProps, "autoFit" | "viewBox" | "polyLabelOverlaySize">>();

const codes = ["DE", "FR", "IT"];
</script>

<template>
  <OnyxMap
    class="polylabel-harness"
    :auto-fit="props.autoFit"
    :view-box="props.viewBox"
    :poly-label-overlay-size="props.polyLabelOverlaySize"
  >
    <OnyxMapCountry
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="MAP_SAMPLE_DATA[code]!.path"
      :polylabel="MAP_SAMPLE_DATA[code]!.polylabel"
    >
      <template #polylabel="{ code: label }">
        <div class="polylabel-harness__label">
          <OnyxBadge color="neutral">{{ label }}</OnyxBadge>
        </div>
      </template>
    </OnyxMapCountry>
  </OnyxMap>
</template>

<style>
.polylabel-harness {
  width: 20rem;
  height: 16rem;
}

.polylabel-harness__label {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}
</style>
