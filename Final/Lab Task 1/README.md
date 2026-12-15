# AWT Lab Task 1: AIUB Course Registration System

Next.js (App Router) + React + TypeScript + plain CSS.

## Pages
| Page | URL | Type |
|------|-----|------|
| Home | `/registration` | Server |
| Offered courses | `/registration/courses` | Server |
| Course detail | `/registration/courses/[code]` (e.g. `CSC-2211`) | Server |
| Register | `/registration/register` | Client (`"use client"`) |

## Folder
```
code/registration/
├── data.ts                 student, initialCourses, MAX_CREDITS, MAX_SEATS
├── layout.tsx              nav bar with <Link> to all 4 pages
├── registration.css        styles
├── page.tsx                1. Home
├── courses/page.tsx        2. Offered courses
├── courses/[code]/page.tsx 3. Course detail (notFound() for unknown code)
├── register/page.tsx       4. Register: the 4 checks, Take / Drop
└── _components/            CourseRow, RegisteredList, MessageBox (typed props)
```

## Rules checked on Take (in order)
1. No duplicate → `You have already taken <course>.`
2. Prerequisite → `Cannot take <course>. Prerequisite not completed: <prereq>.`
3. Seat limit (40) → `<course> is FULL (40/40).`
4. Credit limit (17) → `Cannot take <course>. Credit limit is 17 (you have <x> cr).`

## How to run
Copy `code/registration` into `src/app/` of a Next.js project, run `pnpm dev`, open http://localhost:3000/registration
