import type { Value } from "@/lib/data";
import { ValueCard } from "./ValueCard";

export function ValueList({ values }: { values: Value[] }) {
	return (
		<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{values.map((value) => (
				<ValueCard key={value.title} value={value} />
			))}
		</div>
	);
}
