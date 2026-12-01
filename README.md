# The Monarch Advisors

Independent strategy & executive advisory website built with TanStack Start, React, Tailwind CSS v4, and Framer Motion.

## Routes

- `/` — Flagship landing page with hero, firm thesis, advisory practices, background video ethos section, approach, selected mandates, fit, executive perspectives, FAQ, and contact CTA
- `/about` — Firm operating principles, Managing Partners, and global offices
- `/services` — Core advisory practices, deliverables, and engagement models
- `/work` — Filterable archive of client mandates and executive perspectives
- `/contact` — Confidential inquiry form and direct office contact details

## Development

```sh
npm install --legacy-peer-deps
npm run dev
```

## Build & Verification

```sh
npm run lint
npm run test
npm run build
```

## Vercel Deployment

Configured via `vercel.json` using Nitro's `vercel` preset (`NITRO_PRESET=vercel npm run build` -> `.vercel/output`).
