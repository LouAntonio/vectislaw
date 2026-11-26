import type { BreakdownItem } from "@/lib/data";
import { cn } from "@/lib/cn";

export function BreakdownList({
	items,
	tone = "white",
}: {
	items: BreakdownItem[];
	tone?: "white" | "paper";
}) {
	return (
		<ul className="mt-10 grid gap-4 sm:grid-cols-2">
			{items.map((item) => (
				<li
					key={item.label}
					className={cn(
						"rounded-2xl border border-ink/10 p-5 sm:p-6",
						tone === "paper" ? "bg-paper" : "bg-white",
					)}
				>
					<h3 className="font-display text-xl tracking-tight text-ink">
						{item.label}
					</h3>
					<span
						aria-hidden
						className="mt-4 block h-px w-8 bg-brass"
					/>
					<p className="mt-4 text-sm leading-relaxed text-ink/60">
						{item.text}
					</p>
				</li>
			))}
		</ul>
	);
}
