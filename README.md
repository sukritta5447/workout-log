# Workout Log

A small workout tracker built with Next.js (App Router), React, TypeScript and Tailwind CSS. Log a workout, see your totals on the home page.

> **Status: early prototype.** The UI exists, but nothing is saved yet. See [Current state](#current-state).

## Features

- **Home** (`/`) – welcome page with a summary dashboard (total workouts, total duration, total calories burned).
- **Add log** (`/new-log`) – form for exercise (running, cycling, swimming), duration in minutes and calories burned.
- **Register** (`/register`) – username / email / password form using [react-hook-form](https://react-hook-form.com/).
- **Login** (`/login`) – placeholder page.

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                  |
| --------------- | ----------------------------- |
| `npm run dev`   | Start the dev server          |
| `npm run build` | Production build              |
| `npm start`     | Run the production build      |
| `npm run lint`  | Lint with ESLint              |

## Project structure

```
app/
  page.tsx              Home + summary dashboard
  new-log/              Add-log page
  (auth)/register/      Register page
  (auth)/login/         Login page (empty)
components/
  auth/                 Register form
  layout/               Navbar
  new-log/              Add-log form
  summary/              Summary dashboard
  ui/                   Button, Input
```

## Current state

- The add-log form only `console.log`s its values; workouts are not stored.
- The summary dashboard always shows `0` (hard-coded state).
- The register form posts to `/api/register`, which does not exist yet, and has no validation.
- The login page is empty.

## Roadmap

- [ ] Persist workouts (database or API routes)
- [ ] Feed real totals into the summary dashboard
- [ ] Add `/api/register`, form validation and login
- [ ] Workout history list

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · react-hook-form
