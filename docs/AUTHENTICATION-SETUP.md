# Vazhyar authentication setup

Production site: https://vazhyar.onrender.com

## Application changes

- Email OTP sign-in now distinguishes registration from sign-in: registration may create a user; sign-in only works for an existing account.
- Learner routes wait for Supabase session restoration and redirect unauthenticated visitors to the login page.
- Google OAuth returns to the dashboard after the Supabase callback.
- Learner sign-out clears the Supabase session.

## Render environment

The Render static site must have these variables (names only; never commit their values):

- `VITE_SUPABASE_URL`: the project URL, e.g. `https://<project-ref>.supabase.co`
- `VITE_SUPABASE_ANON_KEY`: the project's anon/publishable key

Both variable names were present on the production Render service at the time this document was added. Confirm their values belong to the same Supabase project in the Render dashboard. Do not use a service-role key in the browser.

## Supabase Auth URL configuration

In Supabase Dashboard → Authentication → URL Configuration:

- Site URL: `https://vazhyar.onrender.com`
- Add redirect URLs:
  - `https://vazhyar.onrender.com/**`
  - `http://localhost:5173/**` (local development)

## Email OTP

In Authentication → Providers, enable Email.

The email template used by the OTP flow must display the six-digit token with `{{ .Token }}`. A template that only renders a magic-link URL will not provide a usable code for the six-digit verification form.

For production delivery, configure a trusted custom SMTP provider and verify the sender domain. Supabase's default mail service is intended for limited testing and may be rate-limited.

## Google OAuth

1. In Google Cloud Console, configure the OAuth consent screen and create a Web application OAuth client.
2. Add authorized JavaScript origins:
   - `https://vazhyar.onrender.com`
   - `http://localhost:5173`
3. In the Google OAuth client, add the exact callback URI shown by Supabase under Authentication → Providers → Google. It has this form: `https://<project-ref>.supabase.co/auth/v1/callback`.
4. Paste the Google Client ID and Client Secret into Supabase → Authentication → Providers → Google, then enable the provider.
5. Ensure the production dashboard URL is allowed by Supabase URL Configuration above.

Never put the Google Client Secret or a Supabase service-role key in Vite environment variables or frontend code.

## Acceptance tests

- Register with a new email: receive a six-digit code, verify it, and reach the dashboard.
- Sign in with an existing email: receive and verify a code.
- Sign in with an unknown email: the app must not silently create an account.
- Reject an incorrect or expired code and allow a resend.
- Sign in with Google and return to the dashboard.
- Request a password reset, open the recovery email, set a new password, and return to the dashboard.
- Reload a protected page while signed in: remain signed in.
- Open a learner route in a private/incognito window: be redirected to login.
- Sign out and verify that protected pages are no longer accessible.

Provider dashboard settings and real email/Google delivery must be verified with a live test; a successful frontend build alone does not prove those external settings are correct.
