# QUBE Ventures Limited — Official Website

Next.js 15 · TypeScript · Tailwind CSS 4 · Framer Motion. Deploys to Vercel with no extra configuration.

## Edit content
Everything lives in `src/content/site.ts`: ventures and their status, C.A.R.E. features, research areas, recognition, founders, news articles, partnership pathways, email and social links.

- **Venture status:** set `status` to `"Active"`, `"In development"` or `"Planned"`.
- **Photos & video:** put files in `public/media/` and set the path in `MEDIA` (e.g. `careImage: "/media/care-hero.jpg"`). Empty slots show a clearly labelled placeholder.
- **Founder portraits:** placeholders are shown until portraits are added.
- **Email & socials:** fill `SITE.email` and `SITE.socials`. Empty values are hidden.

## Contact form
`/api/contact` validates input, blocks bots (honeypot + rate limit) and forwards messages. Set **one** of these in Vercel → Settings → Environment Variables (see `.env.example`):
- `CONTACT_WEBHOOK_URL` (Formspree, Make, Zapier, Slack…), or
- `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (+ optional `CONTACT_FROM_EMAIL`).

Until one is set, the form tells visitors the inbox is being set up. Also set `NEXT_PUBLIC_SITE_URL` to the live domain for SEO.

## Commands
```
npm install
npm run dev        # local development
npm run lint
npm run typecheck
npm run build
```
