import { Toast, toast } from "@heroui/react";
import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
} from "react";
import type { ToastContextValue, ToastInput, ToastVariant } from "../types";

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
	const context = useContext(ToastContext);
	if (!context) {
		throw new Error("useToast must be used within a ToastProvider");
	}
	return context;
}

const variantMap: Record<
	ToastVariant,
	"success" | "danger" | "warning" | "accent"
> = {
	success: "success",
	error: "danger",
	warning: "warning",
	info: "accent",
};

export function ToastProvider({ children }: { children: ReactNode }) {
	const addToast = useCallback((input: ToastInput) => {
		return toast(input.title ?? input.message, {
			description: input.title ? input.message : undefined,
			variant: variantMap[input.variant],
			timeout: 5000,
		});
	}, []);

	const removeToast = useCallback((id: string) => {
		toast.close(id);
	}, []);

	useEffect(() => {
		return () => {
			toast.clear();
		};
	}, []);

	return (
		<ToastContext.Provider value={{ addToast, removeToast }}>
			{children}
			<Toast.Provider placement="top end" className="wrap-anywhere" />
		</ToastContext.Provider>
	);
}
