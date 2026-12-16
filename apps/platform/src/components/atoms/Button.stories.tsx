import preview from "../../../.storybook/preview";
import { longText } from "../../mocks/long-text";
import { expectNoOverflow } from "../../test/expect-no-overflow";
import { Button } from "./Button";

const meta = preview.meta({
	component: Button,
	args: { children: "Sign in" },
	decorators: [
		(Story) => (
			<div className="w-80">
				<Story />
			</div>
		),
	],
});

export const Primary = meta.story();
export const Secondary = meta.story({ args: { variant: "secondary" } });
export const Danger = meta.story({ args: { variant: "danger" } });
export const Disabled = meta.story({ args: { disabled: true } });
export const LongLabel = meta.story({
	args: { children: longText.buttonLabel },
	play: ({ canvasElement }) => expectNoOverflow(canvasElement),
});
