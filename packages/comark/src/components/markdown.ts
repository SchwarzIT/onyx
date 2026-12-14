import { defineMarkdownComponent } from "@comark/vue";
import { components } from "./comark.js";
import { shikiPlugin } from "./shiki.js";

/**
 * {@link https://comark.dev/rendering/vue#markdown}
 * {@inheritDoc @comark/vue#Markdown}
 */
export const OnyxMarkdown = defineMarkdownComponent({
  name: "OnyxMarkdown",
  components,
  plugins: [shikiPlugin],
  class: "onyx-component onyx-markdown",
});
