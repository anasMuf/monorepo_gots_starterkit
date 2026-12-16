import { Input } from "@ui";
import preview from "../../../.storybook/preview";

const meta = preview.meta({
	component: Input,
	args: { "aria-label": "Email address", placeholder: "you@example.com" },
	decorators: [
		(Story) => (
			<div className="w-80">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const Disabled = meta.story({ args: { disabled: true } });
