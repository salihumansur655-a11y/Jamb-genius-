# JAMB Genius MVP

This is the Next.js + Supabase starter for the JAMB Genius project. It includes a responsive landing page, email/password registration and login, a student dashboard, timed practice flow, saved attempt records, and an admin question-entry screen.

## Important status
This is source code for an MVP, not a deployed public website. It becomes connected to your Supabase project after you add your project credentials and run the SQL migration. The project does not include official JAMB past questions; add only questions you have permission to use. The sample schema stores correct answers in the database, so do not expose unpublished question records to ordinary students. The RLS policy permits students to select published questions; for a high-stakes public exam product, move answer checking to a trusted server-side function before launch so correct answers are never sent to the browser.

## 1. Supabase setup
1. Open your existing `jamb-genius` Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Confirm the existing `public.profiles` table has `id` referencing `auth.users`. This project expects the existing profile trigger to create a profile row on registration.
4. In Authentication → Sign In / Providers → Email, enable email/password sign-in. Set email confirmation according to your launch requirements.
5. In Project Settings → API, copy the Project URL and the publishable/anon key.

## 2. Configure and run
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`.
3. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. In this folder run:
   ```bash
   npm install
   npm run dev
   ```
5. Open http://localhost:3000.

## 3. Make your account an admin
Register your own account first. Then run the final commented SQL statement in `supabase/schema.sql`, replacing `YOUR_ADMIN_EMAIL` with the email you registered with. Never make every user an admin.

## 4. Add questions
Open `/admin` after signing in as the admin account. Add questions with four options, the correct option and an explanation. Publish only content you own or are licensed to use.

## 5. Password reset and email templates
The forgot-password flow is: `/login` → **Forgot password?** → `/forgot-password` (sends the email) → email link → `/auth/callback` (verifies the link) → `/reset-password` (choose a new password; other devices are signed out).

`/auth/callback` accepts all three Supabase link formats: `?token_hash=…&type=…` (used by the custom templates below), `?code=…` (PKCE) and `#access_token=…` (default templates), so the flow works even before you install the custom templates.

To install the branded templates, in Supabase → Authentication:
1. **URL Configuration**: set **Site URL** to your production URL (e.g. `https://jambgenius.com`) and add `https://YOUR_DOMAIN/auth/callback` plus `http://localhost:3000/auth/callback` to **Redirect URLs**.
2. **Email Templates → Reset Password**: subject `Reset your JAMB Genius password`, body = contents of `supabase/templates/recovery.html`.
3. **Email Templates → Confirm signup**: subject `Confirm your JAMB Genius account`, body = contents of `supabase/templates/confirmation.html`.
4. Configure custom SMTP (Resend, Postmark, etc.) before launch. The built-in sender only reaches your own team and is limited to a few emails per hour.

The custom templates use `token_hash` links instead of one-click verify URLs, so email security scanners that pre-open links can't burn the token before the student clicks it, and the link works when opened on a different device from the one that requested it.

## 6. Before public launch
- Add server-side answer evaluation so correct answers are not exposed to the browser.
- Add server-side validation and rate limiting.
- Add proper admin audit logs and question review workflow.
- Test RLS policies using student and admin accounts.
- Add privacy policy, terms, support contact and data-retention policy.
- Deploy to a hosting provider and configure the production URL in Supabase Auth redirect URLs.
- Use a secure server-side AI provider integration only if you decide to enable a live AI tutor. Never put secret API keys in browser code.

## Existing project context
The project was previously prototyped as a single HTML demo. This starter replaces the demo-only login/tutor interactions with Supabase email authentication and persistent attempt storage. It retains the existing `profiles` table concept (`id`, `full_name`, `exam_year`, `created_at`) and adds only `is_admin` plus the question and attempt tables.
