# Papiros Autêntico

Website institucional da **Papiros Autêntico**, empresa angolana de comércio e prestação de serviços, com atuação em oito áreas: audiovisual, transporte, ambiente, manutenção, comércio, segurança, gestão e engenharia de software.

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
├── page.tsx              # Página inicial (hero, missão/visão, áreas, valores, CTA)
├── not-found.tsx         # Página 404
├── robots.ts             # robots.txt gerado
├── sitemap.ts            # sitemap.xml gerado
├── opengraph-image.tsx   # Imagem de partilha (OG/Twitter) gerada dinamicamente
├── sobre/                # Sobre — apresentação, missão/visão e valores
├── servicos/             # Serviços — as oito áreas de atuação
├── portfolio/            # Portfólio — pranchas com filtro por área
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
- `CONTACT` — telefone, WhatsApp e e-mail
- `SITE_URL` — domínio público do site (usado no SEO)
- `HERO_IMAGE` — caminho da imagem do hero (placeholder) · `LETTER_URL` — PDF da carta de apresentação hospedado no Cloudinary
- `SERVICE_AREAS` — as oito áreas de atuação
- `VALUES` — os seis valores da empresa
- `PORTFOLIO` — pranchas do portfólio

## SEO

- `metadata` global e por página (title, description, canonical)
- `robots.txt` e `sitemap.xml` gerados automaticamente
- `opengraph-image.tsx` — imagem de partilha (1200×630) gerada dinamicamente com a identidade da marca
- JSON-LD (`Organization`) na página inicial
- Página 404 marcada com `noindex`

## Deploy

O projeto está preparado para deploy na [Vercel](https://vercel.com). Configure a variável de ambiente `RESEND_API_KEY` (e as demais do formulário) no painel do projeto, caso pretenda usar o envio de mensagens em produção.

## Créditos

Desenvolvido por [LouAntonio](https://louantonio-me.vercel.app).
