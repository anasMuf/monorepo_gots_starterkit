import preview from "../../../.storybook/preview";
import { longText } from "../../mocks/long-text";
import { expectNoOverflow } from "../../test/expect-no-overflow";
import { Label } from "./Label";

const meta = preview.meta({
	component: Label,
	args: { children: "Email address" },
	decorators: [
		(Story) => (
			<div className="w-80">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const LongLabel = meta.story({
	args: { children: longText.title },
	play: ({ canvasElement }) => expectNoOverflow(canvasElement),
});
