// @ts-check
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
	site: "https://sd-termites.rozenkier.com",
	// Rendered on each request so the token gate (src/middleware.ts) runs on the server:
	// without the token, the content never reaches the browser.
	output: "server",
	adapter: node({ mode: "standalone" }),
	security: {
		// Behind Apache (deploy/apache.conf): requests for this host may be trusted for their forwarded protocol
		allowedDomains: [
			{ hostname: "sd-termites.rozenkier.com", protocol: "https" },
		],
	},
	env: {
		schema: {
			ACCESS_TOKEN: envField.string({ context: "server", access: "secret" }),
		},
	},
	devToolbar: { enabled: false },
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [icon()],
});
