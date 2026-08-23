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
		default: "Papiros Autêntico - Comércio e Prestação de Serviços",
		template: "%s · Papiros Autêntico",
	},
	description:
		"Papiros Autêntico é uma empresa angolana de comércio e prestação de serviços: audiovisual, transporte, ambiente, manutenção, comércio, segurança, gestão e engenharia de software.",
	alternates: {
		canonical: "/",
	},
	icons: {
		icon: "/images/icon.png",
	},
	robots: {
		index: true,
		follow: true,
	},
	openGraph: {
		title: "Papiros Autêntico",
		description:
			"Comércio e prestação de serviços em oito áreas de actuação: audiovisual, transporte, ambiente, manutenção, comércio, segurança, gestão e engenharia de software.",
		locale: "pt_AO",
		type: "website",
		url: SITE_URL,
		siteName: "Papiros Autêntico",
	},
	twitter: {
		card: "summary_large_image",
		title: "Papiros Autêntico",
		description:
			"Comércio e prestação de serviços em oito áreas de actuação: audiovisual, transporte, ambiente, manutenção, comércio, segurança, gestão e engenharia de software.",
	},
};

export const viewport: Viewport = {
	themeColor: "#003f46",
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
