# Golden Fork Restaurant Website

A polished restaurant website with a refined landing experience, menu showcase, gallery, contact form, and an admin dashboard.

## What changed

- Refined the visuals with a warm premium restaurant aesthetic and stronger hero sections.
- Added a simple admin login fallback so you can open the dashboard quickly with demo credentials.
- Included clear local run steps and a Supabase auth template for the admin account.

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
VITE_ADMIN_EMAIL=yourgmail@gmail.com
VITE_ADMIN_PASSWORD=yourpassword!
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

In a second terminal:

```bash
cd server
npm install
npm run dev
```

Open the frontend at http://localhost:5173 and the backend at http://localhost:5000/health.

## Demo admin login

You can sign in with:

- Email: yourgmail@gmail.com
- Password: yourpassword!

If you want to use a real Supabase Auth account instead, create one in the Supabase Dashboard under Authentication > Users.

## Optional Supabase auth template

If you want to create the same admin user in Supabase Auth, use this template in the SQL editor if your project supports direct Auth user creation:

```sql
-- Replace with your preferred email/password if needed.
select auth.admin.create_user(
  'yourgmail@gmail.com',
  'yourpassword!',
  'Admin',
  'User',
  'en'
);
```

If the SQL helper is not available in your project, create the user from the Supabase Dashboard instead.

## Deploy notes

- Frontend can be hosted on Vercel or Netlify.
- Backend can be hosted on Render or Railway.
- Keep .env files local and never commit them.
