import { Resend } from "resend";
import { NextResponse } from "next/server";
import { buildContactEmailHtml } from "@/lib/email-template";

function escapeHtml(value: string): string {
	return value.replace(
		/[&<>"']/g,
		(char) =>
			({
				"&": "&amp;",
				"<": "&lt;",
				">": "&gt;",
				'"': "&quot;",
				"'": "&#39;",
			})[char] ?? char,
	);
}

export async function POST(request: Request) {
	let body: {
		name?: string;
		email?: string;
		phone?: string;
		subject?: string;
		message?: string;
	};
	try {
		body = await request.json();
	} catch {
		return NextResponse.json(
			{ error: "Pedido inválido." },
			{ status: 400 },
		);
	}

	const name = body.name?.trim() ?? "";
	const email = body.email?.trim() ?? "";
	const phone = body.phone?.trim() ?? "";
	const subject = body.subject?.trim() ?? "";
	const message = body.message?.trim() ?? "";

	if (!name || !email || !message) {
		return NextResponse.json(
			{ error: "Nome, email e mensagem são obrigatórios." },
			{ status: 400 },
		);
	}

	const apiKey = process.env.RESEND_API_KEY;
	const from = process.env.RESEND_FROM;
	const to = process.env.RESEND_TO;

	if (!apiKey || !from || !to) {
		return NextResponse.json(
			{ error: "Configuração de envio ausente." },
			{ status: 500 },
		);
	}

	const resend = new Resend(apiKey);

	const html = buildContactEmailHtml({
		name: escapeHtml(name),
		email: escapeHtml(email),
		phone: escapeHtml(phone),
		subject: escapeHtml(subject),
		message: escapeHtml(message),
	});

	const { error } = await resend.emails.send({
		from,
		to: [to],
		replyTo: email,
		subject: `Contacto pelo site - ${subject || "Pedido de contacto"}`,
		html,
	});

	if (error) {
		return NextResponse.json(
			{ error: "Falha ao enviar a mensagem. Tente novamente." },
			{ status: 500 },
		);
	}

	return NextResponse.json({ ok: true });
}
