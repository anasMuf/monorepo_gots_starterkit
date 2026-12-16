import { Group, Modal, Text } from "@mantine/core";
import type { ConfirmDialogProps } from "../types";
import { Button } from "./Button";

export function ConfirmDialog({
	open,
	title,
	description,
	children,
	confirmLabel = "Confirm",
	cancelLabel = "Cancel",
	variant = "primary",
	onConfirm,
	onCancel,
}: ConfirmDialogProps) {
	return (
		<Modal
			opened={open}
			onClose={onCancel}
			title={title}
			centered
			size="md"
			closeButtonProps={{ "aria-label": "Close" }}
			className="wrap-anywhere"
		>
			{description && (
				<Text size="sm" c="dimmed">
					{description}
				</Text>
			)}
			{children && <div className="mt-2 text-sm">{children}</div>}
			<Group justify="flex-end" mt="lg">
				<Button variant="secondary" onClick={onCancel}>
					{cancelLabel}
				</Button>
				<Button variant={variant} onClick={onConfirm}>
					{confirmLabel}
				</Button>
			</Group>
		</Modal>
	);
}
