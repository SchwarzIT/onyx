<script lang="ts" setup>
import { OnyxCountryMap, OnyxCountryMapItem, type CountryMapData } from "@sit-onyx/country-map";
import data from "@sit-onyx/country-map/data/default.json";
import { OnyxBadge } from "sit-onyx";
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const countries = data as CountryMapData;
const codes = ["DE", "FR", "IT", "ES", "PL"];

const { locale } = useI18n();
const countryNames = computed(() => new Intl.DisplayNames(locale.value, { type: "region" }));
</script>

<template>
  <OnyxCountryMap class="map" with-hover with-focus auto-fit :tooltip-offset="{ x: 12, y: 12 }">
    <template #tooltip="{ code }">
      <div class="tooltip">{{ countryNames.of(code) }}</div>
    </template>

    <OnyxCountryMapItem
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
    </OnyxCountryMapItem>
  </OnyxCountryMap>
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
