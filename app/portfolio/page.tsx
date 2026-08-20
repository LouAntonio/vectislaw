import type { Metadata } from "next";
import { PORTFOLIO } from "@/lib/data";
import { PageHero } from "@/app/components/PageHero";
import { Reveal } from "@/app/components/Reveal";
import { PlateCard } from "@/app/components/PlateCard";

export const metadata: Metadata = {
	title: "Portfólio",
	description:
		"Pranchas de trabalho da Papiros Autêntico nas áreas de audiovisual, transporte, ambiente, manutenção, comércio e segurança.",
};

export default function PortfolioPage() {
	return (
		<>
			<PageHero
				eyebrow="Portfólio"
				title="O que fazemos, em acção"
				description="Seis frentes de trabalho que mostram como transformamos capacidade em resultado. As pranchas abaixo serão substituídas por fotografias reais dos projetos."
			/>

			<section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
				<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{PORTFOLIO.map((plate, index) => (
						<Reveal key={plate.code} delay={(index % 3) * 70}>
							<PlateCard plate={plate} />
						</Reveal>
					))}
				</div>
			</section>
		</>
	);
}
