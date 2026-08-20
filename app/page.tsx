import Link from "next/link";
import {
	COMPANY,
	CONTACT,
	INTRO,
	MISSION,
	SERVICE_AREAS,
	VALUES,
	VISION,
} from "@/lib/data";
import { Seal } from "@/app/components/Seal";
import { Ticker } from "@/app/components/Ticker";
import { Reveal } from "@/app/components/Reveal";
import { SectionHeading } from "@/app/components/SectionHeading";
import { ServiceCard } from "@/app/components/ServiceCard";
import { ValueList } from "@/app/components/ValueList";
import {
	ArrowIcon,
	MailIcon,
	PhoneIcon,
	WhatsAppIcon,
} from "@/app/components/icons";

export default function Home() {
	return (
		<>
			<section className="ruled-paper relative overflow-hidden">
				<div className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:pb-28">
					<div>
						<Reveal>
							<p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
								<span
									aria-hidden
									className="h-px w-8 bg-brass"
								/>
								{COMPANY.letterTitle} · {COMPANY.date}
							</p>
						</Reveal>
						<Reveal delay={90}>
							<h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
								Sete áreas.
								<br />
								Uma só casa.
								<br />
								<span className="text-teal">
									O seu negócio em boas mãos.
								</span>
							</h1>
						</Reveal>
						<Reveal delay={180}>
							<p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">
								Comércio e prestação de serviços em audiovisual,
								transporte, ambiente, manutenção, comércio,
								segurança e gestão. Soluções de elevada
								qualidade, com profissionalismo e fiabilidade.
							</p>
						</Reveal>
						<Reveal delay={270}>
							<div className="mt-9 flex flex-wrap items-center gap-4">
								<a
									href={CONTACT.phoneHref}
									className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
								>
									<PhoneIcon className="h-4 w-4" />
									Ligar agora
								</a>
								<a
									href={CONTACT.whatsapp}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
								>
									<WhatsAppIcon className="h-4 w-4" />
									WhatsApp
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

					<Reveal
						delay={350}
						className="hidden lg:flex lg:justify-center"
					>
						<Seal />
					</Reveal>
				</div>
			</section>

			<Ticker />

			<section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
				<Reveal>
					<SectionHeading
						eyebrow="Quem somos"
						title="Uma empresa, muitas capacidades"
						description={INTRO}
					/>
				</Reveal>
				<div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
					<div className="bg-white p-8 sm:p-10">
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brass">
							Missão
						</p>
						<p className="mt-4 font-display text-lg leading-relaxed tracking-tight text-ink">
							{MISSION}
						</p>
					</div>
					<div className="bg-white p-8 sm:p-10">
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brass">
							Visão
						</p>
						<p className="mt-4 font-display text-lg leading-relaxed tracking-tight text-ink">
							{VISION}
						</p>
					</div>
				</div>
			</section>

			<section className="bg-white">
				<div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
					<Reveal>
						<SectionHeading
							eyebrow="Áreas de actuação"
							title="O que fazemos"
							description="Sete áreas de actuação, cada uma com serviços próprios e uma equipa dedicada a entregar resultados."
						/>
					</Reveal>
					<div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{SERVICE_AREAS.slice(0, 6).map((area, index) => (
							<Reveal key={area.code} delay={index * 60}>
								<ServiceCard area={area} index={index} />
							</Reveal>
						))}
						<Reveal delay={360}>
							<Link
								href="/servicos"
								className="group flex h-full min-h-[16rem] flex-col justify-between rounded-2xl bg-ink p-6 text-paper transition-colors hover:bg-teal sm:p-7"
							>
								<div>
									<span className="font-mono text-xs font-bold tracking-[0.2em] text-brass">
										07 — GES
									</span>
									<h3 className="mt-6 font-display text-2xl tracking-tight">
										E muito mais
									</h3>
									<p className="mt-2 text-sm leading-relaxed text-paper/60">
										Gestão, logística e consultoria — e tudo
										o resto que a sua operação precisar.
									</p>
								</div>
								<span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
									Ver todos os serviços
									<ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
								</span>
							</Link>
						</Reveal>
					</div>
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
								WhatsApp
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
