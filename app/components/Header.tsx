"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LETTER_URL, NAV } from "@/lib/data";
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

	const overHero = pathname === "/" && !scrolled;

	return (
		<header
			className={cn(
				"sticky top-0 z-50 transition-colors duration-300",
				overHero
					? "border-b border-transparent bg-transparent"
					: "border-b border-ink/10 bg-paper/90 backdrop-blur",
			)}
		>
			<div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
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
					aria-controls="mobile-menu"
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

			{open && (
				<div
					id="mobile-menu"
					className="border-t border-ink/10 bg-paper md:hidden"
				>
					<nav
						className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-6 sm:px-8"
						aria-label="Navegação móvel"
					>
						{NAV.map((item) => {
							const active = pathname === item.href;
							return (
								<Link
									key={item.href}
									href={item.href}
									onClick={() => setOpen(false)}
									aria-current={active ? "page" : undefined}
									className={cn(
										"rounded-lg px-3 py-3 font-display text-2xl transition-colors",
										active
											? "bg-mint text-teal"
											: "text-ink hover:bg-mint/50",
									)}
								>
									{item.label}
								</Link>
							);
						})}
						<a
							href={LETTER_URL}
							target="_blank"
							rel="noopener noreferrer"
							onClick={() => setOpen(false)}
							className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white"
						>
							<DownloadIcon className="h-4 w-4" />
							Carta de Apresentação
						</a>
					</nav>
				</div>
			)}
		</header>
	);
}
