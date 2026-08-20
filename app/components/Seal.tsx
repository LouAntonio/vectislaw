import Image from "next/image";
import { cn } from "@/lib/cn";

export function Seal({ className }: { className?: string }) {
	return (
		<div
			className={cn(
				"seal-stamp relative aspect-square w-40 select-none text-ink sm:w-48",
				className,
			)}
			aria-hidden
		>
			<svg
				viewBox="0 0 200 200"
				className="absolute inset-0 h-full w-full"
			>
				<defs>
					<path
						id="seal-circle"
						d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
					/>
				</defs>
				<circle
					cx="100"
					cy="100"
					r="97"
					fill="color-mix(in srgb, var(--color-mint) 55%, white)"
					stroke="currentColor"
					strokeWidth="1"
				/>
				<circle
					cx="100"
					cy="100"
					r="86"
					fill="none"
					stroke="currentColor"
					strokeWidth="1"
				/>
				<text
					fill="currentColor"
					className="font-mono"
					style={{ fontSize: "12.5px", letterSpacing: "0.28em" }}
				>
					<textPath href="#seal-circle" startOffset="0%">
						PAPIROS · AUTÊNTICO · ANGOLA · PAPIROS · AUTÊNTICO ·
					</textPath>
				</text>
			</svg>
			<Image
				src="/images/icon.png"
				alt=""
				width={108}
				height={108}
				className="absolute left-1/2 top-1/2 h-[52%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full object-contain mix-blend-multiply"
			/>
		</div>
	);
}
