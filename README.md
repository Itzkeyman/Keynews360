# Keynews360

A dark, editorial world-news website built with Next.js.

## Features

- Live category feeds from BBC News RSS
- Mobile-responsive editorial design
- Automatic 15-minute refresh scheduling on Vercel
- No paid news API key required

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Vercel deployment

Import this repository into Vercel and deploy. The included `vercel.json` schedules `/api/revalidate` every 15 minutes. Optionally add `REVALIDATE_SECRET` to Vercel environment variables.
