import "./shiki.css";
import shiki from "@comark/plugin-shiki";
import javascript from "@shikijs/langs/javascript";
import json from "@shikijs/langs/json";
import mdc from "@shikijs/langs/mdc";
import sh from "@shikijs/langs/sh";
import tsx from "@shikijs/langs/tsx";
import typescript from "@shikijs/langs/typescript";
import vue from "@shikijs/langs/vue";
import yaml from "@shikijs/langs/yaml";
import dark from "@shikijs/themes/github-dark";
import light from "@shikijs/themes/github-light";

export const shikiPlugin = shiki({
  registerDefaultLanguages: false,
  registerDefaultThemes: false,
  languages: [javascript, typescript, vue, tsx, sh, json, yaml, mdc],
  themes: {
    light,
    dark,
  },
});
