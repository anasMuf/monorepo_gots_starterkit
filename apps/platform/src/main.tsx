import "@ui/styles.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { ToastProvider, UiProvider } from "@ui";
import ReactDOM from "react-dom/client";
import { AuthProvider, useAuth } from "./features/auth/AuthContext";
import { routeTree } from "./routeTree.gen";

const queryClient = new QueryClient();

const router = createRouter({
	routeTree,
	defaultPreload: "intent",
	scrollRestoration: true,
	context: {
		auth: undefined!,
	},
});

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}

const rootElement = document.getElementById("app");

if (!rootElement) {
	throw new Error('No root element found with id "app"');
}

function InnerApp() {
	const auth = useAuth();
	return <RouterProvider router={router} context={{ auth }} />;
}

if (!rootElement.innerHTML) {
	const root = ReactDOM.createRoot(rootElement);
	root.render(
		<QueryClientProvider client={queryClient}>
			<UiProvider>
				<ToastProvider>
					<AuthProvider>
						<InnerApp />
					</AuthProvider>
				</ToastProvider>
			</UiProvider>
		</QueryClientProvider>,
	);
}
