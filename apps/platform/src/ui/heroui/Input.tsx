import { Input as HeroInput } from "@heroui/react";
import { forwardRef } from "react";
import type { InputProps } from "../types";

export const Input = forwardRef<HTMLInputElement, InputProps>(
	({ size: _size, className, ...props }, ref) => {
		return <HeroInput ref={ref} fullWidth className={className} {...props} />;
	},
);

Input.displayName = "Input";
