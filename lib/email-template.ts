type ContactEmailData = {
	name: string;
	email: string;
	phone: string;
	subject: string;
	message: string;
};

const BRAND = {
	ink: "#003f46",
	inkSoft: "#0e4f57",
	teal: "#00877c",
	mint: "#d9f0ea",
	paper: "#f3faf8",
	brass: "#c9a227",
	hairline: "rgba(0,63,70,0.12)",
};

function field(label: string, value: string) {
	const safe = value || "—";
	return `
		<tr>
			<td style="padding:14px 0;border-bottom:1px solid ${BRAND.hairline};">
				<div style="font-family:'Courier New',monospace;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${BRAND.teal};margin-bottom:4px;">${label}</div>
				<div style="font-family:Georgia,'Times New Roman',serif;font-size:16px;color:${BRAND.ink};line-height:1.5;white-space:pre-wrap;">${safe}</div>
			</td>
		</tr>
	`;
}

export function buildContactEmailHtml(data: ContactEmailData): string {
	return `
		<table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:${BRAND.paper};padding:32px 16px;">
			<tr>
				<td align="center">
					<table width="600" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;max-width:600px;border-collapse:collapse;">
						<tr>
							<td style="background:${BRAND.ink};padding:28px 32px;border-radius:14px 14px 0 0;">
								<div style="font-family:Georgia,'Times New Roman',serif;font-size:24px;letter-spacing:0.3px;color:#ffffff;">Papiros Autêntico</div>
								<div style="width:44px;height:3px;background:${BRAND.brass};margin-top:10px;border-radius:2px;"></div>
							</td>
						</tr>
						<tr>
							<td style="background:#ffffff;padding:32px;border-left:1px solid ${BRAND.hairline};border-right:1px solid ${BRAND.hairline};">
								<h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:600;color:${BRAND.ink};">Novo pedido pelo site</h1>
								<p style="margin:6px 0 22px;font-family:Helvetica,Arial,sans-serif;font-size:14px;color:${BRAND.inkSoft};">
									Uma pessoa enviou uma mensagem através do formulário de contacto.
								</p>
								<table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:collapse;">
									${field("Nome", data.name)}
									${field("Email", data.email)}
									${field("Telefone", data.phone)}
									${field("Assunto", data.subject)}
									${field("Mensagem", data.message)}
								</table>
							</td>
						</tr>
						<tr>
							<td style="background:${BRAND.paper};padding:22px 32px;border:1px solid ${BRAND.hairline};border-radius:0 0 14px 14px;font-family:Helvetica,Arial,sans-serif;font-size:12px;color:${BRAND.inkSoft};">
								Papiros Autêntico &middot; +244 930 227 193 &middot; geralpapiros@gmail.com
							</td>
						</tr>
					</table>
				</td>
			</tr>
		</table>
	`;
}
