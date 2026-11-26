import type { Metadata } from "next";
import {
	EXTERNAL_DEPARTMENT_AREAS,
	EXTERNAL_DEPARTMENT_INTRO,
	FOREIGN_INVESTMENT_INTRO,
	FOREIGN_INVESTMENT_ITEMS,
	SERVICE_AREAS,
} from "@/lib/data";
import { PageHero } from "@/app/components/PageHero";
import { BreakdownList } from "@/app/components/BreakdownList";
import { Reveal } from "@/app/components/Reveal";
import { SectionHeading } from "@/app/components/SectionHeading";
import { ServiceCard } from "@/app/components/ServiceCard";

export const metadata: Metadata = {
	title: "Áreas de Actuação",
	description:
		"Áreas de actuação da Vectis Law: departamento jurídico externo, investimento estrangeiro e nove áreas de prática.",
	alternates: {
		canonical: "/servicos",
	},
};

export default function ServicosPage() {
	return (
		<>
			<PageHero
				eyebrow="Áreas de actuação"
				title="Onde actuamos"
				description="Do apoio operacional contínuo às operações de maior complexidade, a Vectis Law estrutura e negoceia operações de forma segura e eficiente."
			/>

			<section className="bg-white">
				<div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
					<Reveal>
						<SectionHeading
							eyebrow="Departamento jurídico externo"
							title="O seu departamento jurídico em outsourcing"
							description={EXTERNAL_DEPARTMENT_INTRO}
						/>
					</Reveal>
					<Reveal delay={120}>
						<BreakdownList
							items={EXTERNAL_DEPARTMENT_AREAS}
							tone="paper"
						/>
					</Reveal>
				</div>
			</section>

			<section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
				<Reveal>
					<SectionHeading
						eyebrow="Investimento estrangeiro"
						title="Investimento estrangeiro em Angola"
						description={FOREIGN_INVESTMENT_INTRO}
					/>
				</Reveal>
				<Reveal delay={120}>
					<BreakdownList items={FOREIGN_INVESTMENT_ITEMS} />
				</Reveal>
			</section>

			<section className="bg-white">
				<div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
					<Reveal>
						<SectionHeading
							eyebrow="Áreas de actuação"
							title="Nove frentes de prática"
							description="Cada área tem serviços próprios e um acompanhamento dedicado."
						/>
					</Reveal>
					<div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{SERVICE_AREAS.map((area, index) => (
							<Reveal key={area.code} delay={(index % 3) * 70}>
								<ServiceCard area={area} />
							</Reveal>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
