import type { Metadata } from "next";
import { CONTACT, SERVICE_AREAS } from "@/lib/data";
import { PageHero } from "@/app/components/PageHero";
import { Reveal } from "@/app/components/Reveal";
import { ContactForm } from "@/app/components/ContactForm";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/app/components/icons";

export const metadata: Metadata = {
	title: "Contactos",
	description:
		"Fale com a Vectis Law por telefone, WhatsApp ou email. Rua Lacerda Pintor n.º 5, Bairro Coqueiros, Ingombota, Luanda, Angola.",
	alternates: {
		canonical: "/contacto",
	},
};

const channels = [
	{
		label: "Telefone",
		value: CONTACT.phone,
		href: CONTACT.phoneHref,
		external: false,
		icon: PhoneIcon,
	},
	{
		label: "Mensagem",
		value: CONTACT.phone,
		href: CONTACT.whatsapp,
		external: true,
		icon: WhatsAppIcon,
	},
	{
		label: "Email",
		value: CONTACT.email,
		href: CONTACT.emailHref,
		external: false,
		icon: MailIcon,
	},
];

export default async function ContactoPage({
	searchParams,
}: {
	searchParams: Promise<{ servico?: string | string[] }>;
}) {
	const params = await searchParams;
	const servico = Array.isArray(params.servico)
		? params.servico[0]
		: params.servico;
	const defaultSubject = SERVICE_AREAS.some((area) => area.title === servico)
		? (servico ?? "")
		: "";

	return (
		<>
			<PageHero
				eyebrow="Contactos"
				title="Fale connosco"
				description="Prefere uma chamada, uma mensagem ou um formulário? Todos os caminhos chegam até nós, com atendimento personalizado."
			/>

			<section className="border-b border-ink/10 bg-white">
				<div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
					<iframe
						title="Mapa da localização da Vectis Law"
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2697.344782823146!2d13.224921988670403!3d-8.813642673493417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f351e8e400c3%3A0xbe53d8c737840914!2sRua%20dos%20Coqueiros!5e0!3m2!1spt-PT!2sao!4v1795694282078!5m2!1spt-PT!2sao"
						className="h-[320px] w-full rounded-2xl border-0"
						allowFullScreen
						loading="lazy"
						referrerPolicy="strict-origin-when-cross-origin"
					/>
				</div>
			</section>

			<section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
				<div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
					<Reveal>
						<div className="space-y-5">
							{channels.map((channel) => {
								const Icon = channel.icon;
								return (
									<a
										key={channel.label}
										href={channel.href}
										{...(channel.external
											? {
													target: "_blank",
													rel: "noopener noreferrer",
												}
											: {})}
										className="group flex items-center gap-5 rounded-2xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/40"
									>
										<span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
											<Icon className="h-5 w-5" />
										</span>
										<span>
											<span className="block font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-brass">
												{channel.label}
											</span>
											<span className="mt-1 block font-display text-lg tracking-tight text-ink">
												{channel.value}
											</span>
										</span>
									</a>
								);
							})}
							<div className="rounded-2xl border border-ink/10 bg-white p-5">
								<span className="block font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-brass">
									Morada
								</span>
								<span className="mt-1 block font-display text-lg tracking-tight text-ink">
									{CONTACT.address}
								</span>
							</div>
							<p className="rounded-2xl bg-ink p-6 text-paper">
								<span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-brass">
									Atendimento
								</span>
								<span className="mt-2 block font-display text-xl leading-snug tracking-tight">
									{CONTACT.tagline}
								</span>
							</p>
						</div>
					</Reveal>

					<Reveal delay={120}>
						<div
							id="formulario"
							className="scroll-mt-28 rounded-2xl border border-ink/10 bg-white p-6 sm:p-8"
						>
							<h2 className="font-display text-2xl tracking-tight text-ink">
								Fale connosco
							</h2>
							<p className="mt-2 text-sm leading-relaxed text-ink/60">
								Preencha os campos abaixo - a sua mensagem será
								respondida o mais rápido possível. Campos com{" "}
								<span aria-hidden className="text-brass">
									*
								</span>{" "}
								são obrigatórios.
							</p>
							<div className="mt-6">
								<ContactForm defaultSubject={defaultSubject} />
							</div>
						</div>
					</Reveal>
				</div>
			</section>
		</>
	);
}
