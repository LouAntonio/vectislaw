import { ImageResponse } from "next/og";

export const alt = "Vectis Law - Assessoria Jurídica Estratégica em Angola";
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
				backgroundColor: "#16233F",
				color: "#f7f8fa",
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
						backgroundColor: "#7C8798",
						borderRadius: "9999px",
					}}
				/>
				<span
					style={{
						fontSize: "24px",
						letterSpacing: "0.28em",
						color: "#7C8798",
						textTransform: "uppercase",
					}}
				>
					Vectis Law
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
					Leveraging complex transactions.
				</span>
				<span
					style={{
						marginTop: "24px",
						fontSize: "28px",
						color: "#d9dee6",
						lineHeight: 1.4,
						maxWidth: "820px",
					}}
				>
					Assessoria jurídica estratégica para investimentos e
					operações complexas em Angola.
				</span>
			</div>

			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					borderTop: "1px solid rgba(247,248,250,0.2)",
					paddingTop: "24px",
					fontSize: "18px",
					color: "#e8ecf2",
				}}
			>
				<span>assessoria jurídica · angola</span>
				<span style={{ color: "#7C8798" }}>soniabaiao@gmail.com</span>
			</div>
		</div>,
		{
			...size,
		},
	);
}
