import "./styles/index.scss";

export { default as ProseA } from "./components/prose/ProseA.vue";
export { default as ProseBr } from "./components/prose/ProseBr.vue";
export { default as ProseCode } from "./components/prose/ProseCode.vue";
export { default as ProseDetails } from "./components/prose/ProseDetails.vue";
export { default as ProseH1 } from "./components/prose/ProseH1.vue";
export { default as ProseH2 } from "./components/prose/ProseH2.vue";
export { default as ProseH3 } from "./components/prose/ProseH3.vue";
export { default as ProseH4 } from "./components/prose/ProseH4.vue";
export { default as ProseH5 } from "./components/prose/ProseH5.vue";
export { default as ProseH6 } from "./components/prose/ProseH6.vue";
export { default as ProseHr } from "./components/prose/ProseHr.vue";
export { default as ProseImg } from "./components/prose/ProseImg.vue";
export { default as ProseOl } from "./components/prose/ProseOl.vue";
export { default as ProseP } from "./components/prose/ProseP.vue";
export { default as ProsePre } from "./components/prose/ProsePre.vue";
export { default as ProseSummary } from "./components/prose/ProseSummary.vue";
export { default as ProseTable } from "./components/prose/ProseTable.vue";
export { default as ProseTbody } from "./components/prose/ProseTbody.vue";
export { default as ProseThead } from "./components/prose/ProseThead.vue";
export { default as ProseUl } from "./components/prose/ProseUl.vue";

export { OnyxMarkdown } from "./components/markdown.js";
export { OnyxMarkdownDocument } from "./components/markdown-document.js";

export {
  createMarkdownParser,
  createSerializedMarkdownParser,
  parseMarkdown,
} from "./components/comark.js";

export { shikiPlugin } from "./components/shiki.js";
