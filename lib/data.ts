export const SITE_URL = "https://vectislawfirm.com";

export const COMPANY = {
	name: "Vectis Law",
	tagline: "Leveraging complex transactions.",
	letterTitle: "Carta de apresentação",
	date: "Maio | 2026",
	thankYou: "Muito obrigado",
};

export const LETTER_URL =
	"https://res.cloudinary.com/u5znxqc5/image/upload/v1787506705/Carta_de_Apresentac%CC%A7a%CC%83o_Papiros_iaduh1.pdf";

export const HERO_IMAGE = "/images/hero.jpg";

export const DEVELOPER = {
	name: "LouAntonio",
	url: "https://louantonio-me.vercel.app",
};

export const CONTACT = {
	phone: "+244 923 595 714",
	phoneHref: "tel:+244923595714",
	whatsapp: "https://wa.me/244923595714",
	email: "soniabaiao@gmail.com",
	emailHref: "mailto:soniabaiao@gmail.com",
	address:
		"Rua Lacerda Pintor n.º 5, Bairro Coqueiros, Ingombota, Luanda, Angola",
	tagline: "Assessoria jurídica estratégica em Angola",
};

export const NAV = [
	{ href: "/", label: "Início" },
	{ href: "/sobre", label: "Sobre" },
	{ href: "/servicos", label: "Áreas de Actuação" },
	{ href: "/contacto", label: "Contactos" },
];

export const HOME_INTRO =
	"Assessoria jurídica estratégica para investimentos e operações complexas em Angola, e apoio contínuo às áreas operacionais das empresas, como o seu departamento jurídico externo.";

export const INTRO =
	"A Vectis Law nasce de 19 anos de experiência no aconselhamento a grupos multinacionais e organizações orientadas para o investimento em Angola. O nome vem do latim vectis, «alavanca»: um ponto de apoio sólido que permite mover operações de grande dimensão com precisão. É esse o papel que queremos ter junto dos nossos clientes, estruturando e negociando operações complexas de forma segura e eficiente.";

export const MISSION =
	"Prestar assessoria jurídica rigorosa e pragmática a investidores, empresas e grupos que operam em Angola, transformando operações complexas em decisões seguras. Acompanhamos cada cliente com proximidade, independência e sentido de negócio, para que o direito seja um instrumento de crescimento e não um obstáculo.";

export const VISION =
	"Ser uma referência em Angola na assessoria jurídica a operações de investimento, fusões e aquisições e financiamento de projectos, reconhecida pela confiança, pela qualidade técnica e pela capacidade de aliar o rigor jurídico à visão estratégica do negócio.";

export type ServiceArea = {
	code: string;
	title: string;
	description: string;
	items: string[];
	icon:
		| "camera"
		| "van"
		| "leaf"
		| "wrench"
		| "tag"
		| "shield"
		| "grid"
		| "code";
};

export const SERVICE_AREAS: ServiceArea[] = [
	{
		code: "OPS",
		title: "Apoio jurídico às áreas operacionais (outsourcing)",
		description:
			"Acompanhamento jurídico contínuo às funções operacionais das empresas, em regime de departamento jurídico externo.",
		icon: "grid",
		items: [],
	},
	{
		code: "MNA",
		title: "Fusões e Aquisições (M&A)",
		description:
			"Due diligence, contratos de compra e venda de participações, acordos parassociais e reorganizações societárias.",
		icon: "tag",
		items: [],
	},
	{
		code: "PRF",
		title: "Financiamento de Projectos",
		description:
			"Estruturação e negociação de contratos, garantias e documentação de financiamento, com foco na bancabilidade.",
		icon: "wrench",
		items: [],
	},
	{
		code: "SOC",
		title: "Direito Societário e Comercial",
		description:
			"Constituição e reestruturação de sociedades, joint ventures, contratos comerciais, de construção, de operação e manutenção e de fornecimento.",
		icon: "grid",
		items: [],
	},
	{
		code: "GOV",
		title: "Governação Societária e Compliance",
		description:
			"Modelos de governação, políticas internas, gestão de risco e assuntos regulatórios.",
		icon: "shield",
		items: [],
	},
	{
		code: "INV",
		title: "Investimento Privado e Estrangeiro",
		description:
			"Enquadramento e acompanhamento de projectos de investimento junto das entidades competentes, incluindo a entrada de investidores estrangeiros em Angola.",
		icon: "van",
		items: [],
	},
	{
		code: "NRG",
		title: "Energia, Petróleo & Gás e Infra-Estruturas",
		description:
			"Apoio jurídico ao desenvolvimento, financiamento e execução de projectos.",
		icon: "wrench",
		items: [],
	},
	{
		code: "IMB",
		title: "Direito Imobiliário",
		description:
			"Aquisição, regularização e registo de activos imobiliários.",
		icon: "tag",
		items: [],
	},
	{
		code: "RES",
		title: "Reestruturação Financeira, Contratação Pública e Direito Fiscal e Administrativo",
		description:
			"Reestruturação financeira, contratação pública, direito fiscal e administrativo.",
		icon: "code",
		items: [],
	},
];

export type Value = {
	icon: "star" | "check" | "scales" | "zap" | "bulb" | "shield";
	title: string;
	text: string;
};

export const VALUES: Value[] = [
	{
		icon: "scales",
		title: "Rigor técnico",
		text: "Cada parecer, contrato e estrutura é trabalhado com profundidade e atenção ao detalhe.",
	},
	{
		icon: "bulb",
		title: "Visão de negócio",
		text: "Soluções jurídicas pensadas para os objectivos comerciais do cliente.",
	},
	{
		icon: "shield",
		title: "Independência e ética profissional",
		text: "Exercício da advocacia de acordo com o Estatuto da Ordem dos Advogados de Angola.",
	},
	{
		icon: "check",
		title: "Confidencialidade",
		text: "Sigilo absoluto sobre toda a informação e documentação que nos é confiada.",
	},
	{
		icon: "zap",
		title: "Clareza e proximidade",
		text: "Linguagem simples, comunicação directa e disponibilidade para decidir em tempo útil.",
	},
];

export type Plate = {
	code: string;
	area: string;
	title: string;
	description: string;
	tags: string[];
	pattern: number;
};

export const PORTFOLIO: Plate[] = [];

export const OFFICE =
	"A Vectis Law nasce de 19 anos de experiência no aconselhamento a grupos multinacionais e organizações orientadas para o investimento em Angola. O nome vem do latim vectis, «alavanca»: um ponto de apoio sólido que permite mover operações de grande dimensão com precisão. É esse o papel que queremos ter junto dos nossos clientes, estruturando e negociando operações complexas de forma segura e eficiente.";

export const EXTERNAL_DEPARTMENT_INTRO =
	"Para além das operações de maior complexidade, a Vectis Law presta apoio e acompanhamento jurídico contínuo às áreas operacionais das empresas em Angola, funcionando como o seu departamento jurídico em regime de outsourcing. Integramo-nos na rotina da empresa, respondemos às necessidades do dia-a-dia de cada área e antecipamos os riscos antes de se tornarem litígios, com um interlocutor único e custos previsíveis através de avenças mensais.";

export type BreakdownItem = {
	label: string;
	text: string;
};

export const EXTERNAL_DEPARTMENT_AREAS: BreakdownItem[] = [
	{
		label: "Administrativo",
		text: "licenciamento, autorizações e relação com as entidades públicas e reguladoras.",
	},
	{
		label: "Civil e comercial",
		text: "contratos, cobranças, relações com clientes e fornecedores e resolução de litígios.",
	},
	{
		label: "Laboral",
		text: "contratos de trabalho, regulamentos internos, procedimentos disciplinares e contencioso laboral.",
	},
	{
		label: "Fiscal",
		text: "enquadramento e consultoria fiscal, relação com a administração tributária e contencioso tributário.",
	},
	{
		label: "Societário",
		text: "actas, deliberações, registos e secretariado societário.",
	},
	{
		label: "Imobiliário",
		text: "arrendamentos, aquisição, regularização e registo de imóveis.",
	},
	{
		label: "Compliance e protecção de dados",
		text: "políticas internas, prevenção de riscos e conformidade regulatória.",
	},
];

export const FOREIGN_INVESTMENT_INTRO =
	"Acompanhamos investidores estrangeiros e grupos internacionais que pretendem entrar, operar ou reestruturar a sua presença em Angola, desde a primeira análise de viabilidade jurídica até à operação corrente da empresa.";

export const FOREIGN_INVESTMENT_ITEMS: BreakdownItem[] = [
	{
		label: "Entrada no mercado",
		text: "escolha da estrutura jurídica (sociedade, sucursal ou parceria), constituição da entidade e licenciamento.",
	},
	{
		label: "Investimento privado",
		text: "enquadramento, registo e acompanhamento do projecto junto das entidades competentes, incluindo incentivos e benefícios aplicáveis.",
	},
	{
		label: "Parcerias e joint ventures",
		text: "negociação e documentação com parceiros locais e acordos parassociais.",
	},
	{
		label: "Operação e repatriamento",
		text: "enquadramento cambial e fiscal dos fluxos de capitais, dividendos e prestações de serviços entre Angola e o exterior.",
	},
	{
		label: "Pessoas e instalação",
		text: "contratação de trabalhadores, vistos e autorizações de trabalho para expatriados.",
	},
	{
		label: "Coordenação internacional",
		text: "articulação com os advogados e consultores das casas-mãe, incluindo, quando necessário, nos Emirados Árabes Unidos.",
	},
];

export const SONIA_PARAGRAPHS = [
	"Sónia Baião é advogada, inscrita na Ordem dos Advogados de Angola, e consultora jurídica sénior, com 19 anos de experiência em cargos executivos nas áreas de direito societário, imobiliário, fusões e aquisições, private equity, financiamento de projectos e reestruturação financeira.",
	"Até Junho de 2026 liderou a função jurídica e de assuntos corporativos de um grupo de investimento com projectos nos sectores da energia, das infra-estruturas, das águas e da indústria, em operações que representaram investimentos superiores a mil milhões de dólares norte-americanos. Antes disso, durante 16 anos, criou de raiz e dirigiu o departamento jurídico de um dos maiores grupos industriais e imobiliários presentes em Angola, acompanhando joint ventures, aquisições, projectos de investimento privado e a regularização de um vasto património imobiliário.",
	"É reconhecida pela capacidade de aliar uma sólida experiência jurídica a uma visão estratégica de negócio, e tem uma relação de longa data com investidores, instituições financeiras, entidades reguladoras e autoridades governamentais. É licenciada e mestre em Direito pela Faculdade de Direito da Universidade de Coimbra e trabalha em português e inglês.",
];

export const HOW_WE_WORK = [
	"Acompanhamento directo: cada assunto é conduzido pessoalmente pela advogada responsável.",
	"Orçamento prévio: honorários transparentes, apresentados por escrito antes do início dos trabalhos.",
	"Sigilo profissional e responsabilidade: o aconselhamento é prestado por advogada inscrita na Ordem dos Advogados de Angola, com sujeição ao sigilo profissional e ao Estatuto da Ordem.",
	"Foco no objectivo: compreender primeiro o negócio do cliente e só depois desenhar a solução jurídica.",
];
