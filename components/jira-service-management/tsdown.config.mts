import { fileURLToPath } from "node:url";
import { defineConfig } from "tsdown";
import { callableEntryHooks } from "@prismatic-io/spectral/tsdown";

const sharedPackages = ["atlassian-utils"];

const componentEntry = fileURLToPath(
  new URL("./src/index.ts", import.meta.url),
);

export default defineConfig([
  {
    entry: { index: "src/index.ts" },
    format: "cjs",
    outDir: "dist",
    platform: "node",
    clean: true,
    dts: false,
    minify: true,
    deps: {
      alwaysBundle: () => true,
      onlyBundle: false,
    },
    plugins: [
      {
        name: "single-spectral",
        resolveId: {
          filter: { id: /^@prismatic-io\/spectral(\/|$)/ },
          handler(source) {
            return this.resolve(source, componentEntry, { skipSelf: true });
          },
        },
      },
    ],
    outExtensions: () => ({ js: ".js" }),
    outputOptions: { exports: "named", codeSplitting: false },
    copy: [{ from: "assets/**/*", to: "dist", flatten: false }],
  },
  {
    entry: { index: "npm-dist/.entry.ts" },
    format: "cjs",
    outDir: "npm-dist",
    platform: "node",
    target: "node22",
    clean: true,
    dts: {
      resolver: "tsc",
      resolve: sharedPackages,
      compilerOptions: {
        paths: {
          "@prismatic-io/spectral": ["./node_modules/@prismatic-io/spectral"],
          "@prismatic-io/spectral/*": [
            "./node_modules/@prismatic-io/spectral/*",
          ],
        },
      },
    },
    deps: { alwaysBundle: sharedPackages },
    fixedExtension: true,
    loader: { ".md": "text" },
    copy: [{ from: "assets/**/*", to: "npm-dist", flatten: false }],
    hooks: callableEntryHooks(),
  },
]);
