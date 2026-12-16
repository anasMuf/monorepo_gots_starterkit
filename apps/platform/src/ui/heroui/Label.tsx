import { Label as HeroLabel } from "@heroui/react";
import type { LabelProps } from "../types";

export function Label({ className = "", ...props }: LabelProps) {
	return <HeroLabel className={`wrap-anywhere ${className}`} {...props} />;
}
