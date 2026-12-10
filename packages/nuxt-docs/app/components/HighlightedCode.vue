<script lang="ts" setup>
import { OnyxMarkdownDocument, parseMarkdown } from "@sit-onyx/comark";

const props = defineProps<{
  code: string;
  language: string;
}>();

const snippet = computed(() => {
  return `
\`\`\`${props.language}
${props.code}
\`\`\`
`;
});

const { data: value } = await useAsyncData(snippet, () => parseMarkdown(snippet.value));
</script>

<!-- eslint-disable-next-line vue/no-root-v-if -->
<template>
  <!--
    We need to override the components here to force using the regular pre and code components.
    This way, the renderer does not use the globally defined ProsePre and ProseCode components which have their own styling, features etc.
     -->
  <OnyxMarkdownDocument v-if="value" :value :components="{ pre: 'pre', code: 'code' }" />
</template>

<style scoped>
.onyx-markdown-document {
  /* Overwrite font-family, because otherwise it will be reset to the non-mono font-family */
  font-family: inherit;
}
</style>
