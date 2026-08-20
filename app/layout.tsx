import type { Metadata } from "next";
import { Fraunces, Archivo, Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";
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
	metadataBase: new URL(
		process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
	),
	title: {
		default: "Papiros Autêntico - Comércio e Prestação de Serviços",
		template: "%s · Papiros Autêntico",
	},
	description:
		"Papiros Autêntico é uma empresa angolana de comércio e prestação de serviços: audiovisual, transporte, ambiente, manutenção, comércio, segurança e gestão.",
	icons: {
		icon: "/images/icon.png",
	},
	openGraph: {
		title: "Papiros Autêntico",
		description:
			"Comércio e prestação de serviços em sete áreas de actuação: audiovisual, transporte, ambiente, manutenção, comércio, segurança e gestão.",
		locale: "pt_AO",
		type: "website",
		images: ["/images/logo.png"],
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="pt"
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
