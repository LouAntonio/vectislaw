import type { Value } from "@/lib/data";
import { cn } from "@/lib/cn";
import { ValueCard } from "./ValueCard";

export function ValueList({ values }: { values: Value[] }) {
	return (
		<div className="grid gap-5 sm:grid-cols-4 lg:grid-cols-6">
			{values.map((value, index) => (
				<ValueCard
					key={value.title}
					value={value}
					className={cn(
						"sm:col-span-2",
						index === 3 && "lg:col-start-2",
						index === 4 && "sm:col-start-2 lg:col-start-4",
					)}
				/>
			))}
		</div>
	);
}
