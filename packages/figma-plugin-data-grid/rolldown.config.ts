import { defineConfig } from "rolldown";

// Figma expects the plugin code to be a single script file (no ES modules)
// so we bundle all plugin source files into one file.
export default defineConfig({
  input: "plugin/index.ts",
  platform: "neutral",
  tsconfig: "tsconfig.figma.json",
  output: {
    file: "dist/plugin/index.js",
    format: "iife",
    cleanDir: true,
  },
  transform: {
    // the Figma plugin sandbox does not support all modern syntax (e.g. "??=")
    target: "es2017",
  },
});
