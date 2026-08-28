# kansō 感想

> a quiet place to write.

Kansō is a reflective writing companion. You write. It reads closely and reflects back what it notices — not what you should feel, not what you should do, but what is already in the writing.

---

## what it does

- **write** — open a blank page, begin anywhere. the lined pad gets out of your way.
- **reflect** — after a session, request a reflection. the AI reads your entry across six dimensions: what the writing is doing, language and patterns, tensions and contradictions, what is unsaid, the emotional undercurrent, and your writing voice.
- **revisit** — click any entry to edit it inline. request a new reflection if you want one.
- **library** — all your entries, searchable, in one place.

---

## stack

| layer | choice |
|---|---|
| framework | Next.js 16 (App Router, Turbopack) |
| styling | CSS Modules + CSS custom properties |
| api | tRPC + TanStack Query |
| auth | Better Auth (email/password) |
| database | Neon (serverless Postgres) + Drizzle ORM |
| ai | Google Gemini 2.5 Flash |
| rate limiting | Upstash Redis |
| deployment | Vercel |

---

## getting started

### prerequisites

- Node.js v20+
- pnpm
- A [Neon](https://neon.tech) database
- A [Google AI Studio](https://aistudio.google.com) API key
- An [Upstash](https://upstash.com) Redis database

### environment variables

Create `.env.local` in the project root:

```env
DATABASE_URL="postgresql://..."
BETTER_AUTH_SECRET="your-secret"
BETTER_AUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GEMINI_API_KEY="AIza..."
UPSTASH_REDIS_REST_URL="https://..."
UPSTASH_REDIS_REST_TOKEN="..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### install and run

```bash
pnpm install
pnpm db:push
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## project structure

```
src/
├── app/
│   ├── (auth)/          # sign in, sign up
│   ├── api/             # auth + tRPC handlers, reflection endpoint
│   ├── archive/         # library page
│   ├── home/            # home page
│   ├── onboarding/      # interests + writing style setup
│   ├── reflection/[id]/ # entry + reflection view
│   └── write/           # the writing pad
├── db/
│   ├── index.ts         # drizzle client
│   └── schema.ts        # users, entries, reflections, profiles
├── lib/
│   ├── auth.ts          # better auth config
│   ├── auth-client.ts   # client-side auth helpers
│   ├── gemini.ts        # gemini client + system prompt
│   ├── prompts.ts       # writing prompts
│   ├── ratelimit.ts     # upstash rate limiter
│   └── theme.tsx        # dark/light theme context
├── server/routers/      # tRPC routers (entries, reflections, profile)
└── styles/
    ├── globals.css       # resets + glass utilities
    └── tokens.css        # design tokens
```

---

## design principles

- **lowercase** — the interface speaks quietly
- **感想** — the Japanese word for impression, feeling, thought. that is what this is for
- **no advice** — the AI observes. it does not suggest, question, or affirm
- **glass morphism** — surfaces are translucent, not opaque
- **CSS Modules** — scoped, readable, no framework lock-in

---

## ai system prompt philosophy

The reflection companion is instructed to notice, not interpret. It reads the writing the way a careful reader would — looking at structure, rhythm, word choice, contradiction, and what is absent. It does not label emotions or give advice. Every reflection is grounded in the specific words the person wrote.

---

## database schema

| table | purpose |
|---|---|
| `users` | auth — email, name |
| `sessions` | better auth session management |
| `accounts` | oauth provider accounts |
| `verifications` | email verification tokens |
| `profiles` | user interests, writing style, theme preference |
| `entries` | journal entries with word count, duration, input mode |
| `reflections` | ai reflections linked to entries, with user feedback |

---

## rate limiting

Reflections are rate-limited per user via Upstash Redis. Default limit: 3 per 24 hours in production. Configurable in `src/lib/ratelimit.ts`.

---

## deployment

Vercel + Neon are the recommended deployment targets. Set all environment variables in Vercel → Settings → Environment Variables. Use your Neon `main` branch connection string for production.

```bash
git push origin main
```

Vercel deploys automatically on push.

---

## license

MIT
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
