import type { Metadata, Viewport } from "next";
import { Fraunces, Archivo, Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";
import { SITE_URL } from "@/lib/data";
import "./globals.css";

const fraunces = Fraunces({
	variable: "--font-fraunces",
	subsets: ["latin"],
	axes: ["opsz"],
});

const archivo = Archivo({
	variable: "--font-archivo",
	subsets: ["latin"],
});

const spaceMono = Space_Mono({
	variable: "--font-space-mono",
	weight: ["400", "700"],
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: "Vectis Law - Assessoria Jurídica Estratégica",
		template: "%s · Vectis Law",
	},
	description:
		"Vectis Law presta assessoria jurídica estratégica para investimentos e operações complexas em Angola, e apoio contínuo às áreas operacionais das empresas como departamento jurídico externo.",
	alternates: {
		canonical: "/",
	},
	icons: {
		icon: "/images/logo.png",
	},
	robots: {
		index: true,
		follow: true,
	},
	openGraph: {
		title: "Vectis Law",
		description:
			"Assessoria jurídica estratégica para investimentos e operações complexas em Angola.",
		locale: "pt_AO",
		type: "website",
		url: SITE_URL,
		siteName: "Vectis Law",
	},
	twitter: {
		card: "summary_large_image",
		title: "Vectis Law",
		description:
			"Assessoria jurídica estratégica para investimentos e operações complexas em Angola.",
	},
};

export const viewport: Viewport = {
	themeColor: "#16233F",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="pt-AO"
			className={`${fraunces.variable} ${archivo.variable} ${spaceMono.variable}`}
		>
			<body className="min-h-full flex flex-col">
				<Header />
				<main className="flex-1">{children}</main>
				<Footer />
				<Analytics />
			</body>
		</html>
	);
}
