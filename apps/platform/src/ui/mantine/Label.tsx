import { InputLabel } from "@mantine/core";
import type { LabelProps } from "../types";

export function Label({ className = "", ...props }: LabelProps) {
	return (
		<InputLabel size="sm" className={`wrap-anywhere ${className}`} {...props} />
	);
}
