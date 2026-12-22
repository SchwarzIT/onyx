<script lang="ts" setup>
import type { MapData } from "@sit-onyx/map-data";
import data from "@sit-onyx/map-data/default.json";
import { OnyxBadge, OnyxMap, OnyxMapCountry } from "sit-onyx";
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const countries = data as MapData;
const codes = ["DE", "FR", "IT", "ES", "PL"];

const { locale } = useI18n();
const countryNames = computed(() => new Intl.DisplayNames(locale.value, { type: "region" }));
</script>

<template>
  <OnyxMap class="map" with-hover with-focus auto-fit :tooltip-offset="{ x: 12, y: 12 }">
    <template #tooltip="{ code }">
      <div class="tooltip">{{ countryNames.of(code) }}</div>
    </template>

    <OnyxMapCountry
      v-for="code in codes"
      :key="code"
      :code="code"
      :path="countries[code]!.path"
      :polylabel="countries[code]!.polylabel"
    >
      <template #polylabel="{ code: label }">
        <div class="label">
          <OnyxBadge color="neutral">{{ label }}</OnyxBadge>
        </div>
      </template>
    </OnyxMapCountry>
  </OnyxMap>
</template>

<style scoped>
.map {
  height: 24rem;
}

.tooltip {
  padding: var(--onyx-density-3xs) var(--onyx-density-xs);
  border-radius: var(--onyx-radius-sm);
  background-color: var(--onyx-color-base-neutral-900);
  color: var(--onyx-color-text-icons-neutral-inverted);
  font-family: var(--onyx-font-family);
}

.label {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}
</style>
