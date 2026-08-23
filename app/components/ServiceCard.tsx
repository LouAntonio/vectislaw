import Link from "next/link";
import type { ServiceArea } from "@/lib/data";
import { serviceIcon } from "./icons";

export function ServiceCard({ area }: { area: ServiceArea }) {
	return (
		<article
			id={`area-${area.code}`}
			className="group relative flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_20px_50px_-24px_rgba(0,63,70,0.35)] sm:p-7"
		>
			<span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
				{serviceIcon(area.icon, { className: "h-5 w-5" })}
			</span>

			<h3 className="mt-6 font-display text-2xl tracking-tight text-ink">
				{area.title}
			</h3>
			<p className="mt-2 text-sm leading-relaxed text-ink/60">
				{area.description}
			</p>

			<ul className="mt-6 space-y-2.5 border-t border-ink/10 pt-5">
				{area.items.map((item) => (
					<li
						key={item}
						className="flex items-center gap-3 text-sm text-ink/80"
					>
						<span
							aria-hidden
							className="h-1.5 w-1.5 rounded-full bg-brass"
						/>
						{item}
					</li>
				))}
			</ul>

			<div className="mt-6 pt-1">
				<Link
					href={`/contacto?servico=${encodeURIComponent(area.title)}#formulario`}
					className="inline-flex items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-ink"
				>
					Pedir este serviço
					<span
						aria-hidden
						className="transition-transform duration-300 group-hover:translate-x-1"
					>
						→
					</span>
				</Link>
			</div>
		</article>
	);
}
