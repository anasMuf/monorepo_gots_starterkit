import { type ButtonRootProps, Button as HeroButton } from "@heroui/react";
import { forwardRef, type MouseEvent } from "react";
import type { ButtonProps, ControlSize } from "../types";

const variantMap = {
	primary: "primary",
	secondary: "secondary",
	danger: "danger",
	ghost: "ghost",
} as const;

// Tinggi default HeroUI (sm/md/lg) dipertahankan lewat min-height, sambil
// membiarkan teks panjang wrap menggunakan className (dokumentasi styling).
const sizeHeightClass: Record<ControlSize, string> = {
	sm: "min-h-9 md:min-h-8",
	md: "min-h-10 md:min-h-9",
	lg: "min-h-11 md:min-h-10",
};

type HeroPressEvent = Parameters<NonNullable<ButtonRootProps["onPress"]>>[0];

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			variant = "primary",
			size = "md",
			disabled,
			onClick,
			value,
			className = "",
			...props
		},
		ref,
	) => {
		const heroProps = {
			...props,
			className: `h-auto py-1 whitespace-normal wrap-anywhere ${sizeHeightClass[size]} ${className}`,
			variant: variantMap[variant],
			size,
			isDisabled: disabled,
			value: value != null ? String(value) : undefined,
			onPress: onClick
				? (event: HeroPressEvent) =>
						onClick(event as unknown as MouseEvent<HTMLButtonElement>)
				: undefined,
		} as unknown as ButtonRootProps;

		return <HeroButton ref={ref} {...heroProps} />;
	},
);

Button.displayName = "Button";
