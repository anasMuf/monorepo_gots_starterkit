import { expect } from "storybook/test";

// Margin negatif sengaja keluar dari kotak induk, jadi diberi toleransi sebesar itu.
const negativeMargin = (root: Element) =>
	Math.max(
		0,
		...[...root.querySelectorAll("*")].map(
			(el) => -Number.parseFloat(getComputedStyle(el).marginRight),
		),
	);

/** Gagal jika ada elemen yang isinya melebar melewati kotaknya. */
export async function expectNoOverflow(root: HTMLElement) {
	// Tunggu animasi masuk selesai; transform ikut memengaruhi scrollWidth.
	await Promise.all(
		document
			.getAnimations()
			.filter((a) => a.effect?.getTiming().iterations !== Infinity)
			.map((a) => a.finished),
	);

	const overflowing = [root, ...root.querySelectorAll<HTMLElement>("*")]
		.filter((el) => !el.closest(".sr-only") && el.clientWidth > 0)
		.filter((el) => el.scrollWidth > el.clientWidth + 1 + negativeMargin(el))
		.map((el) => `<${el.tagName.toLowerCase()} class="${el.className}">`);

	await expect(overflowing).toEqual([]);
}
