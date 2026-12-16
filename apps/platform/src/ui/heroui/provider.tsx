import type { UiProviderProps } from "../types";

// HeroUI v3 tidak membutuhkan provider (lihat dokumentasi quick-start).
export function UiProvider({ children }: UiProviderProps) {
	return <>{children}</>;
}
