<script lang="ts" setup>
import type { MapData } from "@sit-onyx/map-data";
import data from "@sit-onyx/map-data/single.json";
import { OnyxMap, OnyxMapCountry } from "sit-onyx";

const germany = (data as MapData).DE!;
</script>

<template>
  <OnyxMap class="map" :view-box="germany.viewBox">
    <OnyxMapCountry code="DE" :path="germany.path" />
  </OnyxMap>
</template>

<style scoped>
.map {
  height: 16rem;
}
</style>
