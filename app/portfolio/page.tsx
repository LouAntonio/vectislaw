import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { PortfolioFilter } from "@/app/components/PortfolioFilter";

export const metadata: Metadata = {
	title: "Portfólio",
	description:
		"Pranchas de trabalho da Papiros Autêntico nas áreas de audiovisual, transporte, ambiente, manutenção, comércio e segurança.",
	alternates: {
		canonical: "/portfolio",
	},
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
				<PortfolioFilter />
			</section>
		</>
	);
}
