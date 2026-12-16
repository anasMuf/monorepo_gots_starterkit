import { ConfirmDialog } from "@ui";
import { expect, fn, screen } from "storybook/test";
import preview from "../../../.storybook/preview";
import { longText } from "../../mocks/long-text";
import { expectNoOverflow } from "../../test/expect-no-overflow";

const meta = preview.meta({
	component: ConfirmDialog,
	parameters: { layout: "fullscreen" },
	args: {
		open: true,
		title: "Sign out",
		description: "Are you sure you want to sign out?",
		onConfirm: fn(),
		onCancel: fn(),
	},
});

export const Default = meta.story({
	play: async ({ args, userEvent }) => {
		await userEvent.keyboard("{Escape}");
		await expect(args.onCancel).toHaveBeenCalled();
	},
});
export const Danger = meta.story({ args: { variant: "danger" } });
export const LongContent = meta.story({
	args: {
		title: longText.title,
		description: longText.link,
		confirmLabel: longText.buttonLabel,
	},
	play: async () => {
		const dialog = await screen.findByRole("dialog");
		await expectNoOverflow(dialog);
	},
});
