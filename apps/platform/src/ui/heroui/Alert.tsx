import { CloseButton, Alert as HeroAlert } from "@heroui/react";
import type { AlertProps, AlertVariant } from "../types";

const statusMap: Record<
	AlertVariant,
	"success" | "danger" | "warning" | "accent"
> = {
	success: "success",
	error: "danger",
	warning: "warning",
	info: "accent",
};

export function Alert({ variant, title, children, onClose }: AlertProps) {
	return (
		<HeroAlert status={statusMap[variant]} className="wrap-anywhere">
			<HeroAlert.Indicator />
			<HeroAlert.Content>
				{title && <HeroAlert.Title>{title}</HeroAlert.Title>}
				<HeroAlert.Description>{children}</HeroAlert.Description>
			</HeroAlert.Content>
			{onClose && <CloseButton aria-label="Dismiss" onPress={onClose} />}
		</HeroAlert>
	);
}
