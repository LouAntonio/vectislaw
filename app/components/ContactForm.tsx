"use client";

import { useState, type FormEvent } from "react";
import { SERVICE_AREAS } from "@/lib/data";
import { cn } from "@/lib/cn";
import { AlertIcon, CheckIcon, SendIcon, Spinner } from "./icons";

const SUBJECTS = [
	...SERVICE_AREAS.map((area) => area.title),
	"Outro (especificar na mensagem)",
];

const inputClass =
	"w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus-visible:outline-none";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm({
	defaultSubject = "",
}: {
	defaultSubject?: string;
}) {
	const [form, setForm] = useState({
		name: "",
		email: "",
		phone: "",
		subject: defaultSubject,
		message: "",
	});
	const [status, setStatus] = useState<Status>("idle");
	const [error, setError] = useState("");

	function handleChange(field: keyof typeof form, value: string) {
		setForm((prev) => ({ ...prev, [field]: value }));
	}

	async function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setStatus("loading");
		setError("");

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(form),
			});

			const data = await response.json();

			if (!response.ok) {
				setStatus("error");
				setError(data.error ?? "Não foi possível enviar a mensagem.");
				return;
			}

			setStatus("success");
			setForm({
				name: "",
				email: "",
				phone: "",
				subject: "",
				message: "",
			});
		} catch {
			setStatus("error");
			setError(
				"Não foi possível enviar a mensagem. Verifique a ligação e tente novamente.",
			);
		}
	}

	return (
		<form onSubmit={onSubmit} className="space-y-5">
			<div className="grid gap-5 sm:grid-cols-2">
				<div>
					<label
						htmlFor="cf-name"
						className="mb-2 block text-sm font-semibold text-ink"
					>
						Nome{" "}
						<span aria-hidden className="text-brass">
							*
						</span>
					</label>
					<input
						id="cf-name"
						type="text"
						required
						autoComplete="name"
						placeholder="O seu nome"
						className={inputClass}
						value={form.name}
						onChange={(e) => handleChange("name", e.target.value)}
					/>
				</div>
				<div>
					<label
						htmlFor="cf-email"
						className="mb-2 block text-sm font-semibold text-ink"
					>
						Email{" "}
						<span aria-hidden className="text-brass">
							*
						</span>
					</label>
					<input
						id="cf-email"
						type="email"
						required
						autoComplete="email"
						placeholder="O seu email"
						className={inputClass}
						value={form.email}
						onChange={(e) => handleChange("email", e.target.value)}
					/>
				</div>
			</div>

			<div>
				<label
					htmlFor="cf-phone"
					className="mb-2 block text-sm font-semibold text-ink"
				>
					Telefone{" "}
					<span className="font-normal text-ink/50">(opcional)</span>
				</label>
				<input
					id="cf-phone"
					type="tel"
					autoComplete="tel"
					placeholder="O seu telefone"
					className={inputClass}
					value={form.phone}
					onChange={(e) => handleChange("phone", e.target.value)}
				/>
			</div>

			<div>
				<label
					htmlFor="cf-subject"
					className="mb-2 block text-sm font-semibold text-ink"
				>
					Assunto{" "}
					<span aria-hidden className="text-brass">
						*
					</span>
				</label>
				<select
					id="cf-subject"
					required
					className={inputClass}
					value={form.subject}
					onChange={(e) => handleChange("subject", e.target.value)}
				>
					<option value="" disabled>
						Selecione um assunto
					</option>
					{SUBJECTS.map((subject) => (
						<option key={subject} value={subject}>
							{subject}
						</option>
					))}
				</select>
			</div>

			<div>
				<label
					htmlFor="cf-message"
					className="mb-2 block text-sm font-semibold text-ink"
				>
					Mensagem{" "}
					<span aria-hidden className="text-brass">
						*
					</span>
				</label>
				<textarea
					id="cf-message"
					rows={4}
					required
					placeholder="Conte-nos o que precisa"
					className={inputClass}
					value={form.message}
					onChange={(e) => handleChange("message", e.target.value)}
				/>
			</div>

			{status === "success" && (
				<div
					role="status"
					className="filter-item flex items-start gap-4 rounded-2xl border border-teal/25 bg-mint/50 p-5"
				>
					<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal text-white">
						<CheckIcon className="h-5 w-5" />
					</span>
					<div>
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-teal">
							Confirmado
						</p>
						<h3 className="mt-1 font-display text-xl tracking-tight text-ink">
							Mensagem enviada
						</h3>
						<p className="mt-1 text-sm leading-relaxed text-ink/60">
							Obrigado. Respondemos o mais rápido possível.
						</p>
					</div>
				</div>
			)}

			{status === "error" && (
				<div
					role="alert"
					className="filter-item flex items-start gap-4 rounded-2xl border border-red-200 bg-red-50 p-5"
				>
					<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
						<AlertIcon className="h-5 w-5" />
					</span>
					<div>
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-red-600">
							Erro
						</p>
						<h3 className="mt-1 font-display text-xl tracking-tight text-ink">
							Não foi possível enviar
						</h3>
						<p className="mt-1 text-sm leading-relaxed text-ink/60">
							{error}
						</p>
					</div>
				</div>
			)}

			<button
				type="submit"
				disabled={status === "loading"}
				className={cn(
					"inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white transition-colors active:scale-[0.98] hover:bg-ink",
					status === "loading" && "cursor-not-allowed opacity-70",
				)}
			>
				{status === "loading" ? (
					<Spinner className="h-4 w-4" />
				) : (
					<SendIcon className="h-4 w-4" />
				)}
				{status === "loading" ? "A enviar…" : "Enviar mensagem"}
			</button>
		</form>
	);
}
