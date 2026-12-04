# VibeOGram marketing site (`audio-social-page`)

Public landing site for VibeOGram: home (hero, features, contact), Privacy, and Terms.

Design tokens and the logo SVG match the Studio Noir system used by the admin portal and mobile app. The logo is copied from `audio-social-backend/src/admin/components/brand/vibeogram-logo.tsx` (not a shared package yet).

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4
- React Hook Form + Zod
- Resend (contact form delivery)

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Contact form env

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives form submissions |
| `CONTACT_FROM_EMAIL` | Optional From header (defaults to Resend onboarding sender) |

Without `RESEND_API_KEY` and `CONTACT_TO_EMAIL`, `POST /api/contact` returns `503` with a clear message. The UI does not fake success.

## Scripts

- `npm run dev` - development server
- `npm run build` - production build
- `npm start` - serve production build
- `npm run lint` - ESLint

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, features, contact form |
| `/privacy` | Privacy Policy draft |
| `/terms` | Terms of Service draft |
