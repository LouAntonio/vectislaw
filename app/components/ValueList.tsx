import type { Value } from "@/lib/data";

export function ValueList({ values }: { values: Value[] }) {
	return (
		<ol className="divide-y divide-ink/10 border-y border-ink/10">
			{values.map((value, index) => (
				<li
					key={value.title}
					className="group grid gap-2 py-6 transition-colors sm:grid-cols-[4rem_1fr] sm:gap-6 sm:py-7"
				>
					<span className="font-mono text-sm font-bold tracking-[0.2em] text-brass">
						{String(index + 1).padStart(2, "0")}
					</span>
					<div>
						<h3 className="font-display text-xl tracking-tight text-ink">
							{value.title}
						</h3>
						<p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/60">
							{value.text}
						</p>
					</div>
				</li>
			))}
		</ol>
	);
}
