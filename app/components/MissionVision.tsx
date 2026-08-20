export function MissionVision({
	mission,
	vision,
}: {
	mission: string;
	vision: string;
}) {
	return (
		<div className="ruled-paper mt-14 overflow-hidden rounded-3xl border border-ink/10 bg-paper">
			<div className="grid sm:grid-cols-2">
				<div className="p-8 pl-16 sm:p-10 sm:pl-16">
					<p className="font-display text-3xl font-semibold leading-none text-brass">
						M.
					</p>
					<p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
						Missão
					</p>
					<p className="mt-3 font-display text-lg leading-relaxed tracking-tight text-ink sm:text-xl">
						{mission}
					</p>
				</div>
				<div className="border-t border-ink/10 p-8 pl-16 sm:border-l sm:border-t-0 sm:p-10 sm:pl-16">
					<p className="font-display text-3xl font-semibold leading-none text-brass">
						V.
					</p>
					<p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
						Visão
					</p>
					<p className="mt-3 font-display text-lg leading-relaxed tracking-tight text-ink sm:text-xl">
						{vision}
					</p>
				</div>
			</div>
		</div>
	);
}
