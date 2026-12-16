import preview from "../../../.storybook/preview";
import { Input } from "./Input";

const meta = preview.meta({
	component: Input,
	args: { "aria-label": "Email address", placeholder: "you@example.com" },
});

export const Default = meta.story();
export const Disabled = meta.story({ args: { disabled: true } });
