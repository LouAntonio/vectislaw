import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
	CONTACT,
	HERO_IMAGE,
	HOME_INTRO,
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
	title: { absolute: "Vectis Law Firm" },
	description:
		"Vectis Law presta assessoria jurídica estratégica para investimentos e operações complexas em Angola, e apoio contínuo às áreas operacionais das empresas.",
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title: "Vectis Law - Assessoria Jurídica Estratégica",
		description:
			"Assessoria jurídica estratégica para investimentos e operações complexas em Angola.",
		url: SITE_URL,
		locale: "pt_AO",
		type: "website",
		siteName: "Vectis Law",
	},
};

export default function Home() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "LegalService",
		name: "Vectis Law",
		url: SITE_URL,
		email: CONTACT.email,
		telephone: CONTACT.phone,
		address: {
			"@type": "PostalAddress",
			streetAddress:
				"Rua Lacerda Pintor n.º 5, Bairro Coqueiros, Ingombota",
			addressLocality: "Luanda",
			addressCountry: "AO",
		},
		description:
			"Assessoria jurídica estratégica para investimentos e operações complexas em Angola.",
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<section className="relative -mt-16 flex min-h-[100vh] items-center overflow-hidden bg-ink">
				<Image
					src={HERO_IMAGE}
					alt=""
					fill
					preload
					sizes="100vw"
					className="object-cover"
				/>
				<div
					aria-hidden
					className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/50"
				/>
				<div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-16 sm:px-8">
					<div className="max-w-3xl">
						<Reveal>
							<h1 className="font-display text-5xl leading-[1.02] tracking-tight text-paper sm:text-6xl lg:text-7xl">
								Leveraging complex transactions.
							</h1>
						</Reveal>
						<Reveal delay={90}>
							<p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/70">
								{HOME_INTRO}
							</p>
						</Reveal>
					</div>
				</div>
			</section>

			<section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
				<Reveal>
					<SectionHeading
						eyebrow="O escritório"
						title="Uma referência em Angola"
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
							eyebrow="Os nossos valores"
							title="Uma carta de princípios"
							description="Cinco compromissos que orientam cada parecer e cada relação que construímos."
						/>
					</Reveal>
					<Reveal delay={120}>
						<div className="mt-14">
							<ValueList values={VALUES} />
						</div>
					</Reveal>
				</div>
			</section>

			<section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
				<Reveal>
					<SectionHeading
						eyebrow="Áreas de actuação"
						title="O que fazemos"
						description="Nove áreas de actuação, desde o apoio operacional contínuo às operações de maior complexidade."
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
								Fusões e aquisições, financiamento de projectos,
								imobiliário e todo o apoio operacional.
							</p>
						</div>
						<span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
							Ver todas as áreas
							<ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
						</span>
					</Link>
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
