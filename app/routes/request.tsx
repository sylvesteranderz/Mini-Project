import { useParams } from "react-router";

import { Card } from "~/components/common/Card";

export default function RequestRoute() {
	const { workerId } = useParams();

	return (
		<Card>
			<h1 className="text-3xl font-semibold text-white">New booking request</h1>
			<p className="mt-2 text-sm text-slate-300">
				Booking flow for worker {workerId} will be completed in the next phase.
			</p>
		</Card>
	);
}
