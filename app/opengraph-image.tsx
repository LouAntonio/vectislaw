/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) needs a plain img for the local base64 logo */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { COMPANY } from "@/lib/data";

export const alt = "Vectis Law - Assessoria Jurídica Estratégica em Angola";
export const size = {
	width: 1200,
	height: 630,
};

export const contentType = "image/png";

const logoData = await readFile(
	join(process.cwd(), "public/images/logo.png"),
	"base64",
);
const logoSrc = `data:image/png;base64,${logoData}`;

export default function OgImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				padding: "48px 72px",
				backgroundColor: "#ffffff",
				color: "#16233F",
			}}
		>
			<img src={logoSrc} alt="" width={260} height={260} />
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					marginTop: "12px",
				}}
			>
				<span
					style={{
						fontSize: "58px",
						fontWeight: 700,
						lineHeight: 1.05,
						letterSpacing: "-0.02em",
						textAlign: "center",
					}}
				>
					{COMPANY.tagline}
				</span>
				<span
					style={{
						marginTop: "20px",
						fontSize: "26px",
						color: "#7C8798",
						lineHeight: 1.4,
						textAlign: "center",
						maxWidth: "900px",
					}}
				>
					Assessoria jurídica estratégica para investimentos e
					operações complexas em Angola.
				</span>
			</div>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: "100%",
					marginTop: "36px",
					paddingTop: "20px",
					borderTop: "1px solid rgba(22,35,63,0.12)",
					fontSize: "18px",
					color: "#7C8798",
				}}
			>
				<span>soniabaiao@gmail.com</span>
			</div>
		</div>,
		{
			...size,
		},
	);
}
