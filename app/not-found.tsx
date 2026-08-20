import type { Metadata } from "next";
import Link from "next/link";
import { NAV } from "@/lib/data";

export const metadata: Metadata = {
	title: "Página não encontrada",
	robots: {
		index: false,
		follow: false,
	},
};

export default function NotFound() {
	return (
		<section className="ruled-paper border-b border-ink/10">
			<div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-20 text-center sm:px-8 sm:py-28">
				<p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
					<span aria-hidden className="h-px w-8 bg-brass" />
					Erro 404
					<span aria-hidden className="h-px w-8 bg-brass" />
				</p>

				<h1 className="mt-8 font-display text-7xl leading-none tracking-tight text-ink sm:text-9xl">
					4<span className="text-brass">0</span>4
				</h1>

				<h2 className="mt-6 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
					Página não encontrada
				</h2>
				<p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">
					O documento que procura não está nos nossos arquivos.
					Verifique o endereço ou volte ao início.
				</p>

				<div className="mt-10 flex flex-wrap items-center justify-center gap-4">
					<Link
						href="/"
						className="inline-flex items-center rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink"
					>
						Voltar ao início
					</Link>
					<Link
						href="/contacto"
						className="inline-flex items-center rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
					>
						Falar connosco
					</Link>
				</div>

				<nav
					className="mt-12 flex flex-wrap items-center justify-center gap-x-2 gap-y-3 font-mono text-sm"
					aria-label="Páginas disponíveis"
				>
					{NAV.map((item, index) => (
						<span
							key={item.href}
							className="flex items-center gap-2"
						>
							{index > 0 && (
								<span aria-hidden className="text-brass">
									·
								</span>
							)}
							<Link
								href={item.href}
								className="text-ink/70 transition-colors hover:text-teal"
							>
								{item.label}
							</Link>
						</span>
					))}
				</nav>
			</div>
		</section>
	);
}
