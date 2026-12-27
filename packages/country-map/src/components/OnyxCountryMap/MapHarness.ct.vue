<script setup lang="ts">
import type { Density } from "sit-onyx";
import { computed, type StyleValue } from "vue";
import OnyxCountryMapItem from "../OnyxCountryMapItem/OnyxCountryMapItem.vue";
import OnyxCountryMap from "./OnyxCountryMap.vue";
import { MAP_SAMPLE_DATA } from "./sampleData.js";
import type { OnyxCountryMapPreserveAspectRatio } from "./types.js";

const props = defineProps<{
  codes?: string[];
  labels?: Record<string, string>;
  density?: Density;
  countryDensity?: Record<string, Density>;
  viewBox?: string;
  preserveAspectRatio?: OnyxCountryMapPreserveAspectRatio;
  keyVersion?: number;
  mapStyle?: StyleValue;
  countryClass?: Record<string, string>;
  countryStyle?: Record<string, string>;
  countryTestId?: Record<string, string>;
  withHover?: boolean;
  withFocus?: boolean;
  withSelection?: boolean;
  maxSelections?: number;
  modelValue?: string[];
  tooltipOffset?: { x: number; y: number };
  mapTooltip?: boolean;
  ownTooltipCodes?: string[];
  disabledCodes?: string[];
  autoFit?: boolean;
  autoFitAlign?: "left" | "center";
  autoFitMinimumBBSize?: number;
  autoFitIgnore?: string[];
  autoFitInclude?: string[];
  polyLabelOverlaySize?: { width: number; height: number };
  polylabelCodes?: string[];
}>();

const emit = defineEmits<{
  hoverCountry: [code: string];
  "update:modelValue": [value: string[]];
  countryClick: [value: { code: string; type: string }];
}>();

const visibleCodes = computed(() => props.codes ?? Object.keys(MAP_SAMPLE_DATA));
</script>

<template>
  <OnyxCountryMap
    :density="density"
    :view-box="viewBox"
    :preserve-aspect-ratio="preserveAspectRatio"
    :style="mapStyle"
    :with-hover="withHover"
    :with-focus="withFocus"
    :with-selection="withSelection"
    :max-selections="maxSelections"
    :model-value="modelValue"
    :tooltip-offset="tooltipOffset"
    :auto-fit="autoFit"
    :auto-fit-align="autoFitAlign"
    :auto-fit-minimum-b-b-size="autoFitMinimumBBSize"
    :auto-fit-ignore="autoFitIgnore"
    :auto-fit-include="autoFitInclude"
    :poly-label-overlay-size="polyLabelOverlaySize"
    :data-visible-count="visibleCodes.length"
    @hover-country="emit('hoverCountry', $event)"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template v-if="mapTooltip" #tooltip="{ code }">
      <div data-testid="map-tooltip">map {{ code }}</div>
    </template>
    <OnyxCountryMapItem
      v-for="code in visibleCodes"
      :key="`${code}-${keyVersion ?? 0}`"
      :code="code"
      :path="MAP_SAMPLE_DATA[code]!.path"
      :polylabel="MAP_SAMPLE_DATA[code]!.polylabel"
      :data-polylabel-x="MAP_SAMPLE_DATA[code]!.polylabel?.x"
      :data-polylabel-y="MAP_SAMPLE_DATA[code]!.polylabel?.y"
      :label="labels?.[code]"
      :density="countryDensity?.[code]"
      :disabled="disabledCodes?.includes(code)"
      :class="countryClass?.[code]"
      :style="countryStyle?.[code]"
      :data-testid="countryTestId?.[code]"
      @activate="emit('countryClick', { code, type: $event.type })"
    >
      <template v-if="ownTooltipCodes?.includes(code)" #tooltip="{ code: own }">
        <div data-testid="own-tooltip">own {{ own }}</div>
      </template>
      <template v-if="polylabelCodes?.includes(code)" #polylabel="{ code: label }">
        <div data-testid="polylabel" class="polylabel-content">
          {{ label }}<span data-testid="polylabel-box" class="polylabel-box" />
        </div>
      </template>
    </OnyxCountryMapItem>
  </OnyxCountryMap>
</template>

<style>
.polylabel-content {
  width: 100%;
  height: 100%;
}

.polylabel-box {
  display: block;
  width: 40px;
  height: 20px;
}
</style>
