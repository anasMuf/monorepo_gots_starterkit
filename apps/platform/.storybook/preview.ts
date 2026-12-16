import a11y from "@storybook/addon-a11y";
import { definePreview } from "@storybook/tanstack-react";
import "../src/styles.css";

export default definePreview({
	addons: [a11y()],
	// Pelanggaran aksesibilitas menggagalkan story test.
	parameters: { a11y: { test: "error" } },
});
