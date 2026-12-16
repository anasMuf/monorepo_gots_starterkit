import { expect } from "storybook/test";

const parsePx = (value: string) => {
	const parsed = Number.parseFloat(value);
	return Number.isFinite(parsed) ? parsed : 0;
};

// Margin negatif / posisi kanan negatif sengaja keluar dari kotak induk,
// jadi diberi toleransi sebesar itu.
const intentionalOverhang = (root: Element) =>
	Math.max(
		0,
		...[...root.querySelectorAll("*")].map((el) => {
			const style = getComputedStyle(el);
			return Math.max(-parsePx(style.marginRight), -parsePx(style.right), 0);
		}),
	);

/** Gagal jika ada elemen yang isinya melebar melewati kotaknya. */
export async function expectNoOverflow(root: HTMLElement) {
	// Tunggu animasi masuk selesai; transform ikut memengaruhi scrollWidth.
	await Promise.all(
		document
			.getAnimations()
			.filter((a) => a.effect?.getTiming().iterations !== Infinity)
			.map((a) => a.finished.catch(() => undefined)),
	);

	const overflowing = [root, ...root.querySelectorAll<HTMLElement>("*")]
		.filter((el) => !el.closest(".sr-only") && el.clientWidth > 0)
		.filter(
			(el) => el.scrollWidth > el.clientWidth + 1 + intentionalOverhang(el),
		)
		.map((el) => `<${el.tagName.toLowerCase()} class="${el.className}">`);

	await expect(overflowing).toEqual([]);
}
