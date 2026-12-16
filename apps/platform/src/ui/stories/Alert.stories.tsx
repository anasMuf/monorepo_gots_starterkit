import { Alert } from "@ui";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { longText } from "../../mocks/long-text";
import { expectNoOverflow } from "../../test/expect-no-overflow";

const meta = preview.meta({
	component: Alert,
	args: {
		variant: "success",
		title: "Saved",
		children: "Your changes have been saved.",
		onClose: fn(),
	},
	decorators: [
		(Story) => (
			<div className="w-80">
				<Story />
			</div>
		),
	],
});

export const Success = meta.story();
export const ErrorState = meta.story({
	args: { variant: "error", title: "Failed", children: "Try again." },
});
export const WarningState = meta.story({
	args: {
		variant: "warning",
		title: "Check your input",
		children: "Some fields are missing.",
	},
});
export const InfoState = meta.story({
	args: {
		variant: "info",
		title: "Heads up",
		children: "New features are available.",
	},
});
export const LongContent = meta.story({
	args: { title: longText.title, children: longText.link },
	play: ({ canvasElement }) => expectNoOverflow(canvasElement),
});
