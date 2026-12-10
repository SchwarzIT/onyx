<script lang="ts" setup>
import { computed } from "vue";
import { useDensity } from "../../composables/density.js";
import ButtonOrLinkLayout from "../OnyxButton/ButtonOrLinkLayout.vue";
import type { OnyxCardProps } from "./types.js";

const props = withDefaults(defineProps<OnyxCardProps>(), {
  clickable: false,
});

defineSlots<{
  /**
   * Card content.
   */
  default(): unknown;
}>();

const { densityClass } = useDensity(props);

const classes = computed(() => [
  "onyx-component",
  "onyx-card",
  densityClass.value,
  "onyx-truncation-multiline",
  "onyx-text",
]);
</script>

<template>
  <!-- eslint-disable sitOnyx/require-root-class -- added via "classes" -->
  <ButtonOrLinkLayout v-if="props.link || props.clickable" :class="classes" :link="props.link">
    <slot></slot>
  </ButtonOrLinkLayout>

  <div v-else :class="classes">
    <slot></slot>
  </div>
</template>

<style lang="scss">
@use "../../styles/mixins/layers.scss";

.onyx-card {
  @include layers.component() {
    --onyx-card-padding: var(--onyx-density-md);
    --onyx-card-gap: var(--onyx-density-xs);

    display: flex;
    flex-direction: column;
    padding: var(--onyx-card-padding);
    gap: var(--onyx-card-gap);
    border-radius: var(--onyx-radius-component-container);
    border: var(--onyx-1px-in-rem) solid var(--onyx-color-component-border-neutral);
    background-color: var(--onyx-color-base-background-blank);
    font-family: var(--onyx-font-family-paragraph);
    color: var(--onyx-color-text-icons-neutral-intense);
    max-width: 100%;

    &:is(button, a) {
      cursor: pointer;
      text-align: initial;

      &:focus-visible {
        border-color: var(--onyx-color-component-focus-primary);
        outline: var(--onyx-outline-width) solid var(--onyx-color-component-focus-primary);
      }
    }
  }
}
</style>
