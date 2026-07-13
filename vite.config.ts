import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// Set only by the cached-preview build, so HTML-to-Design can map bundle frames
// back to source. The publish/deploy build never sets it → published sites don't
// embed source.
const emitSourcemaps = process.env.EMIT_SOURCEMAPS === "true";

// Vite config — https://vitejs.dev/config/
export default defineConfig({
	base: "/",
	build: {
		sourcemap: emitSourcemaps ? "inline" : false,
		minify: !emitSourcemaps,
	},
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
	server: {
		host: "0.0.0.0",
		port: parseInt(process.env.PORT || "8443"),
		strictPort: true,
	},
	preview: {
		host: "0.0.0.0",
		port: parseInt(process.env.PORT || "8443"),
	},
});
