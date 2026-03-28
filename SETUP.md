# AEVUM Website — Setup Guide

## Quick Start

```bash
cd aevum-website
npm install
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

That's it. Vercel auto-detects Next.js.

---

## Crisp Chat (AI Customer Service)

1. Go to https://app.crisp.chat → create a free account
2. Create a new website → copy the **Website ID** (looks like `a1b2c3d4-...`)
3. Copy the env file:
   ```bash
   cp .env.local.example .env.local
   ```
4. Paste your ID into `.env.local`:
   ```
   NEXT_PUBLIC_CRISP_WEBSITE_ID=a1b2c3d4-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   ```
5. On Vercel, add the same env var under **Project Settings → Environment Variables**

### Enabling AI / Bot Replies (text only, no calls)

- **Free tier:** Go to Crisp Dashboard → **Routing** → create a bot flow with
  automated replies for common questions.
- **Paid (Essentials):** Install the **CrispyBird** plugin for GPT-powered AI
  that reads your docs and replies automatically.

---

## Firewall / Security

Security headers and rate limiting are already active via `middleware.ts`:

| Protection | Detail |
|---|---|
| `X-Frame-Options: DENY` | Blocks clickjacking |
| `X-Content-Type-Options: nosniff` | Blocks MIME sniffing |
| `X-XSS-Protection` | Browser XSS filter |
| `Strict-Transport-Security` | Forces HTTPS (2-year) |
| `Content-Security-Policy` | Restricts resource origins |
| `Permissions-Policy` | Disables camera/mic/geo |
| Rate limiting | 120 req/min per IP on `/api/*` |

For production, additionally point your domain through **Cloudflare** (free):
- Enable **WAF** (blocks SQLi, XSS, bots automatically)
- Enable **DDoS protection**
- Enable **Bot Fight Mode**

---

## Adding Your Purchase / Private Page

When you're ready:
1. Build the private page (we'll do this next)
2. Replace the `#discover` anchor in `CTASection.tsx` and `Navbar.tsx` with
   your actual URL
3. The email capture form in `CTASection.tsx` can be wired to any backend
   (Supabase, Resend, Mailchimp, etc.)
