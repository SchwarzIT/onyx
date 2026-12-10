<script setup lang="ts">
import {} from "@comark/vue";
import type { ElementNode } from "comark";
import { textContent } from "comark/utils";
import { OnyxCodeTab, OnyxCodeTabs } from "sit-onyx";
import { computed } from "vue";

const props = defineProps<{
  /**
   * Code language
   *
   * @example
   *   js, ts, html, css, etc.
   */
  language?: string;
  /**
   * Filename.
   */
  filename?: string;
  /**
   * Highlighted code line numbers.
   */
  highlights?: number[];
  meta?: string;
  class?: string;
  // eslint-disable-next-line vue/prop-name-casing -- prop defined by comark
  __node?: ElementNode;
}>();

defineSlots<{
  /**
   * Renderer code snippet.
   */
  default(): unknown;
}>();

const value = "code";

const code = computed(() => (props.__node ? textContent(props.__node) : ""));
</script>

<template>
  <OnyxCodeTabs :model-value="value">
    <OnyxCodeTab :value :code :language="props.language" :label="props.filename">
      <pre :class="props.class"><slot></slot></pre>
    </OnyxCodeTab>
  </OnyxCodeTabs>
</template>

<style scoped>
.onyx-code-tabs {
  margin-block: var(--onyx-markdown-renderer-margin-block);
}

:global(.dark .onyx-code-tabs .shiki span) {
  color: var(--shiki-dark) !important;
}
</style>
