import Image from "next/image";
import Link from "next/link";
import { COMPANY, CONTACT, DEVELOPER, NAV } from "@/lib/data";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export function Footer() {
	return (
		<footer className="bg-ink text-paper">
			<div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
				<div className="flex flex-col gap-10 md:flex-row md:justify-between">
					<div className="max-w-sm">
						<span className="inline-flex rounded-xl bg-white p-3">
							<Image
								src="/images/logo.png"
								alt="Vectis Law"
								width={2480}
								height={2480}
								className="h-12 w-auto"
							/>
						</span>
						<p className="mt-5 text-sm leading-relaxed text-paper/60">
							{COMPANY.name} - {COMPANY.tagline}. Assessoria
							jurídica estratégica em Angola.
						</p>
					</div>

					<div>
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brass">
							Navegação
						</p>
						<ul className="mt-4 space-y-2.5">
							{NAV.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										className="text-sm text-paper/70 transition-colors hover:text-white"
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-brass">
							Contactos
						</p>
						<ul className="mt-4 space-y-3 text-sm">
							<li>
								<a
									href={CONTACT.phoneHref}
									className="inline-flex items-center gap-3 text-paper/70 transition-colors hover:text-white"
								>
									<PhoneIcon className="h-4 w-4 text-teal" />
									{CONTACT.phone}
								</a>
							</li>
							<li>
								<a
									href={CONTACT.whatsapp}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-3 text-paper/70 transition-colors hover:text-white"
								>
									<WhatsAppIcon className="h-4 w-4 text-teal" />
									{CONTACT.phone}
								</a>
							</li>
							<li>
								<a
									href={CONTACT.emailHref}
									className="inline-flex items-center gap-3 text-paper/70 transition-colors hover:text-white"
								>
									<MailIcon className="h-4 w-4 text-teal" />
									{CONTACT.email}
								</a>
							</li>
							<li className="flex items-start gap-3 text-paper/70">
								<MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
								<span>{CONTACT.address}</span>
							</li>
						</ul>
					</div>
				</div>

				<div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 text-xs text-paper/40 sm:flex-row sm:items-center sm:justify-between">
					<p>
						© {new Date().getFullYear()} {COMPANY.name}. Todos os
						direitos reservados.
					</p>
					<p className="font-mono uppercase tracking-[0.2em]">
						Desenvolvido por{" "}
						<a
							href={DEVELOPER.url}
							target="_blank"
							rel="noopener noreferrer"
							className="font-semibold text-paper/60 transition-colors hover:text-white"
						>
							{DEVELOPER.name}
						</a>
					</p>
				</div>
			</div>
		</footer>
	);
}
