# Prasidhika Shakya — Digital Marketing Strategist

Responsive portfolio website built with Next.js App Router, React, and TypeScript. It includes Home, About, Services, Blog, Contact, Privacy, and Terms pages, plus a server-side email contact endpoint.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Project checks: `npm run build`, `npm run typecheck`, `npm run lint`, and `npm audit`.

## Personalize

- Brand name, public email, booking URL, and site URL live in `lib/site-config.ts`.
- Logo and portrait assets are in `public/images/`.
- Service descriptions are in `app/services/page.tsx`.
- Replace the starter legal copy in `app/privacy/page.tsx` and `app/terms/page.tsx` with text matching your business practices before launch.
- Social profile links are not filled in because no URLs were provided.

## Configure email delivery

The contact form POSTs to `/api/contact`, validates the fields on the server, and emails submissions to `prasidhikashakya@gmail.com`. It uses SMTP through Nodemailer; SMTP credentials stay on the server and are never sent to the browser.

1. Copy `.env.example` to `.env.local`.
2. Keep `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, and `SMTP_USER=prasidhikashakya@gmail.com` for Gmail.
3. Add a Gmail App Password as `SMTP_PASSWORD` (requires 2-Step Verification on the Gmail account). Do not commit `.env.local` or share the app password in chat.
4. Restart the server and submit the form. A success message is shown only after the SMTP server accepts the email; delivery failures produce an error and direct-email fallback.

Until `SMTP_PASSWORD` is configured, the form will clearly explain that the message could not be delivered and show the direct email link.

## Other environment variables

- `NEXT_PUBLIC_BOOKING_URL`: your scheduling link. If blank, consultation buttons go to `/contact`.
- `NEXT_PUBLIC_SITE_URL`: production origin for canonical metadata and the sitemap. Replace `https://example.com` before publishing.

Analytics are intentionally disabled until an analytics provider is selected and configured.
