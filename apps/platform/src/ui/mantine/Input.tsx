import { TextInput } from "@mantine/core";
import { forwardRef } from "react";
import type { InputProps } from "../types";

export const Input = forwardRef<HTMLInputElement, InputProps>(
	({ size = "sm", className, ...props }, ref) => {
		return <TextInput ref={ref} size={size} className={className} {...props} />;
	},
);

Input.displayName = "Input";
