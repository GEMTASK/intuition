import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, esmExternalRequirePlugin } from "vite";
import babel from "@rolldown/plugin-babel";
import svgr from "vite-plugin-svgr";
import dts from "vite-plugin-dts";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr(),
    babel({ presets: [reactCompilerPreset()] }),
    dts({
      tsconfigPath: "./tsconfig.app.json",
      exclude: ["src/main.tsx", "src/App.tsx"],
    }),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.tsx"),
      name: "intuition",
      fileName: "index",
      formats: ["es"],
    },
    rolldownOptions: {
      plugins: [
        esmExternalRequirePlugin({
          external: ["react", "react-dom", "lucide-react"],
        }),
      ],
    },
  },
  css: {
    modules: {
      generateScopedName: "intuition_[local]_[hash:base64:5]",
    },
  },
});
