"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT, LETTER_URL, NAV } from "@/lib/data";
import { cn } from "@/lib/cn";
import { DownloadIcon } from "./icons";

function Logo({
	onClick,
	variant,
}: {
	onClick?: () => void;
	variant: "dark" | "light";
}) {
	return (
		<Link
			href="/"
			onClick={onClick}
			className="flex items-center"
			aria-label="Papiros Autêntico - Início"
		>
			<Image
				src={
					variant === "light"
						? "/images/logo branco.png"
						: "/images/Logo black.png"
				}
				alt="Papiros Autêntico"
				width={1189}
				height={290}
				className="h-7 w-auto sm:h-8"
				priority
			/>
		</Link>
	);
}

export function Header() {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		document.addEventListener("keydown", onKeyDown);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = "";
		};
	}, [open]);

	const overHero = pathname === "/" && !scrolled;

	return (
		<>
			<header
				className={cn(
					"sticky top-0 z-50 h-16 transition-colors duration-300",
					overHero
						? "bg-transparent"
						: "border-b border-ink/10 bg-paper/90 backdrop-blur",
				)}
			>
				<div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-5 sm:px-8">
					<Logo
						onClick={() => setOpen(false)}
						variant={overHero ? "light" : "dark"}
					/>

					<nav
						className="hidden items-center gap-8 md:flex"
						aria-label="Navegação principal"
					>
						{NAV.map((item) => {
							const active = pathname === item.href;
							return (
								<Link
									key={item.href}
									href={item.href}
									aria-current={active ? "page" : undefined}
									className={cn(
										"text-sm font-medium transition-colors",
										active
											? overHero
												? "text-mint"
												: "text-teal"
											: overHero
												? "text-paper/75 hover:text-paper"
												: "text-ink/70 hover:text-ink",
									)}
								>
									{item.label}
								</Link>
							);
						})}
					</nav>

					<div className="hidden md:block">
						<a
							href={LETTER_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
						>
							<DownloadIcon className="h-4 w-4" />
							Carta de Apresentação
						</a>
					</div>

					<button
						type="button"
						className={cn(
							"flex h-11 w-11 items-center justify-center rounded-full border transition-colors md:hidden",
							overHero
								? "border-paper/30 text-paper"
								: "border-ink/15 text-ink",
						)}
						aria-expanded={open}
						aria-controls="mobile-drawer"
						aria-label={open ? "Fechar menu" : "Abrir menu"}
						onClick={() => setOpen((v) => !v)}
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							strokeLinecap="round"
							className="h-5 w-5"
							aria-hidden
						>
							{open ? (
								<path d="M6 6l12 12M18 6L6 18" />
							) : (
								<path d="M4 7h16M4 12h16M4 17h16" />
							)}
						</svg>
					</button>
				</div>
			</header>

			<div
				aria-hidden={!open}
				onClick={() => setOpen(false)}
				className={cn(
					"fixed inset-0 z-[55] bg-ink/50 backdrop-blur-sm transition-opacity duration-300 md:hidden",
					open ? "opacity-100" : "pointer-events-none opacity-0",
				)}
			/>

			<div
				id="mobile-drawer"
				inert={!open}
				style={{
					transition: open
						? "transform 0.3s ease-out"
						: "transform 0.3s ease-out, visibility 0s linear 0.3s",
					visibility: open ? "visible" : "hidden",
				}}
				className={cn(
					"ruled-paper fixed inset-y-0 right-0 z-[60] flex w-[85%] max-w-sm flex-col bg-paper shadow-2xl transition-transform duration-300 ease-out md:hidden",
					open ? "translate-x-0" : "translate-x-full",
				)}
			>
				<div className="flex h-16 shrink-0 items-center justify-between border-b border-brass/40 px-5">
					<span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
						Navegação
					</span>
					<button
						type="button"
						onClick={() => setOpen(false)}
						aria-label="Fechar menu"
						className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-teal hover:text-teal"
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							strokeLinecap="round"
							className="h-5 w-5"
							aria-hidden
						>
							<path d="M6 6l12 12M18 6L6 18" />
						</svg>
					</button>
				</div>

				<nav
					className="flex-1 overflow-y-auto px-5 py-4"
					aria-label="Navegação móvel"
				>
					<ul>
						{NAV.map((item) => {
							const active = pathname === item.href;
							return (
								<li key={item.href}>
									<Link
										href={item.href}
										onClick={() => setOpen(false)}
										aria-current={
											active ? "page" : undefined
										}
										className={cn(
											"group flex items-center justify-between border-b border-ink/10 py-4 font-display text-3xl tracking-tight transition-colors",
											active
												? "text-teal"
												: "text-ink hover:text-teal",
										)}
									>
										{item.label}
										<span
											aria-hidden
											className={cn(
												"text-xl transition-all",
												active
													? "text-brass opacity-100"
													: "opacity-0 group-hover:opacity-40",
											)}
										>
											→
										</span>
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="shrink-0 space-y-4 border-t border-brass/40 px-5 py-6">
					<a
						href={LETTER_URL}
						target="_blank"
						rel="noopener noreferrer"
						onClick={() => setOpen(false)}
						className="flex items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink"
					>
						<DownloadIcon className="h-4 w-4" />
						Carta de Apresentação
					</a>
					<p className="space-y-1 font-mono text-xs leading-relaxed text-ink/60">
						<a
							href={CONTACT.emailHref}
							className="block transition-colors hover:text-teal"
						>
							{CONTACT.email}
						</a>
						<a
							href={CONTACT.phoneHref}
							className="block transition-colors hover:text-teal"
						>
							{CONTACT.phone}
						</a>
					</p>
				</div>
			</div>
		</>
	);
}
