import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { agentPages } from "./agent-pages";
import { exampleCode } from "./example-code";
import { demoFolder, previewIndex, registryItems } from "./preview-index";
import { sampleCode } from "./sample-code";
import { textKeys } from "./text-keys";

const port = Number(process.env["PORT"] ?? 5173);

export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  build: { license: { fileName: "licenses.md" } },
  plugins: [
    exampleCode(demoFolder, registryItems),
    sampleCode(demoFolder),
    textKeys(import.meta.dirname),
    react(),
    previewIndex(),
    agentPages(),
  ],
  server: { port, strictPort: true, fs: { allow: [".."] } },
  preview: { port, strictPort: true },
});
