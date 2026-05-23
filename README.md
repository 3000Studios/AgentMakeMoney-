# JobFit AI

Tailored, ATS-friendly cover letters in 15 seconds. Free trial → one-time $9 unlock via Stripe.

Built with Next.js 14 (App Router) + Anthropic Claude. Deploys to Vercel.

## Local dev

```bash
npm install
cp .env.example .env.local   # fill in keys
npm run dev
```

Open http://localhost:3000.

## Required environment variables

| Name | Where | Purpose |
|------|-------|---------|
| `ANTHROPIC_API_KEY` | server (Vercel → Settings → Env) | Calls Claude to generate cover letters |
| `NEXT_PUBLIC_STRIPE_CHECKOUT_URL` | public | Stripe Payment Link the "Upgrade" button opens |
| `NEXT_PUBLIC_SITE_URL` | public (optional) | Used in `robots.txt` / `sitemap.xml` (defaults to `https://jobfit.ai`) |

### Stripe setup (fastest path to revenue)
1. Create a Stripe account.
2. Dashboard → **Payment Links** → New link.
3. Product: "JobFit AI — Unlimited", price `$9` one-time.
4. Under **After payment**, set redirect to `https://YOUR-DOMAIN/success`.
5. Copy the payment link URL into `NEXT_PUBLIC_STRIPE_CHECKOUT_URL`.

No webhook required — the `/success` page unlocks the device via `localStorage`.

### Anthropic setup
1. https://console.anthropic.com/settings/keys → create key.
2. Set `ANTHROPIC_API_KEY` in Vercel project env.

## Deploy to Vercel
1. Push this repo (already at `git@github.com:3000Studios/AgentMakeMoney-.git`).
2. https://vercel.com/new → import repo.
3. Add the env vars above.
4. Deploy.
5. (Optional) Set a custom domain.

## Monetization knobs

- Price: change `$9` in `app/page.tsx` and your Stripe link.
- Free uses: `FREE_USES` in `app/page.tsx`.
- Tone presets: dropdown in `app/page.tsx`.
- Add more SEO landing pages under `app/` to capture long-tail search.

## What still needs your action

- [ ] Add `ANTHROPIC_API_KEY` to Vercel env
- [ ] Create Stripe Payment Link and add `NEXT_PUBLIC_STRIPE_CHECKOUT_URL`
- [ ] (Optional) Custom domain + update `NEXT_PUBLIC_SITE_URL`
- [ ] (Optional) AdSense — paste publisher line into `public/ads.txt` after approval

## Notes

- Refund policy: "All sales are final except where required by law."
- No guaranteed-outcome claims anywhere in the copy (interview/hire/ranking).
