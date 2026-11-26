# Vectis Law

Website institucional da **Vectis Law**, sociedade de advogados focada em assessoria jurídica estratégica para investimentos e operações complexas em Angola.

Construído com [Next.js](https://nextjs.org) (App Router), React e Tailwind CSS, com uma identidade visual própria — o tema _"documento autêntico"_ — assente numa paleta de cores ink/teal/mint/paper/brass e nas tipografias Fraunces, Archivo e Space Mono.

## Stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (configuração via `@theme` em `app/globals.css`)
- **Resend** — envio do formulário de contacto
- **Vercel Analytics** — medição de tráfego
- **ESLint 9** + **Prettier** — lint e formatação

## Estrutura

```
app/
├── layout.tsx            # Layout raiz (Header/Footer, fontes, metadata/SEO global)
├── page.tsx              # Página inicial (hero, escritório, missão/visão, valores, CTA)
├── not-found.tsx         # Página 404
├── robots.ts             # robots.txt gerado
├── sitemap.ts            # sitemap.xml gerado
├── opengraph-image.tsx   # Imagem de partilha (OG/Twitter) gerada dinamicamente
├── sobre/                # Sobre — escritório, Sónia Baião, missão/visão, valores
├── servicos/             # Áreas de actuação — departamento externo, investimento, prática
├── contacto/             # Contactos — canais + formulário
├── api/contact/          # API Route (POST) que envia mensagens via Resend
└── components/           # Componentes reutilizáveis (Reveal, SectionHeading, etc.)
lib/
├── data.ts               # Conteúdo central (empresa, contactos, áreas, valores, portfólio)
├── email-template.ts     # Template HTML do e-mail de contacto
└── cn.ts                 # Utilitário de junção de classes
public/images/            # Logotipos, ícone e imagem do hero
```

## Começar a desenvolver

Pré-requisitos: Node.js (versão compatível com Next.js 16).

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). As alterações nos ficheiros refletem-se automaticamente (HMR).

## Scripts

| Comando                | Descrição                                        |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Inicia o servidor de desenvolvimento             |
| `npm run build`        | Gera a build de produção                         |
| `npm run start`        | Serve a build de produção                        |
| `npm run lint`         | Executa o ESLint                                 |
| `npm run lint:fix`     | Executa o ESLint e corrige problemas automáticos |
| `npm run type-check`   | Verificação de tipos (TypeScript)                |
| `npm run format`       | Formata todos os ficheiros com Prettier          |
| `npm run format:check` | Verifica se tudo está formatado                  |
| `npm run cipipe`       | Pipeline CI: lint + type-check + format + build  |

> O `cipipe` deve estar verde antes de qualquer commit — é o mesmo conjunto de verificações usado na CI (`.github/workflows/ci.yml`).

## Configuração do formulário de contacto

O envio de mensagens usa a **Resend**. Crie um ficheiro `.env` na raiz do projeto (ver `.env.example` se existir) com:

```env
RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_FROM=Onboarding <onboarding@resend.dev>
RESEND_TO=destinatario@dominio.com
```

Sem estas variáveis, o formulário continua visível mas apresenta uma mensagem de erro ao enviar.

## Conteúdo e dados

Todo o conteúdo editorial (empresa, contactos, áreas de atuação, valores e pranchas do portfólio) está centralizado em `lib/data.ts` — edite este ficheiro para atualizar textos sem mexer nos componentes.

Principais constantes:

- `COMPANY` — nome e detalhes da marca
- `CONTACT` — telefone, WhatsApp, e-mail e morada
- `SITE_URL` — domínio público do site (usado no SEO)
- `SERVICE_AREAS` — as áreas de actuação
- `VALUES` — os valores da empresa
- `EXTERNAL_DEPARTMENT_AREAS`, `FOREIGN_INVESTMENT_ITEMS`, `SONIA_PARAGRAPHS`, `HOW_WE_WORK` — conteúdo institucional

## SEO

- `metadata` global e por página (title, description, canonical)
- `robots.txt` e `sitemap.xml` gerados automaticamente
- `opengraph-image.tsx` — imagem de partilha (1200×630) gerada dinamicamente com a identidade da marca
- JSON-LD (`Organization`) na página inicial
- Página 404 marcada com `noindex`

## Analytics

O Vercel Web Analytics já está integrado em `app/layout.tsx` (`<Analytics />` de `@vercel/analytics/next`) e não requer variáveis de ambiente.

Para activar a recolha de dados:

1. No painel da [Vercel](https://vercel.com), abra o projeto e vá a **Analytics**.
2. Clique em **Enable**.
3. Faça deploy (`vercel --prod` ou push para a branch de produção).

Alternativamente, com a Vercel CLI autenticada e o projeto ligado:

```bash
vercel project web-analytics enable
```

Os dados passam a aparecer no separador **Analytics** após o deploy. Em desenvolvimento (`NODE_ENV` diferente de `production`) o componente corre em modo debug e não envia eventos.

## Deploy

O projeto está preparado para deploy na [Vercel](https://vercel.com). Configure a variável de ambiente `RESEND_API_KEY` (e as demais do formulário) no painel do projeto, caso pretenda usar o envio de mensagens em produção.

## Créditos

Desenvolvido por [LouAntonio](https://louantonio-me.vercel.app).
