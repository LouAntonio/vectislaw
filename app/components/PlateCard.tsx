import type { Plate } from "@/lib/data";
import { cn } from "@/lib/cn";

function Cover({ pattern, code }: { pattern: number; code: string }) {
	const common = {
		className: "absolute inset-0 h-full w-full",
		viewBox: "0 0 400 300",
		preserveAspectRatio: "none",
		"aria-hidden": true,
	} as const;

	const shapes = (() => {
		switch (pattern % 6) {
			case 0:
				return (
					<>
						{Array.from({ length: 6 }, (_, i) => (
							<circle
								key={i}
								cx="200"
								cy="150"
								r={30 + i * 26}
								fill="none"
								stroke="rgba(217,240,234,0.25)"
								strokeWidth="2"
							/>
						))}
						<circle
							cx="200"
							cy="150"
							r="8"
							fill="rgba(201,162,39,0.9)"
						/>
					</>
				);
			case 1:
				return (
					<g stroke="rgba(217,240,234,0.22)" strokeWidth="10">
						{Array.from({ length: 9 }, (_, i) => (
							<line
								key={i}
								x1={i * 60 - 120}
								y1="0"
								x2={i * 60 + 120}
								y2="300"
							/>
						))}
					</g>
				);
			case 2:
				return (
					<>
						{Array.from({ length: 5 }, (_, i) => (
							<path
								key={i}
								d={`M ${60 + i * 70} 300 C ${40 + i * 70} 200, ${120 + i * 70} 120, ${80 + i * 70} 20`}
								fill="none"
								stroke="rgba(217,240,234,0.3)"
								strokeWidth="3"
							/>
						))}
					</>
				);
			case 3:
				return (
					<g
						fill="none"
						stroke="rgba(217,240,234,0.25)"
						strokeWidth="6"
					>
						{Array.from({ length: 7 }, (_, i) => (
							<path
								key={i}
								d={`M ${i * 60 - 40} 300 L ${i * 60 + 30} 160 L ${i * 60 + 110} 300`}
							/>
						))}
					</g>
				);
			case 4:
				return (
					<>
						{Array.from({ length: 30 }, (_, i) => {
							const x = 25 + (i % 6) * 70;
							const y = 25 + Math.floor(i / 6) * 55;
							return (
								<circle
									key={i}
									cx={x}
									cy={y}
									r="5"
									fill="rgba(201,162,39,0.55)"
								/>
							);
						})}
					</>
				);
			default:
				return (
					<>
						{Array.from({ length: 6 }, (_, i) => (
							<path
								key={i}
								d={`M 0 ${40 + i * 40} Q 100 ${i * 40}, 200 ${40 + i * 40} T 400 ${40 + i * 40}`}
								fill="none"
								stroke="rgba(217,240,234,0.25)"
								strokeWidth="3"
							/>
						))}
					</>
				);
		}
	})();

	return (
		<div className="relative aspect-[4/3] overflow-hidden bg-ink">
			<svg {...common}>{shapes}</svg>
			<span
				className="absolute bottom-2 right-4 font-display text-7xl font-semibold tracking-tight text-white/10"
				aria-hidden
			>
				{code}
			</span>
		</div>
	);
}

export function PlateCard({ plate }: { plate: Plate }) {
	return (
		<article className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_20px_50px_-24px_rgba(0,63,70,0.35)]">
			<Cover pattern={plate.pattern} code={plate.code} />
			<div className="flex flex-1 flex-col p-6">
				<p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-teal">
					<span aria-hidden className="h-px w-6 bg-brass" />
					{plate.area}
				</p>
				<h3 className="mt-3 font-display text-xl tracking-tight text-ink">
					{plate.title}
				</h3>
				<p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
					{plate.description}
				</p>
				<div className="mt-5 flex flex-wrap gap-2">
					{plate.tags.map((tag) => (
						<span
							key={tag}
							className={cn(
								"rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink/70",
							)}
						>
							{tag}
						</span>
					))}
				</div>
			</div>
		</article>
	);
}
