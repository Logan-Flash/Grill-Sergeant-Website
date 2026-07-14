# Grill Sergeant Web Skeleton

Full-code Next.js + Supabase starter for a BBQ cleaning company website.

## Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS
- Supabase (Auth + Postgres + RLS)

## Pages Included

- `/` Home
- `/about` About story page
- `/services` Service and pricing page
- `/contact` Contact and inquiry form shell
- `/login` Auth login page
- `/signup` Auth registration page
- `/dashboard` Protected user page
- `/admin` Protected admin placeholder

## Auth + User System Skeleton

- Supabase client helpers:
  - `src/lib/supabase/browser.ts`
  - `src/lib/supabase/server.ts`
  - `src/lib/supabase/middleware.ts`
- Route protection via `middleware.ts` for `/dashboard/*` and `/admin/*`
- Login and signup forms ready to use with Supabase Auth

## Database Schema

Run `supabase/schema.sql` in the Supabase SQL editor.

Tables:
- `profiles` (customer/admin profile data)
- `inquiries` (contact form submissions)
- `testimonials` (social proof content)

## Local Setup

1. Install dependencies:
   - `npm install`
2. Create env file:
   - copy `.env.example` to `.env.local`
3. Fill env values:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (optional for server tasks)
4. Run dev server:
   - `npm run dev`

## Supabase Setup Notes

1. Create a new Supabase project.
2. Enable Email auth (or your preferred auth provider).
3. Run SQL from `supabase/schema.sql`.
4. In Supabase Auth settings, configure your site URL:
   - `http://localhost:3000`
5. Optional: add auth callback URL(s) if using OAuth providers.
6. For password reset emails, make sure your Supabase redirect URL allows:
   - `http://localhost:3000/reset-password`

## Password Reset Flow

- Users click `Forgot your password?` on `/login`
- Supabase sends a recovery email
- The link returns them to `/reset-password`
- They set a new password and go back to `/login`

## Make Your Account An Admin

1. Sign up in the app with the same email you use in Supabase Auth.
2. In Supabase, open Table Editor -> `profiles` and confirm your user row exists.
3. Change the `role` column to `admin` for your row, or run:

```sql
update public.profiles
set role = 'admin'
where id = 'YOUR_AUTH_USER_UUID';
```

4. Visit `/admin` again. If your profile role is `admin`, you’ll stay on the admin page; otherwise you’ll be sent to `/dashboard`.

## How To Confirm Everything Is Linked

1. Log in at `/login` and confirm the session persists.
2. Refresh `/dashboard` and verify you stay signed in.
3. Check Supabase Auth -> Users to confirm the account exists.
4. Check `public.profiles` to confirm the trigger created the profile row.
5. Check `/admin` after setting your profile role to `admin`.

## Next Build Steps

- Wire contact form to insert into `inquiries`.
- Add role check in `/admin` using `profiles.role`.
- Add account profile editor in dashboard.
- Add testimonials CMS controls for admins.
