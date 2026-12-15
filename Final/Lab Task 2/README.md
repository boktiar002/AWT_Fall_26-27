# Lab Task 02: AIUB Tech Fest Portal

Next.js (App Router) + TypeScript + Tailwind CSS (utility classes only, no extra CSS files).

## Pages
| Page | Route | Type |
|------|-------|------|
| Home | `/techfest` | Server: gradient hero, 3 stats, first 3 events |
| Events | `/techfest/events` | Client: category filter + responsive grid |
| Register | `/techfest/register` | Client: validated form + success card |

## Structure
```
techfest/
├── data.ts            starter data (events, categories)
├── layout.tsx         navbar shared by all 3 pages
├── page.tsx           Home
├── components/
│   ├── EventCard.tsx      badge, title, date, venue, seats bar, Book / Sold out
│   ├── CategoryBadge.tsx  Coding = purple, Workshop = teal, Showcase = orange
│   └── SeatsBar.tsx       grey track, blue fill, red when full (only inline style: width)
├── events/page.tsx    "use client"
└── register/page.tsx  "use client"
```

## Responsive (mobile-first)
- Stats: 1 column on phone, 3 from `md:`
- Events grid: 1 column on phone, 2 from `md:` (tablet), 3 from `lg:` (laptop)

## Extra
- Book on an event card opens `/techfest/register?event=<id>` with that event preselected.
- Sold-out events are disabled in the form's event list too.

## Run
Copy `code/techfest` into `src/app/` of a Next.js + Tailwind project, run `npm run dev`, open http://localhost:3000/techfest
