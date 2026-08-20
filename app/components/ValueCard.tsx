import type { Value } from "@/lib/data";
import { valueIcon } from "./icons";

export function ValueCard({ value }: { value: Value }) {
	return (
		<article className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_20px_50px_-24px_rgba(0,63,70,0.35)] sm:p-7">
			<div className="flex items-center gap-4">
				<span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
					{valueIcon(value.icon, { className: "h-5 w-5" })}
				</span>
				<span aria-hidden className="h-px w-6 bg-brass" />
			</div>
			<h3 className="mt-6 font-display text-xl tracking-tight text-ink">
				{value.title}
			</h3>
			<p className="mt-2 text-sm leading-relaxed text-ink/60">
				{value.text}
			</p>
		</article>
	);
}
