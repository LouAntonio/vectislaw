import { cn } from "@/lib/cn";

type SectionHeadingProps = {
	eyebrow: string;
	title: React.ReactNode;
	description?: string;
	align?: "left" | "center";
	className?: string;
};

export function SectionHeading({
	eyebrow,
	title,
	description,
	align = "left",
	className,
}: SectionHeadingProps) {
	return (
		<div
			className={cn(
				"max-w-2xl",
				align === "center" && "mx-auto text-center",
				className,
			)}
		>
			<p
				className={cn(
					"flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal",
					align === "center" && "justify-center",
				)}
			>
				<span aria-hidden className="h-px w-8 bg-brass" />
				{eyebrow}
			</p>
			<h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
				{title}
			</h2>
			{description && (
				<p className="mt-5 text-base leading-relaxed text-ink/70">
					{description}
				</p>
			)}
		</div>
	);
}
