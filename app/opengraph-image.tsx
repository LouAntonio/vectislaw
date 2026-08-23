import { ImageResponse } from "next/og";

export const alt =
	"Papiros Autêntico - Comércio e Prestação de Serviços em sete áreas de actuação";
export const size = {
	width: 1200,
	height: 630,
};

export const contentType = "image/png";

export default function OgImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				padding: "64px 72px",
				backgroundColor: "#003f46",
				color: "#f3faf8",
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: "16px",
				}}
			>
				<span
					style={{
						width: "18px",
						height: "18px",
						backgroundColor: "#c9a227",
						borderRadius: "9999px",
					}}
				/>
				<span
					style={{
						fontSize: "24px",
						letterSpacing: "0.28em",
						color: "#c9a227",
						textTransform: "uppercase",
					}}
				>
					Papiros Autêntico
				</span>
			</div>

			<div style={{ display: "flex", flexDirection: "column" }}>
				<span
					style={{
						fontSize: "72px",
						fontWeight: 700,
						lineHeight: 1.05,
						letterSpacing: "-0.02em",
					}}
				>
					Oito áreas.
					{"\n"}Uma só casa.
				</span>
				<span
					style={{
						marginTop: "24px",
						fontSize: "28px",
						color: "#bfe5db",
						lineHeight: 1.4,
						maxWidth: "820px",
					}}
				>
					Comércio e prestação de serviços em audiovisual, transporte,
					ambiente, manutenção, comércio, segurança, gestão e
					engenharia de software.
				</span>
			</div>

			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					borderTop: "1px solid rgba(243,250,248,0.2)",
					paddingTop: "24px",
					fontSize: "18px",
					color: "#d9f0ea",
				}}
			>
				<span>comércio · prestação de serviços · angola</span>
				<span style={{ color: "#c9a227" }}>geralpapiros@gmail.com</span>
			</div>
		</div>,
		{
			...size,
		},
	);
}
