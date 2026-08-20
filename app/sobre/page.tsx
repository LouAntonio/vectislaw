import type { Metadata } from "next";
import { INTRO, MISSION, VALUES, VISION } from "@/lib/data";
import { PageHero } from "@/app/components/PageHero";
import { Reveal } from "@/app/components/Reveal";
import { SectionHeading } from "@/app/components/SectionHeading";
import { ValueList } from "@/app/components/ValueList";
import { MissionVision } from "@/app/components/MissionVision";
import { ArrowIcon, PhoneIcon } from "@/app/components/icons";

export const metadata: Metadata = {
	title: "Sobre",
	description:
		"Conheça a Papiros Autêntico: introdução, missão, visão e os seis valores que orientam o nosso trabalho.",
	alternates: {
		canonical: "/sobre",
	},
};

export default function SobrePage() {
	return (
		<>
			<PageHero
				eyebrow="Sobre nós"
				title="Quem somos"
				description="Uma empresa angolana de comércio e prestação de serviços, dedicada a fornecer soluções de elevada qualidade para diversos sectores de actividade."
			/>

			<section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
				<Reveal>
					<SectionHeading
						eyebrow="Introdução"
						title="Uma empresa, muitas capacidades"
					/>
					<blockquote className="mt-10 max-w-4xl border-l-2 border-brass pl-6 sm:pl-8">
						<p className="font-display text-lg leading-relaxed tracking-tight text-ink sm:text-xl">
							<span aria-hidden className="text-brass">
								&ldquo;
							</span>
							{INTRO}
							<span aria-hidden className="text-brass">
								&rdquo;
							</span>
						</p>
					</blockquote>
				</Reveal>

				<Reveal delay={120}>
					<MissionVision mission={MISSION} vision={VISION} />
				</Reveal>
			</section>

			<section className="bg-white">
				<div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
					<Reveal>
						<SectionHeading
							eyebrow="Os nossos valores"
							title="Uma carta de princípios"
							description="Seis compromissos que orientam cada serviço e cada relação que construímos."
						/>
					</Reveal>
					<Reveal delay={120}>
						<div className="mt-14">
							<ValueList values={VALUES} />
						</div>
					</Reveal>
				</div>
			</section>

			<section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
				<Reveal>
					<div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-mint p-8 sm:flex-row sm:items-center sm:p-10">
						<div>
							<p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
								Conheceu-nos?
							</p>
							<h2 className="mt-3 font-display text-2xl tracking-tight text-ink sm:text-3xl">
								Fale connosco e veja como podemos ajudar.
							</h2>
						</div>
						<a
							href="/contacto"
							className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-teal"
						>
							<PhoneIcon className="h-4 w-4" />
							Ir para contactos
							<ArrowIcon className="h-4 w-4" />
						</a>
					</div>
				</Reveal>
			</section>
		</>
	);
}
