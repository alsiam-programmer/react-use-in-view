
import { defineConfig } from "tsup";

export default defineConfig({
    entry: ["src/index.js"],
    format: ["esm", "cjs"],
    outDir: "dist",
    clean: true,
    dts: false,
    splitting: false,
    external: ["react"],
    banner: {
        js: '"use client";',
    },
});
