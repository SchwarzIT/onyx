/// <reference types="vitest/config" />
import { fileURLToPath, URL } from "node:url";
import { VITE_BASE_CONFIG } from "@sit-onyx/shared/vite.config.base";
import { extractComponentMeta } from "@sit-onyx/vite-plugin-component-meta";
import vue from "@vitejs/plugin-vue";
import { DiagnosticCategory } from "typescript";
import dts from "unplugin-dts/vite";
import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

// https://vitejs.dev/config
export default defineConfig({
  ...VITE_BASE_CONFIG,
  plugins: [
    dts({
      processor: "vue",
      tsconfigPath: "./tsconfig.app.json",
      compilerOptions: { composite: false },
      beforeWriteFile: (filePath) => {
        if (filePath.endsWith(".vue.d.ts")) {
          return { filePath: filePath.replace(".vue.d.ts", ".d.vue.ts") };
        }
      },
      afterDiagnostic: async (diagnostics) => {
        if (diagnostics.some((d) => d.category === DiagnosticCategory.Error)) {
          throw new Error("Build aborted due to TypeScript errors in the library!");
        }
      },
    }),
    vue(),
    extractComponentMeta({
      tsconfigPath: getFilePath("tsconfig.app.json"),
      include: /(\.vue|markdown\.ts|markdown-document\.ts)$/,
    }),
  ],
  build: {
    lib: {
      entry: getFilePath("./src/index.ts"),
      formats: ["es"],
      fileName: "index",
      cssFileName: "style",
    },
    rollupOptions: {
      // make sure to externalize dependencies that shouldn't be bundled into the library
      external: [
        ...Object.keys(packageJson.peerDependencies),
        ...Object.keys(packageJson.dependencies),
      ],
    },
  },
  test: {
    root: getFilePath("./"),
    environment: "jsdom",
    passWithNoTests: true,
    include: ["src/**/*.spec.(ts|tsx)"],
    typecheck: {
      enabled: true,
      checker: "vue-tsc",
      ignoreSourceErrors: true,
      tsconfig: "tsconfig.app.json",
    },
    env: {
      TZ: "UTC",
    },
  },
});

/**
 * Gets the given path while ensuring cross-platform and correct decoding
 */
function getFilePath(path: string) {
  return fileURLToPath(new URL(path, import.meta.url));
}
