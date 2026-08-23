export const SITE_URL = "https://papirosautentico.com";

export const COMPANY = {
	name: "Papiros Autêntico",
	tagline: "Autêntico",
	letterTitle: "Carta de apresentação",
	date: "Maio | 2026",
	thankYou: "Muito obrigado",
};

export const LETTER_URL =
	"https://res.cloudinary.com/u5znxqc5/image/upload/v1787506705/Carta_de_Apresentac%CC%A7a%CC%83o_Papiros_iaduh1.pdf";

// TODO: substituir por uma fotografia própria, se preferir
export const HERO_IMAGE = "/images/hero.jpg";

export const DEVELOPER = {
	name: "LouAntonio",
	url: "https://louantonio-me.vercel.app",
};

export const CONTACT = {
	phone: "+244 930 227 193",
	phoneHref: "tel:+244930227193",
	whatsapp: "https://wa.me/244930227193",
	email: "geralpapiros@gmail.com",
	emailHref: "mailto:geralpapiros@gmail.com",
	tagline: "Visite-nos para um atendimento personalizado",
};

export const NAV = [
	{ href: "/", label: "Início" },
	{ href: "/sobre", label: "Sobre" },
	{ href: "/servicos", label: "Serviços" },
	{ href: "/portfolio", label: "Portfólio" },
	{ href: "/contacto", label: "Contactos" },
];

export const INTRO =
	"A Papiros Autêntico é uma empresa especializada nas áreas de comércio e prestação de serviços, dedicada a fornecer soluções de elevada qualidade para diversos sectores de actividade. Assente num forte compromisso com a excelência, a empresa pauta a sua actuação pela eficiência, profissionalismo e fiabilidade, assegurando produtos e serviços que respondem de forma eficaz às exigências e necessidades do mercado.";

export const MISSION =
	"Fornecer soluções de excelência nas áreas de comércio e prestação de serviços, através de produtos e serviços de elevada qualidade, contribuindo para o crescimento e sucesso dos nossos clientes, com profissionalismo, eficiência e compromisso contínuo com a satisfação do mercado.";

export const VISION =
	"Ser uma referência no sector do comércio e prestação de serviços, destacando-se pela inovação, confiança, qualidade e capacidade de oferecer soluções sustentáveis e competitivas, tanto a nível nacional como internacional.";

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
		code: "AUD",
		title: "Audiovisual",
		description: "Comunicação e imagem para marcas, eventos e equipas.",
		icon: "camera",
		items: [
			"Serviços gráficos e fotografia",
			"Vídeos",
			"Account",
			"Design",
			"Comunicação e branding",
		],
	},
	{
		code: "TRN",
		title: "Transporte",
		description:
			"Mobilidade segura, confortável e pontual para pessoas e empresas.",
		icon: "van",
		items: ["Aluguer de viaturas", "Serviço de transfer"],
	},
	{
		code: "AMB",
		title: "Ambiente",
		description: "Cuidado com os espaços e com o meio urbano.",
		icon: "leaf",
		items: [
			"Jardinagem",
			"Paisagismo",
			"Limpeza e desinfestação",
			"Recolha de resíduos urbanos",
		],
	},
	{
		code: "MAN",
		title: "Manutenção",
		description:
			"Operação contínua para os seus equipamentos e instalações.",
		icon: "wrench",
		items: [
			"Veículos automóveis",
			"Geradores",
			"Ar condicionado",
			"Canalização",
		],
	},
	{
		code: "COM",
		title: "Comércio",
		description:
			"Materiais e bens essenciais, compra e venda com garantia.",
		icon: "tag",
		items: [
			"Venda de material electrónico",
			"Venda de material de escritório",
			"Compra e venda de viaturas",
		],
	},
	{
		code: "SEG",
		title: "Segurança",
		description: "Proteção de pessoas, património e espaços.",
		icon: "shield",
		items: ["CCTV", "GPS", "Cerca elétrica"],
	},
	{
		code: "ENG",
		title: "Engenharia de Software",
		description:
			"Arquitetura e desenvolvimento de soluções digitais sob medida.",
		icon: "code",
		items: [
			"Desenvolvimento web, mobile e desktop",
			"APIs e integração de sistemas",
			"Automação de processos",
			"Soluções com Inteligência Artificial",
		],
	},
	{
		code: "GES",
		title: "Gestão",
		description: "Operação e administração orientadas a resultados.",
		icon: "grid",
		items: [
			"Gestão de frota",
			"Logística & procurement",
			"Administração e consultoria",
		],
	},
];

export type Value = {
	icon: "star" | "check" | "scales" | "zap" | "bulb" | "shield";
	title: string;
	text: string;
};

export const VALUES: Value[] = [
	{
		icon: "star",
		title: "Excelência",
		text: "Actuar com elevados padrões de qualidade em todos os serviços e produtos oferecidos.",
	},
	{
		icon: "check",
		title: "Compromisso",
		text: "Honrar os compromissos assumidos com clientes, parceiros e colaboradores.",
	},
	{
		icon: "scales",
		title: "Integridade",
		text: "Conduzir as actividades com ética, transparência e responsabilidade.",
	},
	{
		icon: "zap",
		title: "Eficiência",
		text: "Garantir soluções rápidas, eficazes e orientadas para resultados.",
	},
	{
		icon: "bulb",
		title: "Inovação",
		text: "Procurar continuamente novas soluções e melhorias para responder às exigências do mercado.",
	},
	{
		icon: "shield",
		title: "Confiança",
		text: "Construir relações sólidas e duradouras baseadas na credibilidade e no respeito mútuo.",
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

export const PORTFOLIO: Plate[] = [
	{
		code: "AUD",
		area: "Audiovisual",
		title: "Identidade visual e campanhas",
		description:
			"Branding, fotografia e produção de vídeo para comunicar marcas com clareza e carácter.",
		tags: ["Branding", "Fotografia", "Vídeo"],
		pattern: 0,
	},
	{
		code: "TRN",
		area: "Transporte",
		title: "Mobilidade para empresas",
		description:
			"Aluguer de viaturas e serviço de transfer para eventos, equipas e logística diária.",
		tags: ["Aluguer", "Transfer", "Eventos"],
		pattern: 1,
	},
	{
		code: "AMB",
		area: "Ambiente",
		title: "Espaços verdes e urbanos",
		description:
			"Jardinagem, paisagismo e gestão de resíduos para manter espaços limpos e bem cuidados.",
		tags: ["Jardinagem", "Paisagismo", "Resíduos"],
		pattern: 2,
	},
	{
		code: "MAN",
		area: "Manutenção",
		title: "Equipamentos sempre a operar",
		description:
			"Manutenção de viaturas, geradores, ar condicionado e canalização, com resposta rápida.",
		tags: ["Viaturas", "Geradores", "AVAC"],
		pattern: 3,
	},
	{
		code: "COM",
		area: "Comércio",
		title: "Materiais e bens essenciais",
		description:
			"Material electrónico e de escritório, além de compra e venda de viaturas com garantia.",
		tags: ["Electrónica", "Escritório", "Viaturas"],
		pattern: 4,
	},
	{
		code: "SEG",
		area: "Segurança",
		title: "Proteção completa",
		description:
			"Videovigilância, localização por GPS e cercas elétricas para proteger pessoas e património.",
		tags: ["CCTV", "GPS", "Cerca elétrica"],
		pattern: 5,
	},
];
