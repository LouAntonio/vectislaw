"use client";

import { useState } from "react";
import { PORTFOLIO, SERVICE_AREAS } from "@/lib/data";
import { cn } from "@/lib/cn";
import { PlateCard } from "./PlateCard";

const ALL = "ALL";

function chipClass(active: boolean) {
	return cn(
		"inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors",
		active
			? "border-ink bg-ink text-paper"
			: "border-ink/15 bg-white text-ink/70 hover:border-teal hover:text-teal",
	);
}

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
				className="flex flex-wrap justify-center gap-2"
				role="group"
				aria-label="Filtrar por tipo de serviço"
			>
				<button
					type="button"
					onClick={() => setActive(ALL)}
					aria-pressed={active === ALL}
					className={chipClass(active === ALL)}
				>
					Todos
					<span className="font-mono text-[11px] font-bold text-brass">
						{String(PORTFOLIO.length).padStart(2, "0")}
					</span>
				</button>
				{SERVICE_AREAS.map((area) => {
					const isActive = active === area.code;
					const count = PORTFOLIO.filter(
						(plate) => plate.code === area.code,
					).length;
					return (
						<button
							key={area.code}
							type="button"
							onClick={() => setActive(area.code)}
							aria-pressed={isActive}
							className={chipClass(isActive)}
						>
							{area.title}
							<span
								aria-hidden
								title={
									count > 0
										? `${count} prancha(s) publicada(s)`
										: "Sem pranchas publicadas"
								}
								className={cn(
									"h-1.5 w-1.5 rounded-full",
									count > 0
										? "bg-brass"
										: "border border-current opacity-40",
								)}
							/>
						</button>
					);
				})}
			</div>

			{plates.length > 0 ? (
				<div
					key={active}
					className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
				>
					{plates.map((plate, index) => (
						<div
							key={plate.code}
							className="filter-item"
							style={{ animationDelay: `${index * 70}ms` }}
						>
							<PlateCard plate={plate} />
						</div>
					))}
				</div>
			) : (
				<div
					key={active}
					className="filter-item mt-10 rounded-2xl border border-dashed border-ink/20 bg-mint/40 p-12 text-center"
				>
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
