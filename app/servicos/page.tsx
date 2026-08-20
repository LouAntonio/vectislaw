import type { Metadata } from "next";
import { SERVICE_AREAS } from "@/lib/data";
import { PageHero } from "@/app/components/PageHero";
import { Reveal } from "@/app/components/Reveal";
import { ServiceCard } from "@/app/components/ServiceCard";

export const metadata: Metadata = {
	title: "Serviços",
	description:
		"Setes áreas de actuação da Papiros Autêntico: audiovisual, transporte, ambiente, manutenção, comércio, segurança e gestão.",
};

export default function ServicosPage() {
	return (
		<>
			<PageHero
				eyebrow="Áreas de actuação"
				title="Sete frentes, uma só casa"
				description="Do audiovisual à gestão, cada área tem serviços próprios e uma equipa pronta a responder. Escolha a área — ou todas."
			>
				<nav
					className="mt-9 flex flex-wrap gap-2"
					aria-label="Índice de áreas"
				>
					{SERVICE_AREAS.map((area, index) => (
						<a
							key={area.code}
							href={`#area-${area.code}`}
							className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-teal hover:text-teal"
						>
							<span className="font-mono text-[11px] font-bold text-brass">
								{String(index + 1).padStart(2, "0")}
							</span>
							{area.title}
						</a>
					))}
				</nav>
			</PageHero>

			<section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
				<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{SERVICE_AREAS.map((area, index) => (
						<Reveal key={area.code} delay={(index % 3) * 70}>
							<ServiceCard area={area} index={index} />
						</Reveal>
					))}
				</div>
			</section>
		</>
	);
}
