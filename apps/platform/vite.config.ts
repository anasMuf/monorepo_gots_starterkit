import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackRouter } from "@tanstack/router-plugin/vite";

import viteReact from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const rootDir = fileURLToPath(new URL("../../", import.meta.url));
const fileEnv = loadEnv(process.env.NODE_ENV ?? "development", rootDir, "");
const uiLibrary = process.env.UI_LIBRARY ?? fileEnv.UI_LIBRARY ?? "mantine";

if (uiLibrary !== "mantine" && uiLibrary !== "heroui") {
	throw new Error(
		`UI_LIBRARY harus "mantine" atau "heroui", tapi nilainya "${uiLibrary}".`,
	);
}

const config = defineConfig({
	envDir: "../../",
	resolve: {
		tsconfigPaths: true,
		alias: {
			"@ui": fileURLToPath(new URL(`./src/ui/${uiLibrary}`, import.meta.url)),
		},
	},
	plugins: [
		devtools(),
		tailwindcss(),
		tanstackRouter({ target: "react", autoCodeSplitting: true }),
		viteReact(),
	],
});

export default config;
