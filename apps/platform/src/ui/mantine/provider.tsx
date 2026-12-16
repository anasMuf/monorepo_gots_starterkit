import { createTheme, DEFAULT_THEME, MantineProvider } from "@mantine/core";
import "@mantine/core/styles.layer.css";
import "@mantine/notifications/styles.layer.css";
import type { UiProviderProps } from "../types";

const baseColors = DEFAULT_THEME.colors;

function overrideShade(
	palette: typeof baseColors.blue,
	index: number,
	value: string,
) {
	return palette.map((shade, shadeIndex) =>
		shadeIndex === index ? value : shade,
	) as unknown as typeof palette;
}

// Palet default Mantine dipakai apa adanya; hanya shade yang dipakai teks
// (shade 9 pada varian light) dan --mantine-color-dimmed (gray-6) yang
// dipergelap agar memenuhi kontras WCAG AA.
const theme = createTheme({
	primaryColor: "blue",
	primaryShade: 8,
	defaultRadius: "md",
	colors: {
		...baseColors,
		green: overrideShade(baseColors.green, 9, "#14532d"),
		red: overrideShade(baseColors.red, 9, "#7f1d1d"),
		yellow: overrideShade(baseColors.yellow, 9, "#713f12"),
		gray: overrideShade(baseColors.gray, 6, "#5c6470"),
	},
});

export function UiProvider({ children }: UiProviderProps) {
	return <MantineProvider theme={theme}>{children}</MantineProvider>;
}
