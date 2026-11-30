# MUS BESEDER ECO TRF LTD - website

Next.js 15 (App Router, TypeScript) + Tailwind + Prisma + Supabase Postgres, built for Vercel.

## 1. Supabase
1. Create a project at supabase.com.
2. Project Settings -> Database -> Connection string. Copy two URLs:
   - **Transaction pooler** (port 6543) -> `DATABASE_URL`, and append `?pgbouncer=true&connection_limit=1`
   - **Direct** or **Session pooler** (port 5432) -> `DIRECT_URL` (use the session pooler if your network has no IPv6)

## 2. Local setup
```bash
npm install
cp .env.example .env        # fill in the four variables
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```
Open http://localhost:3000. Admin lives at /admin.

## 3. Deploy to Vercel
1. Push to GitHub and import the repo in Vercel.
2. Add the four environment variables from `.env.example` (Production and Preview).
3. Apply migrations to Supabase once from your machine: `npx prisma migrate deploy`
   (then `npx prisma db seed` if the catalog is empty).
4. Deploy. `postinstall` and `build` both run `prisma generate`.

## Notes
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: digits only with country code, e.g. `250788123456`.
- Buyer phone numbers starting with `0` are converted using country code 250 (see `lib/whatsapp.ts`).
- Admin auth is a single shared password cookie (12h). For multiple staff, move to real accounts.
- Prices in the seed data are placeholders in RWF. Edit them in /admin.
# mus
