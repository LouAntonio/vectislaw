"use client";

import { useState } from "react";
import { PORTFOLIO, SERVICE_AREAS } from "@/lib/data";
import { cn } from "@/lib/cn";
import { PlateCard } from "./PlateCard";

const ALL = "ALL";

export function PortfolioFilter() {
	const [active, setActive] = useState(ALL);

	const plates =
		active === ALL
			? PORTFOLIO
			: PORTFOLIO.filter((plate) => plate.code === active);
	const activeArea = SERVICE_AREAS.find((area) => area.code === active);

	return (
		<div>
			<div
				className="flex flex-wrap gap-2"
				role="group"
				aria-label="Filtrar por tipo de serviço"
			>
				<button
					type="button"
					onClick={() => setActive(ALL)}
					aria-pressed={active === ALL}
					className={cn(
						"inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
						active === ALL
							? "border-ink bg-ink text-paper"
							: "border-ink/15 bg-white text-ink/70 hover:border-teal hover:text-teal",
					)}
				>
					Todos
				</button>
				{SERVICE_AREAS.map((area) => {
					const isActive = active === area.code;
					const hasItems = PORTFOLIO.some(
						(plate) => plate.code === area.code,
					);
					return (
						<button
							key={area.code}
							type="button"
							onClick={() => setActive(area.code)}
							aria-pressed={isActive}
							className={cn(
								"inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
								isActive
									? "border-ink bg-ink text-paper"
									: "border-ink/15 bg-white text-ink/70 hover:border-teal hover:text-teal",
								!hasItems && !isActive && "opacity-50",
							)}
						>
							<span className="font-mono text-[11px] font-bold text-brass">
								{area.code}
							</span>
							{area.title}
						</button>
					);
				})}
			</div>

			{plates.length > 0 ? (
				<div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{plates.map((plate) => (
						<PlateCard key={plate.code} plate={plate} />
					))}
				</div>
			) : (
				<div className="mt-10 rounded-2xl border border-dashed border-ink/20 bg-mint/40 p-12 text-center">
					<p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
						{activeArea?.code}
					</p>
					<h3 className="mt-3 font-display text-2xl tracking-tight text-ink">
						Em breve
					</h3>
					<p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/60">
						Ainda não publicámos pranchas para {activeArea?.title}.
						Volte em breve ou fale connosco para saber mais.
					</p>
				</div>
			)}
		</div>
	);
}
