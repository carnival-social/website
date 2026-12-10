# Carnival website

Public site required by the App Store and Google Play: landing page, Privacy Policy, Terms, Support, and a web account-deletion page. UI only; API calls are mocked.

Next.js (App Router) + TypeScript + Tailwind v4. No analytics, cookies or trackers.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

## Where to change things

| What | Where |
|---|---|
| Brand colours | `app/globals.css` (`@theme`, mirrors `frontend/styles/themes/colors.ts`) |
| Legal text | `content/legal.ts` (a copy of `frontend/constants/legal.ts`; keep in sync) |
| FAQ | `content/faq.ts` |
| Screenshots | `public/screenshots/01.png` to `06.png`, 1320x2868 (iPhone 16 Pro Max). Missing files show a placeholder. Captions in `components/Screenshots.tsx` |
| Store links, site URL, emails | `lib/site.ts` (`NEXT_PUBLIC_SITE_URL` env var for sitemap and OG tags) |
| Backend wiring | `lib/api.ts`: `sendDeletionOtp`, `verifyDeletionOtp`, `deleteAccount`, `submitContact` |

## Account deletion page (`/delete-account`)

Phone, then OTP, then confirm (type DELETE), then done. In dev, mock OTP is `123456` and a "Dev only" panel forces each error state (hidden in production builds).

Store URLs to submit: Privacy `/privacy`, Support `/support`, Terms `/terms`, Play account-deletion URL `/delete-account`.
