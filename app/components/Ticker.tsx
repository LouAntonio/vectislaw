import { SERVICE_AREAS } from "@/lib/data";

function Row() {
	return (
		<div className="flex shrink-0 items-center gap-8 pr-8">
			{SERVICE_AREAS.map((area) => (
				<span
					key={area.code}
					className="flex items-center gap-3 whitespace-nowrap"
				>
					<span className="font-mono text-[11px] tracking-[0.2em] text-brass">
						{area.code}
					</span>
					<span className="text-sm font-semibold uppercase tracking-[0.14em]">
						{area.title}
					</span>
					<span aria-hidden className="text-brass">
						•
					</span>
				</span>
			))}
		</div>
	);
}

export function Ticker() {
	return (
		<div
			className="overflow-hidden border-y border-ink/10 bg-ink py-4 text-paper"
			aria-label="Áreas de actuação: Audiovisual, Transporte, Ambiente, Manutenção, Comércio, Segurança, Gestão"
		>
			<div className="marquee-track flex w-max">
				<Row />
				<Row />
			</div>
		</div>
	);
}
