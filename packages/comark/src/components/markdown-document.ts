import { defineMarkdownDocumentComponent } from "@comark/vue";
import { components } from "./comark.js";

/**
 * {@link https://comark.dev/rendering/vue#markdown}
 * {@inheritDoc @comark/vue#MarkdownDocument}
 */
export const OnyxMarkdownDocument = defineMarkdownDocumentComponent({
  name: "OnyxMarkdownDocument",
  components,
  class: "onyx-component onyx-markdown-document",
});
