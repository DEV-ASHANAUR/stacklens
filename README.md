# StackLens

Visual-first learning platform for Docker and JavaScript (and later Next.js, system design).

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- next-intl (default **Bangla**, English switcher)
- Framer Motion (lesson flow animations)
- Static content modules (no backend yet)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/bn`.

## Structure

- `messages/bn.json` / `messages/en.json` — UI strings
- `src/content/docker/` — Docker modules + topic lessons
- `src/content/js/` — JavaScript modules + topic lessons
- `src/app/[locale]/` — localized pages
- `src/components/` — layout, home, learn UI

## Current progress

- Landing + track preview (Docker + JavaScript available)
- Full Docker roadmap (20 modules, 250 topic IDs planned)
- Docker Module 1 (Foundations) — 10 bilingual lessons
- Full JS roadmap (20 modules listed)
- JS Module 1–2 — foundations + control flow lessons

## Validate content URLs

```bash
npx tsx scripts/validate-topic-urls.ts
```
