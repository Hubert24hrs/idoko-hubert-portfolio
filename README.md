# idokohubert.com

Portfolio of Idoko Hubert: AI & ML engineer, full-stack developer and founder of Faberon Group Technologies.

Built with Next.js 16 (App Router), React 19 and TypeScript, deployed on Vercel.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Hero, work sorted into tech stack folders, capabilities, process |
| `/projects` | Every project sorted by tech stack: interactive folders, then a list grouped by stack (`#flutter`, `#react-native`, `#nextjs`, `#web`) |
| `/projects/[slug]` | Case study for one project |
| `/about` | Bio, experience and skills |
| `/contact` | Contact form and direct channels |
| `/blog` | Posts from the CMS (needs the database) |
| `/admin` | CMS for projects, posts, certifications, testimonials and messages |

## Content

- **Projects** live in [`src/data/portfolio-data.json`](src/data/portfolio-data.json) when no database is configured, or in Postgres through the admin CMS when `DATABASE_URL` is set. Fields are typed in [`src/lib/projects.ts`](src/lib/projects.ts).
  - `stacks` files a project into tech stack folders (`flutter`, `react-native`, `nextjs`, `web`; see `STACKS`). When missing it is inferred from `technologies`.
  - `category` is one of `ai`, `mobile`, `fullstack`, `data`; `alsoIn` lists extra categories.
  - `status` is `live`, `coming-soon` or `in-development`.
  - `todo` records facts still missing. It is never rendered.
- **Site-wide copy** (name, years of experience, links, stats, capabilities) lives in [`src/lib/site.ts`](src/lib/site.ts).

## Design

Design tokens are CSS variables in [`src/app/globals.css`](src/app/globals.css). The site is dark by default with a light theme on `[data-theme="light"]`; the choice is saved in `localStorage` and applied before first paint. Fonts (Space Grotesk and Inter) are self-hosted through `next/font`. Motion is subtle and switched off for people who prefer reduced motion.

## Running locally

```bash
npm ci
cp .env.example .env.local   # fill in what you need; the public site runs without any of it
npm run dev
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run lint` | ESLint |
| `npm run hash-password` | Create the bcrypt hash for `ADMIN_PASSWORD_HASH` |

## Environment

See [`.env.example`](.env.example). Without `DATABASE_URL` the site reads from the JSON file, the contact form answers 503 and offers email instead, and the blog is empty. The admin login needs `AUTH_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`.
