import { callableEntryHooks } from "@prismatic-io/spectral/tsdown";
import { defineConfig } from "tsdown";

export default defineConfig([
	{
		entry: { index: "src/index.ts" },
		format: "cjs",
		outDir: "dist",
		platform: "node",
		clean: true,
		dts: false,
		minify: false,
		deps: {
			alwaysBundle: () => true,
			onlyBundle: false,
		},
		outExtensions: () => ({ js: ".js" }),
		outputOptions: {
			exports: "named",
			codeSplitting: false,
			comments: { legal: true, annotation: false, jsdoc: false },
		},
		copy: [{ from: "assets/**/*", to: "dist", flatten: false }],
	},
	{
		entry: { index: "npm-dist/.entry.ts" },
		format: "cjs",
		outDir: "npm-dist",
		platform: "node",
		target: "node22",
		clean: true,
		dts: { resolver: "tsc" },
		fixedExtension: true,
		loader: { ".md": "text" },
		copy: [{ from: "assets/**/*", to: "npm-dist", flatten: false }],
		hooks: callableEntryHooks(),
	},
]);
