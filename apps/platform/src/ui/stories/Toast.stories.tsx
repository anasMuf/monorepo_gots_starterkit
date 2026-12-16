import { Button, ToastProvider, useToast } from "@ui";
import { screen } from "storybook/test";
import preview from "../../../.storybook/preview";
import { longText } from "../../mocks/long-text";
import { expectNoOverflow } from "../../test/expect-no-overflow";

function Demo({ title, message }: { title: string; message: string }) {
	const { addToast } = useToast();

	return (
		<Button onClick={() => addToast({ variant: "success", title, message })}>
			Show toast
		</Button>
	);
}

const meta = preview.meta({
	component: Demo,
	args: { title: "Welcome back!", message: "You have signed in." },
	decorators: [
		(Story) => (
			<ToastProvider>
				<div className="flex min-h-96 items-center justify-center">
					<Story />
				</div>
			</ToastProvider>
		),
	],
});

export const Default = meta.story({
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
		await screen.findByText("You have signed in.");
	},
});
export const LongContent = meta.story({
	args: { title: longText.title, message: longText.link },
	play: async ({ canvas, canvasElement, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
		await screen.findByText(longText.link);
		await expectNoOverflow(canvasElement.ownerDocument.body);
	},
});
