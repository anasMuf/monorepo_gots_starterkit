import { Alert as MantineAlert } from "@mantine/core";
import type { AlertProps, AlertVariant } from "../types";

const colorMap: Record<AlertVariant, string> = {
	success: "green",
	error: "red",
	warning: "yellow",
	info: "blue",
};

export function Alert({ variant, title, children, onClose }: AlertProps) {
	return (
		<MantineAlert
			className="wrap-anywhere"
			color={colorMap[variant]}
			variant="light"
			title={title}
			withCloseButton={Boolean(onClose)}
			onClose={onClose}
			closeButtonLabel="Dismiss"
		>
			{children}
		</MantineAlert>
	);
}
