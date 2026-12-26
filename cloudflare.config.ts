import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "nevrlabs-site",
		compatibilityDate: "2026-12-01",
		assets: {
			notFoundHandling: "single-page-application",
		},
		domains: [
			"nevrlabs.com",
			"www.nevrlabs.com",
		],
	},
});
