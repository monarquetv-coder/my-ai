import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "my-ai",
		compatibilityDate: "2026-12-31",
		entrypoint: "./worker.js",
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: [
				"/api/*",
			],
		},
		env: {
			AI: bindings.ai({}),
			ASSETS: bindings.assets(),
		},
	},
});
