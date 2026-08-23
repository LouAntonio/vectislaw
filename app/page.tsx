import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
	CONTACT,
	HERO_IMAGE,
	INTRO,
	MISSION,
	SERVICE_AREAS,
	SITE_URL,
	VALUES,
	VISION,
} from "@/lib/data";
import { Reveal } from "@/app/components/Reveal";
import { SectionHeading } from "@/app/components/SectionHeading";
import { ServiceCard } from "@/app/components/ServiceCard";
import { ValueList } from "@/app/components/ValueList";
import { MissionVision } from "@/app/components/MissionVision";
import {
	ArrowIcon,
	MailIcon,
	PhoneIcon,
	WhatsAppIcon,
} from "@/app/components/icons";

export const metadata: Metadata = {
	title: "Comércio e Prestação de Serviços",
	description:
		"Papiros Autêntico é uma empresa angolana de comércio e prestação de serviços: audiovisual, transporte, ambiente, manutenção, comércio, segurança, gestão e engenharia de software.",
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title: "Papiros Autêntico - Comércio e Prestação de Serviços",
		description:
			"Oito áreas de actuação para o seu negócio em boas mãos: audiovisual, transporte, ambiente, manutenção, comércio, segurança, gestão e engenharia de software.",
		url: SITE_URL,
		locale: "pt_AO",
		type: "website",
		siteName: "Papiros Autêntico",
	},
};

export default function Home() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: "Papiros Autêntico",
		url: SITE_URL,
		logo: `${SITE_URL}/images/logo.png`,
		email: CONTACT.email,
		telephone: CONTACT.phone,
		sameAs: [CONTACT.whatsapp],
		description:
			"Empresa angolana de comércio e prestação de serviços em audiovisual, transporte, ambiente, manutenção, comércio, segurança, gestão e engenharia de software.",
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<section className="relative -mt-16 flex min-h-[100vh] items-center overflow-hidden">
				<Image
					src={HERO_IMAGE}
					fill
					priority
					sizes="100vw"
					alt=""
					className="object-cover"
				/>
				<div
					aria-hidden
					className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/45"
				/>
				<div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-16 sm:px-8">
					<div className="max-w-3xl">
						<Reveal>
							<h1 className="font-display text-5xl leading-[1.02] tracking-tight text-paper sm:text-6xl lg:text-7xl">
								Oito áreas.
								<br />
								Uma só casa.
								<br />
								<span className="text-brass">
									O seu negócio em boas mãos.
								</span>
							</h1>
						</Reveal>
						<Reveal delay={90}>
							<p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/70">
								Comércio e prestação de serviços em audiovisual,
								transporte, ambiente, manutenção, comércio,
								segurança, gestão e engenharia de software.
								Soluções de elevada qualidade, com
								profissionalismo e fiabilidade.
							</p>
						</Reveal>
					</div>
				</div>
			</section>

			<section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
				<Reveal>
					<SectionHeading
						eyebrow="Quem somos"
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
				<Reveal>
					<MissionVision mission={MISSION} vision={VISION} />
				</Reveal>
			</section>

			<section className="bg-white">
				<div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
					<Reveal>
						<SectionHeading
							eyebrow="Áreas de actuação"
							title="O que fazemos"
							description="Oito áreas de actuação, cada uma com serviços próprios e uma equipa dedicada a entregar resultados."
						/>
					</Reveal>
					<div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{SERVICE_AREAS.slice(0, 3).map((area, index) => (
							<Reveal key={area.code} delay={index * 60}>
								<ServiceCard area={area} />
							</Reveal>
						))}
					</div>
					<Reveal delay={180}>
						<Link
							href="/servicos"
							className="group mx-auto mt-6 flex max-w-md flex-col items-center justify-between rounded-2xl bg-ink p-7 text-center text-paper transition-colors hover:bg-teal sm:p-8"
						>
							<div>
								<span className="font-mono text-xs font-bold tracking-[0.2em] text-brass">
									E muito mais
								</span>
								<h3 className="mt-6 font-display text-2xl tracking-tight">
									Veja todas as áreas
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-paper/60">
									Transporte, ambiente, segurança e gestão — e
									todo o resto que a sua operação precisar.
								</p>
							</div>
							<span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
								Ver todos os serviços
								<ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
							</span>
						</Link>
					</Reveal>
				</div>
			</section>

			<section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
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
			</section>

			<section className="bg-white">
				<div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-5 py-20 text-center sm:px-8 sm:py-28">
					<Reveal>
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
							Vamos trabalhar juntos
						</p>
						<h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
							Fale connosco e receba um atendimento personalizado.
						</h2>
						<p className="mx-auto mt-4 max-w-xl text-base text-ink/60">
							{CONTACT.tagline}.
						</p>
					</Reveal>
					<Reveal delay={120}>
						<div className="flex flex-wrap items-center justify-center gap-4">
							<a
								href={CONTACT.phoneHref}
								className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
							>
								<PhoneIcon className="h-4 w-4" />
								{CONTACT.phone}
							</a>
							<a
								href={CONTACT.whatsapp}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
							>
								<WhatsAppIcon className="h-4 w-4" />
								{CONTACT.phone}
							</a>
							<a
								href={CONTACT.emailHref}
								className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-semibold text-ink/70 transition-colors hover:text-teal"
							>
								<MailIcon className="h-4 w-4" />
								{CONTACT.email}
							</a>
						</div>
					</Reveal>
				</div>
			</section>
		</>
	);
}
