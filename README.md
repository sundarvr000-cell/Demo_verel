# Weekender Trips — Next.js Starter

A clean, minimal clone of a weekend trips website (like WeekendBirds) using **Next.js App Router** + **Tailwind**.

## Features
- Home, Trips list, Trip detail
- Booking widget (enquiry + checkout stub)
- Contact form -> API route (console log)
- Responsive, modern UI
- Sample data in `lib/data/trips.ts`

## Getting Started

```bash
pnpm i # or npm i / yarn
pnpm dev # http://localhost:3000
```

## Tailwind
Configured in `tailwind.config.ts`, utilities in `app/globals.css` (`btn`, `card`, `pill`).

## Customize
- Add trips in `lib/data/trips.ts`.
- Replace brand in `app/layout.tsx` and `public/logo.svg`.
- Hook up email in `app/api/enquiry/route.ts` (Resend, SendGrid, etc.).
- Implement Razorpay in `app/api/checkout/route.ts`.

## Deploy
- Push to GitHub, deploy on Vercel.
- Set any environment variables you add later.
