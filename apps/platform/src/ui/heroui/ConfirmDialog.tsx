import { Modal } from "@heroui/react";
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
		<Modal.Backdrop
			isOpen={open}
			onOpenChange={(isOpen) => {
				if (!isOpen) {
					onCancel();
				}
			}}
		>
			<Modal.Container placement="center">
				<Modal.Dialog className="wrap-anywhere sm:max-w-md">
					<Modal.CloseTrigger aria-label="Close" />
					<Modal.Header>
						<Modal.Heading>{title}</Modal.Heading>
					</Modal.Header>
					<Modal.Body>
						{description && <p className="text-sm text-muted">{description}</p>}
						{children && <div className="mt-2 text-sm">{children}</div>}
					</Modal.Body>
					<Modal.Footer>
						<Button variant="secondary" onClick={onCancel}>
							{cancelLabel}
						</Button>
						<Button variant={variant} onClick={onConfirm}>
							{confirmLabel}
						</Button>
					</Modal.Footer>
				</Modal.Dialog>
			</Modal.Container>
		</Modal.Backdrop>
	);
}
