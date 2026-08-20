"use client";

import { useState, type FormEvent } from "react";
import { CONTACT, SERVICE_AREAS } from "@/lib/data";

const inputClass =
	"w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-teal focus:outline-none";

export function ContactForm() {
	const [form, setForm] = useState({
		name: "",
		contact: "",
		service: SERVICE_AREAS[0].title,
		message: "",
	});

	function handleChange(field: keyof typeof form, value: string) {
		setForm((prev) => ({ ...prev, [field]: value }));
	}

	function buildMessage() {
		return [
			`Olá, Papiros Autêntico!`,
			`Meu nome é ${form.name || "—"}.`,
			`Contacto: ${form.contact || "—"}.`,
			`Interesse em: ${form.service}.`,
			form.message ? `Mensagem: ${form.message}` : "",
		]
			.filter(Boolean)
			.join("\n");
	}

	function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		window.open(
			`${CONTACT.whatsapp}?text=${encodeURIComponent(buildMessage())}`,
			"_blank",
			"noopener,noreferrer",
		);
	}

	return (
		<form onSubmit={onSubmit} className="space-y-5">
			<div className="grid gap-5 sm:grid-cols-2">
				<div>
					<label
						htmlFor="cf-name"
						className="mb-2 block text-sm font-semibold text-ink"
					>
						Nome
					</label>
					<input
						id="cf-name"
						type="text"
						required
						placeholder="O seu nome"
						className={inputClass}
						value={form.name}
						onChange={(e) => handleChange("name", e.target.value)}
					/>
				</div>
				<div>
					<label
						htmlFor="cf-contact"
						className="mb-2 block text-sm font-semibold text-ink"
					>
						Email ou telefone
					</label>
					<input
						id="cf-contact"
						type="text"
						required
						placeholder="Como lhe responder"
						className={inputClass}
						value={form.contact}
						onChange={(e) =>
							handleChange("contact", e.target.value)
						}
					/>
				</div>
			</div>

			<div>
				<label
					htmlFor="cf-service"
					className="mb-2 block text-sm font-semibold text-ink"
				>
					Área de interesse
				</label>
				<select
					id="cf-service"
					className={inputClass}
					value={form.service}
					onChange={(e) => handleChange("service", e.target.value)}
				>
					{SERVICE_AREAS.map((area) => (
						<option key={area.code} value={area.title}>
							{area.title}
						</option>
					))}
				</select>
			</div>

			<div>
				<label
					htmlFor="cf-message"
					className="mb-2 block text-sm font-semibold text-ink"
				>
					Mensagem
				</label>
				<textarea
					id="cf-message"
					rows={4}
					placeholder="Conte-nos o que precisa"
					className={inputClass}
					value={form.message}
					onChange={(e) => handleChange("message", e.target.value)}
				/>
			</div>

			<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
				<button
					type="submit"
					className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
				>
					Enviar para {CONTACT.phone}
				</button>
				<a
					href={`${CONTACT.emailHref}?subject=${encodeURIComponent(
						`Pedido de orçamento -${form.service}`,
					)}&body=${encodeURIComponent(buildMessage())}`}
					className="text-center text-sm font-semibold text-teal transition-colors hover:text-ink"
				>
					ou enviar por email
				</a>
			</div>
		</form>
	);
}
