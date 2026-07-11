# Restaurant Website

A full-stack restaurant website with a public-facing site and an admin dashboard.

## Structure

- client: Vite + React + Tailwind frontend
- server: Express backend for contact form email delivery
- supabase-schema.sql: complete SQL schema and RLS setup

## Environment variables

### Client

Create client/.env with:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_URL=http://localhost:5000
```

### Server

Create server/.env with:

```env
GMAIL_USER=your@gmail.com
GMAIL_APP_PASSWORD=your-app-password
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PORT=5000
```

## Run locally

```bash
cd client
npm install
npm run dev
```

```bash
cd server
npm install
npm run dev
```

## Deploy notes

- Frontend can be hosted on Vercel or Netlify.
- Backend can be hosted on Render or Railway.
- Keep .env files local and never commit them.
