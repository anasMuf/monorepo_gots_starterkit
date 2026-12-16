import { FormField } from "@ui";
import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { longText } from "../../mocks/long-text";
import { expectNoOverflow } from "../../test/expect-no-overflow";

const meta = preview.meta({
	component: FormField,
	args: { id: "email", label: "Email address", type: "email" },
	decorators: [
		(Story) => (
			<div className="w-80">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const Password = meta.story({
	args: { id: "password", label: "Password", type: "password" },
	play: async ({ canvas, canvasElement, userEvent }) => {
		const input = canvas.getByLabelText("Password");
		await userEvent.click(canvas.getByRole("button", { name: /password/i }));
		await expect(input).toHaveAttribute("type", "text");
		await expectNoOverflow(canvasElement);
	},
});
export const LongLabel = meta.story({
	args: { label: longText.title },
	play: ({ canvasElement }) => expectNoOverflow(canvasElement),
});
