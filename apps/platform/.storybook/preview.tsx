import "@ui/styles.css";
import a11y from "@storybook/addon-a11y";
import { definePreview } from "@storybook/tanstack-react";
import { UiProvider } from "@ui";

export default definePreview({
	addons: [a11y()],
	// Pelanggaran aksesibilitas menggagalkan story test.
	parameters: { a11y: { test: "error" } },
	decorators: [
		(Story) => (
			<UiProvider>
				<Story />
			</UiProvider>
		),
	],
});
