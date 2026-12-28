# Portfolio — Next.js 16 + React 19 + Docker

Personal developer portfolio built with the requested full-stack architecture:

| Technology | Version | Purpose |
| --- | --- | --- |
| **Next.js** | `16.0.1` | React framework with App Router & standalone output |
| **React** | `19.2.0` | UI component library |
| **Tailwind CSS** | `4.x` | CSS-first utility design system (`@tailwindcss/postcss`) |
| **SASS** | Latest | Modular SCSS mixins, variables, timeline geometry, and shimmer effects |
| **Lottie** | Latest | Lightweight SVG vector animations (`lottie-web`) with reduced-motion support |
| **Nodemailer** | Latest | Server-side SMTP email delivery via `/api/contact` |
| **Axios** | Latest | Typed HTTP client (`src/lib/apiClient.ts`) with cancellation and error normalization |
| **Docker** | Multi-stage | Alpine production image with `pnpm` lockfile caching and `/api/health` check |

## Getting Started (pnpm)

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Open `http://localhost:3000`.

## Environment Variables

Configure `.env` (see `.env.example`) for live SMTP delivery through Nodemailer:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
- `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`
- `NEXT_PUBLIC_SITE_URL`

> When SMTP credentials are omitted locally, `POST /api/contact` validates the submission and responds in `preview` mode so you can test the end-to-end Axios + Lottie flow immediately.

## Scripts

- `pnpm dev` — Start development server
- `pnpm build` — Build production Next.js standalone bundle
- `pnpm start` — Run production server
- `pnpm lint` — Run ESLint
- `pnpm typecheck` — Run TypeScript compiler check

## Docker

```bash
docker compose up --build -d
```

Or build/run directly:

```bash
docker build -t portfolio:latest .
docker run -p 3000:3000 --env-file .env portfolio:latest
```

## Customization

Edit `src/data/portfolio.ts` to update your bio, social links, projects, experience timeline, and tech stack cards.
