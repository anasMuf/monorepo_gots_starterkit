import preview from "../../../../.storybook/preview";
import { longText } from "../../../mocks/long-text";
import { expectNoOverflow } from "../../../test/expect-no-overflow";
import { ProfileCard } from "./ProfileCard";

const user = {
	id: 1,
	full_name: "Ada Lovelace",
	username: "ada",
	email: "ada@example.com",
	phone: "081234567890",
	address: "Jl. Merdeka No. 1, Surabaya",
	role: "admin",
	deposit: 0,
};

const meta = preview.meta({
	component: ProfileCard,
	args: { user },
	decorators: [
		(Story) => (
			<div className="w-80">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const LongContent = meta.story({
	args: {
		user: {
			...user,
			username: "ada_augusta_king_countess_of_lovelace_1815",
			email:
				"ada.augusta.king.countess.of.lovelace@analytical-engine.example.com",
			address: longText.link,
		},
	},
	play: ({ canvasElement }) => expectNoOverflow(canvasElement),
});
