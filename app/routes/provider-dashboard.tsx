import { Card } from "~/components/common/Card";

export default function ProviderDashboardRoute() {
	return (
		<Card>
			<h1 className="text-3xl font-semibold text-white">Worker dashboard</h1>
			<p className="mt-2 text-sm text-slate-300">
				Incoming requests and workflow management will land after the booking flow is complete.
			</p>
		</Card>
	);
}
