import { Button as MantineButton } from "@mantine/core";
import { forwardRef } from "react";
import type { ButtonProps, ButtonVariant } from "../types";

const variantMap: Record<ButtonVariant, "filled" | "default" | "subtle"> = {
	primary: "filled",
	secondary: "default",
	danger: "filled",
	ghost: "subtle",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	({ variant = "primary", size = "md", className, ...props }, ref) => {
		return (
			<MantineButton
				ref={ref}
				variant={variantMap[variant]}
				color={variant === "danger" ? "red" : undefined}
				size={size}
				className={className}
				// Styles API resmi Mantine: biarkan label panjang wrap tanpa
				// mengubah tinggi default tombol.
				styles={{
					root: {
						height: "auto",
						minHeight: "var(--button-height)",
						paddingBlock: 6,
					},
					inner: { height: "auto" },
					label: {
						whiteSpace: "normal",
						overflowWrap: "anywhere",
						height: "auto",
					},
				}}
				{...props}
			/>
		);
	},
);

Button.displayName = "Button";
