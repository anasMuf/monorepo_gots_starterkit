import { Button as HeroButton, InputGroup } from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import { forwardRef, useState } from "react";
import type { FormFieldProps } from "../types";
import { Input } from "./Input";
import { Label } from "./Label";

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
	({ label, id, type, size: _size, className = "", ...props }, ref) => {
		const isPassword = type === "password";
		const [visible, setVisible] = useState(false);

		return (
			<div>
				<Label htmlFor={id}>{label}</Label>
				{isPassword ? (
					<InputGroup fullWidth className={`mt-2 ${className}`}>
						<InputGroup.Input
							ref={ref}
							id={id}
							type={visible ? "text" : "password"}
							{...props}
						/>
						<InputGroup.Suffix className="pr-1">
							<HeroButton
								isIconOnly
								size="sm"
								variant="ghost"
								aria-label={visible ? "Hide password" : "Show password"}
								onPress={() => setVisible((value) => !value)}
							>
								{visible ? (
									<EyeOff className="size-4" aria-hidden="true" />
								) : (
									<Eye className="size-4" aria-hidden="true" />
								)}
							</HeroButton>
						</InputGroup.Suffix>
					</InputGroup>
				) : (
					<Input
						ref={ref}
						id={id}
						type={type}
						className={`mt-2 ${className}`}
						{...props}
					/>
				)}
			</div>
		);
	},
);

FormField.displayName = "FormField";
