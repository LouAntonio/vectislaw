import { cn } from "@/lib/cn";

type PageHeroProps = {
	eyebrow: string;
	title: React.ReactNode;
	description?: string;
	children?: React.ReactNode;
	className?: string;
};

export function PageHero({
	eyebrow,
	title,
	description,
	children,
	className,
}: PageHeroProps) {
	return (
		<section className="ruled-paper border-b border-ink/10">
			<div
				className={cn(
					"mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24",
					className,
				)}
			>
				<p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-teal">
					<span aria-hidden className="h-px w-8 bg-brass" />
					{eyebrow}
				</p>
				<h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
					{title}
				</h1>
				{description && (
					<p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
						{description}
					</p>
				)}
				{children}
			</div>
		</section>
	);
}
