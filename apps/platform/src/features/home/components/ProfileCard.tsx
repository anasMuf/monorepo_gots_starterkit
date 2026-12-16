import type { ReactNode } from "react";
import type { User } from "../../auth/AuthContext";

function Row({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="flex justify-between gap-4 py-3 text-sm">
			<dt className="shrink-0 text-gray-500">{label}</dt>
			<dd className="min-w-0 wrap-anywhere text-right font-medium text-gray-900">
				{children}
			</dd>
		</div>
	);
}

export function ProfileCard({ user }: { user: User }) {
	return (
		<div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-gray-900/5">
			<div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
				<h3 className="text-sm font-medium text-gray-900">Profile</h3>
			</div>
			<dl className="divide-y divide-gray-100 px-4">
				<Row label="Username">{user.username}</Row>
				<Row label="Email">{user.email}</Row>
				<Row label="Phone">{user.phone}</Row>
				<Row label="Role">
					<span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-700/10 ring-inset">
						{user.role}
					</span>
				</Row>
				<Row label="Address">{user.address}</Row>
			</dl>
		</div>
	);
}
