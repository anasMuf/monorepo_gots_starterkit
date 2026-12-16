import { Notifications, notifications } from "@mantine/notifications";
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

const colorMap: Record<ToastVariant, string> = {
	success: "green",
	error: "red",
	warning: "yellow",
	info: "blue",
};

export function ToastProvider({ children }: { children: ReactNode }) {
	const addToast = useCallback((toast: ToastInput) => {
		return notifications.show({
			title: toast.title,
			message: toast.message,
			color: colorMap[toast.variant],
			autoClose: 5000,
			closeButtonProps: { "aria-label": "Close" },
		});
	}, []);

	const removeToast = useCallback((id: string) => {
		notifications.hide(id);
	}, []);

	useEffect(() => {
		return () => {
			notifications.clean();
		};
	}, []);

	return (
		<ToastContext.Provider value={{ addToast, removeToast }}>
			{children}
			<Notifications
				position="top-right"
				autoClose={5000}
				className="wrap-anywhere"
			/>
		</ToastContext.Provider>
	);
}
