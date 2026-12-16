import { PasswordInput, TextInput } from "@mantine/core";
import { forwardRef } from "react";
import type { ControlSize, FormFieldProps } from "../types";

const sizeMap: Record<ControlSize, "sm" | "md" | "lg"> = {
	sm: "sm",
	md: "md",
	lg: "lg",
};

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
	({ label, id, type, size = "sm", className = "", ...props }, ref) => {
		if (type === "password") {
			return (
				<PasswordInput
					ref={ref}
					id={id}
					label={label}
					size={sizeMap[size]}
					className={`wrap-anywhere ${className}`}
					visibilityToggleFocusable
					{...props}
				/>
			);
		}

		return (
			<TextInput
				ref={ref}
				id={id}
				type={type}
				label={label}
				size={sizeMap[size]}
				className={`wrap-anywhere ${className}`}
				{...props}
			/>
		);
	},
);

FormField.displayName = "FormField";
