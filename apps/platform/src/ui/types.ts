import type {
	ButtonHTMLAttributes,
	InputHTMLAttributes,
	LabelHTMLAttributes,
	ReactNode,
} from "react";

export type ControlSize = "sm" | "md" | "lg";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ControlSize;
}

export interface InputProps
	extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
	size?: ControlSize;
}

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export type AlertVariant = "success" | "error" | "warning" | "info";

export interface AlertProps {
	variant: AlertVariant;
	title?: string;
	children: ReactNode;
	onClose?: () => void;
}

export interface FormFieldProps extends InputProps {
	label: string;
}

export interface ConfirmDialogProps {
	open: boolean;
	title: string;
	description?: string;
	children?: ReactNode;
	confirmLabel?: string;
	cancelLabel?: string;
	variant?: "danger" | "primary";
	onConfirm: () => void;
	onCancel: () => void;
}

export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastInput {
	variant: ToastVariant;
	title?: string;
	message: string;
}

export interface ToastContextValue {
	addToast: (toast: ToastInput) => string;
	removeToast: (id: string) => void;
}

export interface UiProviderProps {
	children: ReactNode;
}
