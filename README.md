# Synq

> Learn anything. Retain everything.

AI-powered study tool with quizzes, study guides, spaced repetition, and more.

## Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Add your Anthropic API key — create a file called `.env.local`:
   ```
   NEXT_PUBLIC_ANTHROPIC_API_KEY=your_key_here
   ```
4. Run locally:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add `NEXT_PUBLIC_ANTHROPIC_API_KEY` in Vercel → Settings → Environment Variables
4. Deploy

## Stack

- **Next.js 14** — App Router
- **React 18**
- **Anthropic API** — claude-sonnet-4
- **Vercel** — hosting
